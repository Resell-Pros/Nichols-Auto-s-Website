import { neon } from '@neondatabase/serverless';

const MAX_STORIES = 24;
const MAX_REPAIRS = 8;
const QUERY_LIMIT = 80;
// Bump when story copy, links, or image URLs change so cached feed JSON is rebuilt.
export const FEED_CACHE_VERSION = 'v4';
const FRESH_URL = `https://nicholsautorepair.net/api/recent-repairs?feed=${FEED_CACHE_VERSION}`;
const STALE_URL = `https://nicholsautorepair.net/api/recent-repairs?feed=stale-${FEED_CACHE_VERSION}`;
const MANIFEST_CACHE_URL = `https://nicholsautorepair.net/internal/vehicle-photo-manifest?v=${FEED_CACHE_VERSION}`;
const MANIFEST_KEY = 'models/manifest.json';
const MANIFEST_TTL_MS = 60_000;
const DEFAULT_VEHICLE_IMAGE = '/images/workshop-hero.webp';
const DEFAULT_VEHICLE_ALT = 'A vehicle inside the Nichols Auto Repair shop in Wheat Ridge';
const MODEL_SLUG = /^[a-z0-9-]+$/;
const MODEL_FILENAME = /^[a-z0-9-]+\.(webp|jpg|jpeg)$/;
const MODEL_PATH = /^\/images\/models\/([a-z0-9-]+)\.(webp|jpg|jpeg)$/;

export const PUBLIC_REPAIR_STORIES_SQL = `
SELECT posted_date, vehicle_year, vehicle_make, vehicle_model, repair_summary
FROM shopkey_app.v_public_repair_stories
WHERE posted_date IS NOT NULL
  AND vehicle_make IS NOT NULL
  AND btrim(vehicle_make) <> ''
ORDER BY posted_date DESC
LIMIT ${QUERY_LIMIT}
`.trim();

const VEHICLE_SLUGS = [
  'acura', 'audi', 'bentley', 'bmw', 'cadillac', 'chevrolet', 'chrysler', 'dodge', 'ford', 'gm',
  'honda', 'hyundai', 'infiniti', 'jeep', 'kia', 'land-rover', 'lexus', 'lincoln', 'mazda',
  'mercedes-benz', 'mercury', 'mini-cooper', 'mitsubishi', 'nissan', 'oldsmobile', 'plymouth',
  'pontiac', 'porsche', 'range-rover', 'saab', 'subaru', 'suzuki', 'toyota', 'volkswagen', 'volvo',
  'buick', 'fiat', 'geo', 'gmc', 'hummer', 'isuzu', 'jaguar', 'ram', 'saturn', 'scion', 'tesla',
];

const DISPLAY_NAMES = {
  bmw: 'BMW',
  gm: 'GM',
  'mini-cooper': 'MINI Cooper',
  gmc: 'GMC',
  'mercedes-benz': 'Mercedes-Benz',
  'land-rover': 'Land Rover',
  'range-rover': 'Range Rover',
};

const EXTRA_ALIASES = {
  chevy: 'chevrolet',
  chev: 'chevrolet',
  vw: 'volkswagen',
  volkswagon: 'volkswagen',
  volkswagan: 'volkswagen',
  mercedes: 'mercedes-benz',
  mb: 'mercedes-benz',
  mini: 'mini-cooper',
  minicooper: 'mini-cooper',
  landrover: 'land-rover',
  rangerover: 'range-rover',
  'general motors': 'gm',
  'gmc truck': 'gmc',
  'dodge ram': 'ram',
};

const REPAIR_TERMS = [
  'replace', 'replaced', 'replacement', 'replacing', 'repair', 'repaired', 'repairs', 'repairing',
  'install', 'installed', 'installation', 'service', 'serviced', 'services', 'change', 'changed',
  'flush', 'flushed', 'inspect', 'inspected', 'inspection', 'diagnose', 'diagnosed', 'diagnosing', 'diagnosis', 'diagnostic',
  'diagnostics', 'rotate', 'rotated', 'rotation', 'balance', 'balanced', 'align', 'aligned',
  'alignment', 'pad', 'pads', 'rotor', 'rotors', 'brake', 'brakes', 'braking', 'oil', 'filter',
  'filters', 'tire', 'tires', 'wheel', 'wheels', 'battery', 'alternator', 'alternators', 'starter',
  'starters', 'coolant', 'coolants', 'antifreeze', 'transmission', 'spark', 'plug', 'plugs', 'belt',
  'belts', 'hose', 'hoses', 'pump', 'pumps', 'sensor', 'sensors', 'fluid', 'fluids', 'strut',
  'struts', 'shock', 'shocks', 'axle', 'axles', 'bearing', 'bearings', 'gasket', 'gaskets', 'tune',
  'compressor', 'radiator', 'thermostat', 'thermostats', 'muffler', 'exhaust', 'catalytic', 'coil',
  'coils', 'injector', 'injectors', 'fuel', 'suspension', 'steering', 'clutch', 'wiper', 'wipers',
  'bulb', 'bulbs', 'headlight', 'headlights', 'headlamp', 'headlamps', 'leak', 'leaks', 'noise',
  'noises', 'vibration', 'vibrations', 'engine', 'maintenance', 'caliper', 'calipers', 'abs',
  'misfire', 'misfires', 'overheating', 'overheat', 'squeak', 'squeaks', 'squeal', 'grind',
  'grinding', 'clunk', 'clunks', 'rattle', 'rattles', 'idle', 'lof', 'serpentine', 'tensioner',
  'pulley', 'pulleys', 'differential', 'driveshaft', 'evaporator', 'condenser', 'refrigerant',
  'timing', 'manifold', 'windshield', 'bushing', 'bushings', 'solenoid', 'solenoids', 'actuator',
  'actuators', 'wiring', 'harness', 'fuse', 'fuses', 'relay', 'relays', 'cabin', 'blower', 'heater',
  'oxygen', 'resonator', 'flywheel', 'cv', 'atf', 'pcv', 'egr', 'hvac', 'tpms', 'oem', 'ac',
  '30k', '60k', '90k', '100k',
];

const SAFE_WORDS = new Set([
  ...REPAIR_TERMS,
  'a', 'an', 'and', 'the', 'of', 'to', 'for', 'from', 'with', 'on', 'in', 'at', 'per', 'or', 'plus',
  'front', 'rear', 'left', 'right', 'upper', 'lower', 'inner', 'outer', 'both', 'new', 'driver',
  'passenger', 'side', 'sides', 'all', 'four', 'two', 'lh', 'rh', 'lhs', 'rhs', 'center', 'centre',
  'light', 'lights', 'module', 'modules', 'system', 'systems', 'assembly', 'kit', 'power', 'control',
  'arm', 'arms', 'ball', 'joint', 'joints', 'tie', 'rod', 'rods', 'sway', 'bar', 'bars', 'link',
  'links', 'air', 'valve', 'valves', 'cover', 'covers', 'pan', 'pans', 'seal', 'seals', 'head',
  'heads', 'intake', 'line', 'lines', 'tank', 'trans', 'boot', 'boots', 'shaft', 'shafts', 'transfer',
  'case', 'cooler', 'spring', 'springs', 'pin', 'pins', 'drum', 'drums', 'shoe', 'shoes', 'hardware',
  'slide', 'pressure', 'stud', 'lug', 'nut', 'nuts', 'hub', 'mount', 'mounts', 'motor', 'motors',
  'switch', 'switches', 'connector', 'ground', 'terminal', 'cable', 'cables', 'key', 'fob', 'lock',
  'latch', 'regulator', 'blend', 'door', 'doors', 'window', 'windows', 'mirror', 'mirrors', 'glass',
  'blade', 'blades', 'wire', 'wires', 'ignition', 'pack', 'packs', 'body', 'throttle', 'canister',
  'purge', 'pipe', 'hanger', 'flange', 'chain', 'guide', 'guides', 'idler', 'fan', 'fans', 'shroud',
  'core', 'complete', 'perform', 'performed', 'job', 'work', 'worn', 'failed', 'failure', 'broken',
  'cracked', 'loose', 'missing', 'recommended', 'needed', 'needs', 'mile', 'miles', 'interval',
  'synthetic', 'conventional', 'lube', 'bleed', 'bleeding', 'charging', 'scheduled', 'factory',
  'check', 'warning', 'rough', 'smoke', 'smell', 'pull', 'shake', 'hum', 'whine', 'stall', 'stalling',
  'toe', 'camber', 'caster', 'u', 'scan', 'code', 'codes', 'reset', 'program', 'module', 'rear',
  'wheel', 'wheels', 'when', 'while', 'during', 'after', 'before', 'under', 'over', 'into', 'onto',
  'low', 'high', 'cold', 'hot', 'noisy', 'slow', 'hard', 'soft', 'intermittent', 'there', 'is', 'are',
  'was', 'were', 'has', 'have', 'had', 'this', 'that', 'these', 'those', 'vehicle', 'car', 'truck',
  'by', 'up', 'out', 'off', 'not', 'no', 'yes', 'only', 'just', 'than', 'then', 'also', 'been',
  'vehcle', 'vehical', 'vechile', 'vehicule', 'diag', 'diags', 'ck', 'eng', 'brk', 'brks',
  'alt', 'batt', 'susp', 'cel', 'repl', 'rpl', 'insp',
]);

// Live make pages are `/vehicles/<group>/<make>/`, matching `src/data/vehicles.ts`.
const MAKE_PAGE_PATHS = {
  cadillac: '/vehicles/domestic/cadillac/',
  chevrolet: '/vehicles/domestic/chevrolet/',
  chrysler: '/vehicles/domestic/chrysler/',
  dodge: '/vehicles/domestic/dodge/',
  ford: '/vehicles/domestic/ford/',
  gm: '/vehicles/domestic/gm/',
  jeep: '/vehicles/domestic/jeep/',
  lincoln: '/vehicles/domestic/lincoln/',
  mercury: '/vehicles/domestic/mercury/',
  oldsmobile: '/vehicles/domestic/oldsmobile/',
  plymouth: '/vehicles/domestic/plymouth/',
  pontiac: '/vehicles/domestic/pontiac/',
  acura: '/vehicles/asian/acura/',
  honda: '/vehicles/asian/honda/',
  hyundai: '/vehicles/asian/hyundai/',
  infiniti: '/vehicles/asian/infiniti/',
  kia: '/vehicles/asian/kia/',
  lexus: '/vehicles/asian/lexus/',
  mazda: '/vehicles/asian/mazda/',
  mitsubishi: '/vehicles/asian/mitsubishi/',
  nissan: '/vehicles/asian/nissan/',
  subaru: '/vehicles/asian/subaru/',
  suzuki: '/vehicles/asian/suzuki/',
  toyota: '/vehicles/asian/toyota/',
  audi: '/vehicles/european/audi/',
  bentley: '/vehicles/european/bentley/',
  bmw: '/vehicles/european/bmw/',
  'land-rover': '/vehicles/european/land-rover/',
  'mercedes-benz': '/vehicles/european/mercedes-benz/',
  'mini-cooper': '/vehicles/european/mini-cooper/',
  porsche: '/vehicles/european/porsche/',
  'range-rover': '/vehicles/european/range-rover/',
  saab: '/vehicles/european/saab/',
  volkswagen: '/vehicles/european/volkswagen/',
  volvo: '/vehicles/european/volvo/',
};

const MAKE_PAGE_HREFS = new Set(Object.values(MAKE_PAGE_PATHS));

// Specific service pages from `src/data/service-details.ts`. First matches win.
const SERVICE_LINK_RULES = [
  { slug: 'abs-wheel-sensor', label: 'ABS wheel sensor', pattern: /\b(?:abs(?:\s+wheel)?\s+sensor|wheel[- ]speed sensor)\b/i },
  { slug: 'ac-compressor', label: 'A/C compressor', pattern: /\b(?:a\/c|ac|air conditioning)\s+compressor\b|\bcompressor\b.{0,24}\b(?:a\/c|ac)\b/i },
  { slug: 'cabin-filter', label: 'Cabin air filter', pattern: /\bcabin(?:\s+air)?\s+filter\b/i },
  { slug: 'brake-fluid', label: 'Brake fluid', pattern: /\bbrake fluid\b/i },
  { slug: 'power-steering-fluid', label: 'Power steering fluid', pattern: /\bpower steering fluid\b/i },
  { slug: 'water-pump', label: 'Water pump', pattern: /\bwater pump\b/i },
  { slug: 'radiator-hose', label: 'Radiator hose', pattern: /\bradiator hoses?\b/i },
  { slug: 'radiator-replacement', label: 'Radiator replacement', pattern: /\b(?:replace[sd]?|replacement)\b.{0,24}\bradiator\b|\bradiator\b.{0,24}\b(?:replace[sd]?|replacement)\b/i },
  { slug: 'radiator-repair', label: 'Radiator repair', pattern: /\bradiator\b/i },
  { slug: 'timing-belt', label: 'Timing belt', pattern: /\btiming belt\b/i },
  { slug: 'muffler-replacement', label: 'Muffler replacement', pattern: /\b(?:replace[sd]?|replacement)\b.{0,24}\bmuffler\b|\bmuffler\b.{0,24}\b(?:replace[sd]?|replacement)\b/i },
  { slug: 'muffler-repair', label: 'Muffler repair', pattern: /\bmuffler\b/i },
  { slug: 'alternator-replacement', label: 'Alternator replacement', pattern: /\b(?:replace[sd]?|replacement)\b.{0,24}\balternator\b|\balternator\b.{0,24}\b(?:replace[sd]?|replacement)\b/i },
  { slug: 'alternator-repair', label: 'Alternator repair', pattern: /\balternator\b/i },
  { slug: 'oil-change', label: 'Oil change', pattern: /\b(?:oil(?:\s+and\s+filter)?\s+change|oil and filter|lof)\b/i },
  { slug: '30k', label: '30,000-mile service', pattern: /\b(?:30k|30,000(?:-|\s*)mile)\b/i },
  { slug: '60k', label: '60,000-mile service', pattern: /\b(?:60k|60,000(?:-|\s*)mile)\b/i },
  { slug: '90k', label: '90,000-mile service', pattern: /\b(?:90k|90,000(?:-|\s*)mile)\b/i },
  { slug: 'tune-up', label: 'Tune-up', pattern: /\b(?:tune[- ]?up|spark plugs?)\b/i },
  { slug: 'fuel-injection', label: 'Fuel injection', pattern: /\b(?:fuel inject(?:ion|ors?)|injectors?)\b/i },
  { slug: 'fuel-ignition', label: 'Fuel and ignition', pattern: /\b(?:ignition coils?|fuel pump|fuel filter)\b/i },
  { slug: 'check-engine', label: 'Check engine light', pattern: /\bcheck engine(?:\s+light)?\b/i },
  { slug: 'engine-light', label: 'Engine diagnostics', pattern: /\b(?:obd(?:-?ii)?|engine codes?)\b/i },
  { slug: 'computer-diagnostics', label: 'Computer diagnostics', pattern: /\b(?:computer diagnostic|scan(?:ned)?(?:\s+for)?\s+codes?|diagnostic codes?)\b/i },
  { slug: 'cooling-system', label: 'Cooling system', pattern: /\b(?:overheat(?:ing)?|coolant|thermostat|cooling system)\b/i },
  { slug: 'air-conditioning', label: 'Air conditioning', pattern: /\b(?:a\/c|air conditioning|refrigerant)\b/i },
  { slug: 'brake-repair', label: 'Brake repair', pattern: /\b(?:brake|brakes|braking|pads?|rotors?|calipers?)\b/i },
  { slug: 'shocks-struts', label: 'Shocks and struts', pattern: /\b(?:shocks?|struts?)\b/i },
  { slug: 'wheel-alignment', label: 'Wheel alignment', pattern: /\b(?:wheel )?alignment|align(?:ed|ment)?\b/i },
  { slug: 'steering', label: 'Steering repair', pattern: /\b(?:steering|tie rods?)\b/i },
  { slug: 'suspension', label: 'Suspension repair', pattern: /\b(?:suspension|ball joints?|control arms?|wheel bearings?|bushings?)\b/i },
  { slug: 'transmission-repair', label: 'Transmission repair', pattern: /\b(?:transmission|transaxle|clutch)\b/i },
  { slug: 'fluid-flush', label: 'Fluid flush', pattern: /\b(?:coolant flush|transmission fluid|differential fluid|fluid flush|flushed)\b/i },
  { slug: 'exhaust', label: 'Exhaust repair', pattern: /\b(?:exhaust|catalytic)\b/i },
  { slug: 'emissions', label: 'Emissions repair', pattern: /\b(?:emissions?|oxygen sensor|o2 sensor|evap)\b/i },
  { slug: 'windshield', label: 'Windshield repair', pattern: /\bwindshield\b/i },
  { slug: 'bulb', label: 'Bulb replacement', pattern: /\b(?:headlights?|headlamps?|bulbs?)\b/i },
  { slug: 'auto-lock', label: 'Auto lock repair', pattern: /\b(?:door lock|power lock|lock actuator)\b/i },
  { slug: 'chassis', label: 'Chassis repair', pattern: /\b(?:cv axles?|chassis)\b/i },
  { slug: 'electrical', label: 'Electrical service', pattern: /\b(?:battery|starter|electrical|no[- ]start|no crank)\b/i },
  { slug: 'drivability', label: 'Drivability diagnostics', pattern: /\b(?:stall(?:ing|ed)?|hesitat(?:e|ion|ing)|rough idle|no[- ]start)\b/i },
  { slug: 'engine-repair', label: 'Engine repair', pattern: /\b(?:engine repair|head gasket|timing chain)\b/i },
  { slug: 'factory-maintenance', label: 'Factory maintenance', pattern: /\bfactory maintenance\b/i },
  { slug: 'scheduled-maintenance', label: 'Scheduled maintenance', pattern: /\bscheduled maintenance\b/i },
  { slug: 'routine-maintenance', label: 'Routine maintenance', pattern: /\broutine maintenance\b/i },
];

const SERVICE_PAGE_HREFS = new Set(SERVICE_LINK_RULES.map(rule => `/services/${rule.slug}/`));

const SHOP_PHRASES = [
  [/\bover[\s-]+heating\b/gi, 'overheating'],
  [/\bover[\s-]+heat\b/gi, 'overheat'],
  [/\br\s*(?:&|\/|and)\s*r\b/gi, 'replace'],
  [/\bp\s*\/\s*s\b/gi, 'power steering'],
  [/\ba\s*\/\s*c\b/gi, 'A/C'],
  [/\bck\s+eng(?:ine)?\s+light\b/gi, 'check engine light'],
  [/\bck\s+eng(?:ine)?\b/gi, 'check engine'],
];

const SHOP_TOKENS = {
  vehcle: 'vehicle',
  vehical: 'vehicle',
  vechile: 'vehicle',
  vehicule: 'vehicle',
  diag: 'diagnostic',
  diags: 'diagnostics',
  ck: 'check',
  eng: 'engine',
  brk: 'brake',
  brks: 'brakes',
  trans: 'transmission',
  alt: 'alternator',
  batt: 'battery',
  susp: 'suspension',
  cel: 'check engine light',
  repl: 'replace',
  rpl: 'replace',
  insp: 'inspect',
};

const REPAIR_PATTERN = new RegExp(`\\b(?:${REPAIR_TERMS.join('|')}|a/c|check\\s+engine|warning\\s+lights?)\\b`, 'i');
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const ACRONYMS = ['ABS', 'A/C', 'AC', 'CV', 'OEM', 'TPMS', 'O2', 'PCV', 'EGR', 'MAP', 'MAF', 'OBD', 'ATF', 'AWD', '4WD', 'FWD', 'LED', 'HID', 'SUV', 'HVAC', 'LOF', 'MPV', 'DOHC', 'SOHC', 'EFI', 'EVAP', 'CVT', 'RPM', 'DEF', 'DPF'];
const DROP_LINE = [
  /\b(?:authorize|authorise|authorization|authorisation|authorized\s+by|authorised\s+by)\b/i,
  /\bsignature\b/i,
  /\bsigned\b/i,
  /\bwarranty\s+(?:claim|claims|contact|dept|department|administrator|vendor|company|rep|desk)\b/i,
  /\b(?:contact|call|email|e-mail)\s+(?:the\s+)?(?:warranty|vendor|claims)\b/i,
  /\b(?:internal|shop|technician|tech|advisor)\s+notes?\b/i,
  /\bdo not\s+(?:tell|share|mention|discuss)\b/i,
  /\bconfidential\b/i,
  /\bprivate\s+note\b/i,
  /\b(?:ssn|social\s+security|date\s+of\s+birth)\b/i,
  /^(?:customer|cust\.?|owner|client)\s*[:\-]/i,
  /^(?:tech|advisor|writer|sa|ro|r\.o\.)\s*[:\-]/i,
  /\b(?:wife|husband|son|daughter|spouse)\b/i,
];
const PREFIXES = [
  /^(?:the\s+)?(?:customer|cust\.?|owner|guest|client)\s+(?:states?|said|says|reports?|reported|notes?|noted|complains?|complained|advises?|advised|mentioned)\s*[:,-]?\s*(?:that\s+)?/i,
  /^(?:c\/s|cs)\s*[:\-]\s*/i,
  /^(?:c\/s|cs)\s+/i,
];
const STREET_SUFFIX = '(?:street|st|avenue|ave|road|rd|boulevard|blvd|drive|dr|lane|ln|court|ct|place|pl|circle|cir|parkway|pkwy|highway|hwy|terrace|ter|way)';
const ADDRESS = new RegExp(String.raw`\b(\d{1,6})\s+((?:[A-Za-z0-9.'#-]+\s+){0,4})(${STREET_SUFFIX})\b\.?`, 'gi');
const STREET_STOP = new Set(['wheel', 'wheels', 'front', 'rear', 'all', 'left', 'right', 'timing', 'serpentine', 'water', 'power', 'test', 'drive', 'awd', '4wd', 'fwd', 'belt', 'shaft', 'train', 'axle', 'cycle']);

const MAKE_LOOKUP = new Map();

function addMake(key, slug) {
  if (key) MAKE_LOOKUP.set(key, slug);
}

for (const slug of VEHICLE_SLUGS) {
  addMake(slug, slug);
  addMake(slug.replace(/-/g, ' '), slug);
  addMake(slug.replace(/-/g, ''), slug);
}
for (const [key, slug] of Object.entries(EXTRA_ALIASES)) addMake(key, slug);

function displayName(slug) {
  if (DISPLAY_NAMES[slug]) return DISPLAY_NAMES[slug];
  return slug.split('-').map(part => part.charAt(0).toUpperCase() + part.slice(1)).join(' ');
}

function imageForSlug(slug) {
  const display = displayName(slug);
  return {
    slug,
    display,
    image: `/images/vehicles/${slug}.webp`,
    imageAlt: `${display}, the kind of vehicle serviced at Nichols Auto Repair in Wheat Ridge`,
  };
}

export function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, char => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[char]);
}

export function containsDisallowedPii(value) {
  const text = String(value ?? '');
  if (/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i.test(text)) return true;
  if (/(?:\+?1[\s.-]?)?(?:\(\s*\d{3}\s*\)|\d{3})[\s.-]\d{3}[\s.-]\d{4}/.test(text)) return true;
  if (/\b1?(?:800|833|844|855|866|877|888)\d{7}\b/.test(text)) return true;
  if (/\bhttps?:\/\/|\bwww\./i.test(text)) return true;
  if (/\b(?:[a-z0-9-]+\.)+(?:com|net|org|biz|info|email)\b/i.test(text)) return true;
  if (/\b\d{3}-\d{2}-\d{4}\b/.test(text)) return true;
  return /\b(?=[A-HJ-NPR-Z0-9]*[A-Z])(?=[A-HJ-NPR-Z0-9]*\d)[A-HJ-NPR-Z0-9]{17}\b/i.test(text);
}

function tidy(value) {
  return String(value ?? '')
    .replace(/[\u200B-\u200D\uFEFF]/g, '')
    .replace(/\s+/g, ' ')
    .replace(/\s+([,.;])/g, '$1')
    .replace(/([,.;]){2,}/g, '$1')
    .replace(/^[\s,;:.\-–—/|]+|[\s,;:.\-–—/|]+$/g, '')
    .trim();
}

function stripEmails(text) {
  return text.replace(/\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi, ' ');
}

function stripUrls(text) {
  return text
    .replace(/\b(?:https?:\/\/|www\.)[^\s<>"'()]+/gi, ' ')
    .replace(/\bmailto:[^\s<>"'()]+/gi, ' ')
    .replace(/\b(?:[a-z0-9-]+\.)+(?:com|net|org|biz|info|us|co|io|email|edu)\b(?:\/[^\s<>"'()]*)?/gi, ' ');
}

function stripVins(text) {
  return text
    .replace(/\bVIN\b\s*[:#-]?\s*[A-HJ-NPR-Z0-9]{8,17}\b/gi, ' ')
    .replace(/\b[A-HJ-NPR-Z0-9]{17}\b/gi, token => {
      const value = token.toUpperCase();
      return /[A-Z]/.test(value) && /\d/.test(value) ? ' ' : token;
    });
}

function stripPhones(text) {
  return text
    .replace(/(?:\+?1[\s.-]?)?(?:\(\s*\d{3}\s*\)|\d{3})[\s.-]\d{3}[\s.-]\d{4}\b/g, ' ')
    .replace(/\b1?(?:800|833|844|855|866|877|888)\d{7}\b/g, ' ');
}

function stripPlates(text) {
  const labeled = /\b(?:license|licence|lic\.?|plate|tag)(?:\s*(?:plate|#|no\.?|number))?\s*[:#-]?\s*[A-Z0-9][A-Z0-9-]{1,9}\b/gi;
  let next = text.replace(labeled, (full) => {
    const token = full.match(/([A-Z0-9][A-Z0-9-]{1,9})$/i)?.[1] ?? '';
    const compact = token.replace(/-/g, '');
    if (!/\d/.test(compact) || !/[A-Z]/i.test(compact) || compact.length < 4) return full;
    return ' ';
  });
  if (/\b(?:license|licence|plate|tag)\b/i.test(text)) {
    next = next
      .replace(/\b(?=[A-Z0-9-]*\d)(?=[A-Z0-9-]*[A-Z])[A-Z0-9]{2,4}-[A-Z0-9]{2,4}\b/gi, ' ')
      .replace(/\b(?=[A-Z0-9]*\d)(?=[A-Z0-9]*[A-Z])[A-Z0-9]{5,8}\b/gi, ' ');
  }
  return next;
}

function stripAddresses(text) {
  const withoutBox = text.replace(/\bP\.?\s*O\.?\s*Box\s+#?\s*\d+\b/gi, ' ');
  const address = new RegExp(ADDRESS.source, 'gi');
  return withoutBox.replace(address, (full, _number, name) => {
    const words = name.trim().toLowerCase().split(/\s+/).filter(Boolean).map(word => word.replace(/[^a-z0-9]/g, ''));
    if (!words.length || words.every(word => STREET_STOP.has(word))) return full;
    return ' ';
  });
}

function stripHonorifics(text) {
  return text.replace(/\b(?:mr|mrs|ms|miss|dr)\.?\s+[A-Z][A-Za-z'’.-]+(?:\s+[A-Z][A-Za-z'’.-]+)?\b/gi, ' ');
}

function stripNameSequences(text) {
  const patterns = [
    /\b[A-Z][a-z'’-]{1,30}(?:\s+[A-Z][a-z'’-]{1,30}){1,2}\b/g,
    /\b[A-Z]{2,30}(?:\s+[A-Z]{2,30}){1,2}\b/g,
  ];
  let next = text;
  for (const pattern of patterns) {
    next = next.replace(pattern, (full) => {
      const words = full.split(/\s+/).map(word => word.toLowerCase().replace(/[^a-z0-9]/g, ''));
      return words.every(word => word && !SAFE_WORDS.has(word)) ? ' ' : full;
    });
  }
  return next;
}

function wordToken(word) {
  return word.toLowerCase().replace(/[^a-z0-9]/g, '');
}

function nameLike(word) {
  if (!word || SAFE_WORDS.has(wordToken(word))) return false;
  const first = word.charAt(0);
  const capital = first === first.toUpperCase() && first !== first.toLowerCase();
  return word === word.toUpperCase() || capital;
}

function stripLeadingUnsafeWords(text) {
  const match = text.match(/^([A-Za-z'’-]{2,30}(?:\s+[A-Za-z'’-]{2,30}){0,2})\b/);
  if (!match) return text;
  const words = match[1].split(/\s+/);
  let count = 0;
  for (const word of words) {
    const token = wordToken(word);
    if (!token || SAFE_WORDS.has(token)) break;
    count += 1;
  }
  if (!count) return text;
  return text.slice(words.slice(0, count).join(' ').length).trim();
}

function stripIntroducedNames(text) {
  return text.replace(/\b(for|by|from|attn|attention|customer|owner|client)\s+([A-Za-z'’-]{2,30})(?:\s+([A-Za-z'’-]{2,30}))?/gi, (full, lead, first, second) => {
    if (!nameLike(first)) return full;
    if (second && !nameLike(second)) return `${lead} ${second}`;
    return ' ';
  });
}

function shouldDrop(text) {
  return DROP_LINE.some(pattern => pattern.test(text));
}

function stripPrefixes(text) {
  let next = text;
  for (let pass = 0; pass < 3; pass += 1) {
    const stripped = PREFIXES.reduce((value, pattern) => value.replace(pattern, ''), next);
    if (stripped === next) break;
    next = stripped.trim();
  }
  return next.replace(/\bI\s*,\s*[A-Z][A-Za-z'’.-]{1,40}(?:\s+[A-Z][A-Za-z'’.-]{1,40}){0,3}\s*,?/g, ' ');
}

export function expandShopCopy(text) {
  let value = String(text ?? '');
  for (const [pattern, replacement] of SHOP_PHRASES) value = value.replace(pattern, replacement);
  return value.replace(/[A-Za-z]+/g, word => SHOP_TOKENS[word.toLowerCase()] ?? word);
}

function mostlyUppercase(value) {
  const letters = value.replace(/[^A-Za-z]/g, '');
  if (letters.length < 4) return false;
  const upper = letters.replace(/[^A-Z]/g, '').length;
  return upper / letters.length >= 0.7;
}

function formatRepair(text) {
  const incoming = tidy(text);
  const shout = mostlyUppercase(incoming);
  let value = tidy(expandShopCopy(incoming))
    .replace(/\b(?:please\s+)?(?:call|e-mail|email|text|contact)\b/gi, ' ')
    .replace(/\b(?:at|from|on|in|near|by|for)\s*$/i, '');
  value = tidy(value);
  if (!value) return '';
  if (shout || mostlyUppercase(value)) value = value.toLowerCase();
  value = value.charAt(0).toUpperCase() + value.slice(1);
  value = value.replace(/\ba\/c\b/gi, 'A/C');
  for (const acronym of ACRONYMS) {
    value = value.replace(new RegExp(`\\b${acronym.replace('/', '\\/')}\\b`, 'gi'), acronym);
  }
  return tidy(value);
}

export function makePageHref(slug) {
  return slug && MAKE_PAGE_PATHS[slug] ? MAKE_PAGE_PATHS[slug] : null;
}

export function serviceLinksForRepairs(repairs) {
  const lines = Array.isArray(repairs) ? repairs : [];
  const links = [];
  const seen = new Set();
  for (const line of lines) {
    const text = String(line ?? '');
    if (!text) continue;
    for (const rule of SERVICE_LINK_RULES) {
      if (!rule.pattern.test(text) || seen.has(rule.slug)) continue;
      seen.add(rule.slug);
      links.push({ href: `/services/${rule.slug}/`, label: rule.label });
      break;
    }
    if (links.length === 2) break;
  }
  return links;
}

function isSafeMakeHref(href) {
  return typeof href === 'string' && MAKE_PAGE_HREFS.has(href);
}

function isSafeServiceHref(href) {
  return typeof href === 'string' && SERVICE_PAGE_HREFS.has(href);
}

function safeServiceLinks(story) {
  if (!Array.isArray(story?.serviceLinks)) return [];
  const links = [];
  for (const link of story.serviceLinks) {
    if (!link || !isSafeServiceHref(link.href) || typeof link.label !== 'string') continue;
    const label = tidy(link.label);
    if (!label || label.length > 40 || containsDisallowedPii(label)) continue;
    links.push({ href: link.href, label });
    if (links.length === 2) break;
  }
  return links;
}

function renderStoryTitle(story) {
  const title = escapeHtml(story.title);
  if (!isSafeMakeHref(story.makeHref) || typeof story.make !== 'string' || !story.make) return title;
  const make = escapeHtml(story.make);
  if (!title.includes(make)) return title;
  return title.replace(make, `<a href="${escapeHtml(story.makeHref)}">${make}</a>`);
}

function splitPieces(summary) {
  return String(summary ?? '')
    .split(/[\n\r;|]+/)
    .flatMap(part => part.split(/(?<=\.)\s+(?=[A-Z])/))
    .map(part => part.trim())
    .filter(Boolean);
}

function sanitizePiece(piece) {
  let text = stripLeadingUnsafeWords(stripPrefixes(tidy(piece)));
  if (!text) return '';
  if (shouldDrop(text)) return '';
  text = stripHonorifics(stripAddresses(stripPlates(stripPhones(stripVins(stripUrls(stripEmails(text)))))));
  text = stripLeadingUnsafeWords(stripIntroducedNames(stripNameSequences(text)));
  const original = tidy(text);
  text = tidy(expandShopCopy(original));
  if (!text || text.length > 180 || shouldDrop(text) || containsDisallowedPii(text)) return '';
  if (/\b(?:customer|cust\.?|authorize|authorise|signature|signed|vin)\b/i.test(text)) return '';
  if (!REPAIR_PATTERN.test(text) && !REPAIR_PATTERN.test(original)) return '';
  const formatted = formatRepair(original);
  if (!formatted || formatted.length < 2 || containsDisallowedPii(formatted) || !REPAIR_PATTERN.test(formatted)) return '';
  return formatted;
}

export function sanitizeRepairSummary(summary) {
  const repairs = [];
  const seen = new Set();
  for (const piece of splitPieces(summary)) {
    const repair = sanitizePiece(piece);
    if (!repair) continue;
    const key = repair.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    repairs.push(repair);
    if (repairs.length === MAX_REPAIRS) break;
  }
  return repairs;
}

function field(row, name) {
  if (!row || typeof row !== 'object') return undefined;
  if (name in row) return row[name];
  const camel = name.replace(/_([a-z])/g, (_, letter) => letter.toUpperCase());
  return row[camel];
}

function cleanYear(value) {
  const match = /^(\d{4})/.exec(String(value ?? '').trim());
  if (!match) return null;
  const year = Number(match[1]);
  if (year < 1900 || year > 2030) return null;
  return year;
}

export function normalizeDate(value) {
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    const year = value.getUTCFullYear();
    const month = String(value.getUTCMonth() + 1).padStart(2, '0');
    const day = String(value.getUTCDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(value ?? '').trim());
  if (!match) return '';
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (month < 1 || month > 12 || day < 1 || day > 31) return '';
  return `${match[1]}-${match[2]}-${match[3]}`;
}

export function formatPostedDate(value) {
  const postedDate = normalizeDate(value);
  if (!postedDate) return { postedDate: '', postedLabel: '' };
  const [year, month, day] = postedDate.split('-').map(Number);
  return { postedDate, postedLabel: `${MONTHS[month - 1]} ${day}, ${year}` };
}

function makeKey(value) {
  return tidy(value).toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, ' ').trim().replace(/\s+/g, ' ');
}

function formatUnknownMake(value) {
  if (value !== value.toUpperCase()) return value;
  return value.toLowerCase().replace(/\b([a-z])/g, letter => letter.toUpperCase());
}

export function resolveMake(value) {
  const cleaned = tidy(stripHonorifics(stripAddresses(stripPlates(stripPhones(stripVins(stripUrls(stripEmails(String(value ?? '')))))))));
  if (!cleaned || cleaned.length > 40 || containsDisallowedPii(cleaned)) return null;
  if (/^(unknown|n\/a|na|none|null|other|not specified|vehicle)$/i.test(cleaned)) return null;
  const key = makeKey(cleaned);
  const words = key.split(' ').filter(Boolean);
  if (!words.length || words.length > 4) return null;
  for (let size = words.length; size >= 1; size -= 1) {
    const slug = MAKE_LOOKUP.get(words.slice(0, size).join(' '));
    if (slug) return imageForSlug(slug);
  }
  return {
    slug: null,
    display: formatUnknownMake(cleaned),
    image: DEFAULT_VEHICLE_IMAGE,
    imageAlt: DEFAULT_VEHICLE_ALT,
  };
}

const MODEL_MAKE_ALIASES = {
  chevy: 'chevrolet',
  chev: 'chevrolet',
  vw: 'volkswagen',
  volkswagon: 'volkswagen',
  volkswagan: 'volkswagen',
  mercedes: 'mercedes-benz',
  mb: 'mercedes-benz',
  'mercedes benz': 'mercedes-benz',
  mini: 'mini-cooper',
  minicooper: 'mini-cooper',
  'mini cooper': 'mini-cooper',
  landrover: 'land-rover',
  'land rover': 'land-rover',
  rangerover: 'range-rover',
  'range rover': 'range-rover',
  'dodge ram': 'ram',
  ram: 'ram',
  'gmc truck': 'gmc',
  gmc: 'gmc',
  'general motors': 'gm',
};

const GENERIC_MODELS = new Set([
  'pickup', 'truck', 'van', 'suv', 'sedan', 'cab and chassis', 'chassis', 'wagon', 'coupe',
  'convertible', 'hatchback', 'crossover',
]);

const BLANK_MODELS = new Set(['unknown', 'n a', 'na', 'none', 'null', 'other', 'not specified']);

const TRIM_PHRASES = [
  'extended cab', 'crew cab', 'quad cab', 'supercrew', 'ex-l', 'limited', 'laramie', 'platinum',
  'titanium', 'touring', 'premier', 'prestige', 'premium', 'luxury', 'denali', 'sport', 'base',
  'ltz', 'slt', 'sel', 'sle', 'xlt', 'awd', '4wd', '2wd', 'fwd', 'rwd', '4x4', 'lx', 'ex', 'se',
  'ls', 'lt', 'xl',
];

function hyphenSlug(value) {
  return String(value ?? '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .replace(/-{2,}/g, '-');
}

function canonicalModel(value) {
  return tidy(String(value ?? ''))
    .toLowerCase()
    .replace(/[–—]/g, '-')
    .replace(/&/g, ' and ')
    .replace(/[_/]+/g, ' ')
    .replace(/\s*-\s*/g, '-')
    .replace(/[^a-z0-9\s-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function stripTrimTokens(model) {
  let text = ` ${model} `;
  for (let pass = 0; pass < 6; pass += 1) {
    const next = TRIM_PHRASES.reduce((value, phrase) => {
      const token = phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      return value.replace(new RegExp(`\\s${token}\\s`, 'g'), ' ');
    }, text).replace(/\s+/g, ' ');
    if (next === text) break;
    text = ` ${next.trim()} `;
  }
  return text.trim();
}

function modelRejected(value) {
  if (!value || value === '-' || GENERIC_MODELS.has(value) || BLANK_MODELS.has(value)) return true;
  const words = value.split(' ').filter(word => word && word !== 'and');
  return words.length > 0 && words.every(word => GENERIC_MODELS.has(word));
}

export function normalizeModelSlug(make, model) {
  const makeText = makeKey(make);
  if (!makeText) return null;
  let modelText = stripTrimTokens(canonicalModel(model));
  if (modelRejected(modelText)) return null;

  let makeSlug = MODEL_MAKE_ALIASES[makeText] || hyphenSlug(makeText);
  if (!makeSlug) return null;

  if (makeSlug === 'dodge' && modelText.split(' ')[0] === 'ram') {
    makeSlug = 'ram';
    modelText = modelText.split(' ').slice(1).join(' ');
    if (modelRejected(modelText)) return null;
  }
  if (makeSlug === 'gmc' && modelText.split(' ')[0] === 'truck') {
    modelText = modelText.split(' ').slice(1).join(' ');
    if (modelRejected(modelText)) return null;
  }

  const modelSlug = hyphenSlug(modelText);
  if (!modelSlug || !MODEL_SLUG.test(modelSlug) || !MODEL_SLUG.test(makeSlug)) return null;
  return `${makeSlug}-${modelSlug}`;
}

export function normalizePhotoManifest(value) {
  const source = value && typeof value === 'object' ? value : {};
  const slugs = [];
  const seen = new Set();
  const addSlug = (entry) => {
    const slug = String(entry ?? '').trim().toLowerCase();
    if (!MODEL_SLUG.test(slug) || seen.has(slug)) return;
    seen.add(slug);
    slugs.push(slug);
  };
  if (Array.isArray(source.slugs)) {
    for (const entry of source.slugs) addSlug(entry);
  }
  const files = {};
  if (source.files && typeof source.files === 'object' && !Array.isArray(source.files)) {
    for (const [key, name] of Object.entries(source.files)) {
      const slug = String(key).trim().toLowerCase();
      const filename = String(name ?? '').trim().toLowerCase();
      if (!MODEL_SLUG.test(slug) || !MODEL_FILENAME.test(filename)) continue;
      files[slug] = filename;
      addSlug(slug);
    }
  }
  slugs.sort((a, b) => a.localeCompare(b));
  const version = Number.isInteger(source.version) && source.version > 0 ? source.version : 1;
  const updatedAt = typeof source.updatedAt === 'string' ? source.updatedAt : null;
  return { version, updatedAt, slugs, files };
}

function emptyManifest() {
  return { version: 1, updatedAt: null, slugs: [], files: {} };
}

/**
 * @param {{ slugs?: string[], files?: Record<string, string> } | null | undefined} manifest
 * @param {string | null} slug
 */
export function filenameForModelSlug(manifest, slug) {
  if (!slug || !MODEL_SLUG.test(slug) || !manifest || typeof manifest !== 'object') return null;
  const files = manifest.files && typeof manifest.files === 'object' ? manifest.files : null;
  const mapped = files && typeof files[slug] === 'string' ? files[slug].trim().toLowerCase() : '';
  if (mapped && MODEL_FILENAME.test(mapped)) return mapped;
  const slugs = Array.isArray(manifest.slugs) ? manifest.slugs : [];
  if (slugs.some(entry => String(entry).trim().toLowerCase() === slug)) return `${slug}.webp`;
  return null;
}

function resolveModel(value) {
  const cleaned = tidy(stripHonorifics(stripAddresses(stripPlates(stripPhones(stripVins(stripUrls(stripEmails(String(value ?? '')))))))));
  if (!cleaned || cleaned.length > 48 || containsDisallowedPii(cleaned)) return '';
  if (/^(unknown|n\/a|na|none|null|other|not specified|-)$/i.test(cleaned)) return '';
  if (cleaned !== cleaned.toUpperCase()) return cleaned;
  return cleaned
    .toLowerCase()
    .split(/(\s+|-)/)
    .map(part => {
      if (!part || /^\s+$/.test(part) || part === '-') return part;
      if (/\d/.test(part) || (part.length <= 3 && /^[a-z0-9]+$/.test(part))) return part.toUpperCase();
      return part.charAt(0).toUpperCase() + part.slice(1);
    })
    .join('');
}

/**
 * @param {object} row
 * @param {{ slugs?: string[], files?: Record<string, string>, version?: number, updatedAt?: string | null } | null} [manifest]
 */
export function formatPublicStory(row, manifest = null) {
  const rawMake = field(row, 'vehicle_make');
  const rawModel = field(row, 'vehicle_model');
  const make = resolveMake(rawMake);
  if (!make) return null;
  const model = resolveModel(rawModel);
  const year = cleanYear(field(row, 'vehicle_year'));
  const repairs = sanitizeRepairSummary(field(row, 'repair_summary'));
  if (!repairs.length) return null;
  const { postedDate, postedLabel } = formatPostedDate(field(row, 'posted_date'));
  const title = [year, make.display, model].filter(Boolean).join(' ');
  if (!title || containsDisallowedPii(title) || repairs.some(containsDisallowedPii)) return null;
  const filename = filenameForModelSlug(manifest, normalizeModelSlug(rawMake, rawModel));
  const image = filename ? `/images/models/${filename}` : DEFAULT_VEHICLE_IMAGE;
  const imageAlt = filename
    ? `${title}, the kind of vehicle serviced at Nichols Auto Repair in Wheat Ridge`
    : DEFAULT_VEHICLE_ALT;
  return {
    postedDate,
    postedLabel,
    year,
    make: make.display,
    model,
    title,
    repairs,
    image,
    imageAlt,
    makeHref: makePageHref(make.slug),
    serviceLinks: serviceLinksForRepairs(repairs),
  };
}

/**
 * @param {unknown} rows
 * @param {{ slugs?: string[], files?: Record<string, string> } | null} [manifest]
 */
export function storiesFromRows(rows, manifest = null) {
  const stories = [];
  const seen = new Set();
  if (!Array.isArray(rows)) return stories;
  for (const row of rows) {
    const story = formatPublicStory(row, manifest);
    if (!story) continue;
    const key = [story.postedDate, story.title, ...story.repairs].join('|').toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    stories.push(story);
    if (stories.length === MAX_STORIES) break;
  }
  return stories;
}

function isSafeImage(src) {
  return typeof src === 'string' && /^\/images\/[a-z0-9./-]+\.(?:webp|jpg|jpeg|png)$/i.test(src) && !src.includes('..');
}

export function renderRepairGrid(stories, limit = MAX_STORIES) {
  const visible = (Array.isArray(stories) ? stories : []).slice(0, limit).filter(story => {
    return story && typeof story.title === 'string' && isSafeImage(story.image) && Array.isArray(story.repairs) && story.repairs.length
      && !containsDisallowedPii(story.title)
      && story.repairs.every(repair => typeof repair === 'string' && !containsDisallowedPii(repair));
  });
  if (!visible.length) return '';
  const cards = visible.map(story => {
    const repairs = story.repairs.map(repair => `<li>${escapeHtml(repair)}</li>`).join('');
    const time = story.postedDate && story.postedLabel
      ? `<time datetime="${escapeHtml(story.postedDate)}">${escapeHtml(story.postedLabel)}</time>`
      : '';
    const links = safeServiceLinks(story);
    const linkHtml = links.length
      ? `<p class="repair-card-links">${links.map(link => `<a href="${escapeHtml(link.href)}">${escapeHtml(link.label)}</a>`).join('')}</p>`
      : '';
    return `<article class="repair-card"><img src="${escapeHtml(story.image)}" alt="${escapeHtml(story.imageAlt || DEFAULT_VEHICLE_ALT)}" width="512" height="512" loading="lazy" decoding="async"><div class="repair-card-body">${time}<h3>${renderStoryTitle(story)}</h3><ul>${repairs}</ul>${linkHtml}</div></article>`;
  }).join('');
  return `<div class="repair-grid">${cards}</div>`;
}

export function repairListSchema(stories, limit = MAX_STORIES) {
  const visible = (Array.isArray(stories) ? stories : []).slice(0, limit).filter(story => story?.title && story.repairs?.length);
  if (!visible.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Cars we worked on at Nichols Auto Repair in Wheat Ridge',
    itemListOrder: 'https://schema.org/ItemListOrderDescending',
    numberOfItems: visible.length,
    itemListElement: visible.map((story, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'Service',
        name: story.title,
        description: story.repairs.join('. '),
        serviceType: story.repairs[0],
        areaServed: { '@type': 'City', name: 'Wheat Ridge' },
        provider: { '@id': 'https://nicholsautorepair.net/#shop' },
        ...(story.postedDate ? { datePublished: story.postedDate } : {}),
      },
    })),
  };
}

export function injectRepairMarkup(html, stories, limit = MAX_STORIES) {
  const grid = renderRepairGrid(stories, limit);
  if (!grid || !html.includes('<!--recent-repairs-->')) return { html, injected: false };
  let next = html.replace(/<!--recent-repairs-->[\s\S]*?<!--\/recent-repairs-->/g, `<!--recent-repairs-->${grid}<!--/recent-repairs-->`);
  next = next.replace(/<([a-z0-9]+)([^>]*\sdata-recent-repairs\b[^>]*)>/i, (match, tag, attrs) => {
    if (/\sdata-loaded\s*=/.test(attrs)) return match;
    return `<${tag}${attrs} data-loaded="server">`;
  });
  const schema = repairListSchema(stories, limit);
  if (schema && next.includes('</head>')) {
    const json = JSON.stringify(schema).replace(/</g, '\\u003c');
    next = next.replace('</head>', `<script type="application/ld+json">${json}</script></head>`);
  }
  return { html: next, injected: true };
}

export function isRepairFeedPage(pathname) {
  const path = pathname !== '/' && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
  return path === '/' || path === '/index.html' || path === '/repair-stories' || path === '/repair-stories/index.html';
}

export function repairStoryLimit(pathname) {
  const path = pathname !== '/' && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
  if (path === '/' || path === '/index.html') return 6;
  return MAX_STORIES;
}

export function isDatabaseUrl(value) {
  return typeof value === 'string'
    && value.length >= 16
    && value.length <= 4096
    && /^postgres(?:ql)?:\/\/\S+$/i.test(value)
    && !/\s/.test(value);
}

export async function queryPublicRepairStories(connectionString) {
  const sql = neon(connectionString, {
    readOnly: true,
    fetchOptions: { signal: AbortSignal.timeout(8000) },
  });
  return sql.query(PUBLIC_REPAIR_STORIES_SQL);
}

function jsonResponse(value, cacheControl) {
  return new Response(JSON.stringify(value), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': cacheControl,
      Date: new Date().toUTCString(),
      'X-Content-Type-Options': 'nosniff',
    },
  });
}

function cacheApi() {
  return globalThis.caches?.default;
}

function freshKey() {
  return new Request(FRESH_URL);
}

function staleKey() {
  return new Request(STALE_URL);
}

async function resolveFeed(env, ctx, query) {
  const cache = cacheApi();
  if (cache?.match) {
    const hit = await cache.match(freshKey()).catch(() => undefined);
    if (hit) return { response: hit };
  }

  if (!isDatabaseUrl(env?.SHOPKEY_DATABASE_URL)) {
    return { response: jsonResponse({ updated: null, stories: [] }, 'no-store') };
  }

  try {
    const rows = await query(env.SHOPKEY_DATABASE_URL);
    const manifest = await loadVehiclePhotoManifest(env);
    const feed = { updated: new Date().toISOString().slice(0, 10), stories: storiesFromRows(rows, manifest) };
    const response = jsonResponse(feed, 'public, max-age=86400, stale-while-revalidate=86400');
    if (cache?.put) {
      const write = Promise.all([
        cache.put(freshKey(), response.clone()).catch(() => {}),
        cache.put(staleKey(), jsonResponse(feed, 'public, max-age=604800')).catch(() => {}),
      ]);
      if (typeof ctx?.waitUntil === 'function') ctx.waitUntil(write);
      else await write;
    }
    return { response, feed };
  } catch {
    console.error('Recent repair feed failed');
    if (cache?.match) {
      const stale = await cache.match(staleKey()).catch(() => undefined);
      if (stale) {
        const headers = new Headers(stale.headers);
        headers.set('X-Repair-Feed', 'stale');
        return { response: new Response(stale.body, { status: 200, headers }) };
      }
    }
    return { response: jsonResponse({ updated: null, stories: [] }, 'public, max-age=300'), feed: { updated: null, stories: [] } };
  }
}

export async function loadRecentRepairs(env, ctx, query = queryPublicRepairStories) {
  const result = await resolveFeed(env, ctx, query);
  if (result.feed) return result.feed;
  return result.response.clone().json();
}

export async function serveRecentRepairs(request, env, ctx, query = queryPublicRepairStories) {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return new Response(null, { status: 405, headers: { Allow: 'GET' } });
  }
  return (await resolveFeed(env, ctx, query)).response;
}

export async function withRepairStories(request, response, env, ctx, query = queryPublicRepairStories) {
  const type = response.headers.get('content-type') || '';
  if (request.method !== 'GET' || !response.ok || !type.includes('text/html')) return response;
  const url = new URL(request.url);
  if (!isRepairFeedPage(url.pathname)) return response;

  let feed = { updated: null, stories: [] };
  try {
    feed = await loadRecentRepairs(env, ctx, query);
  } catch {
    feed = { updated: null, stories: [] };
  }

  const html = await response.text();
  const headers = new Headers(response.headers);
  headers.delete('content-length');
  headers.set('Cache-Control', 'public, max-age=3600, stale-while-revalidate=86400');
  const { html: next } = injectRepairMarkup(html, feed.stories, repairStoryLimit(url.pathname));
  return new Response(next, { status: response.status, statusText: response.statusText, headers });
}

const manifestMemory = new WeakMap();

function manifestCacheKey() {
  return new Request(MANIFEST_CACHE_URL);
}

async function readManifestCache() {
  try {
    const cache = cacheApi();
    if (!cache?.match) return null;
    const hit = await cache.match(manifestCacheKey());
    if (!hit) return null;
    return normalizePhotoManifest(await hit.json());
  } catch {
    return null;
  }
}

async function writeManifestCache(manifest) {
  try {
    const cache = cacheApi();
    if (!cache?.put) return;
    if (typeof cache.delete === 'function') await cache.delete(manifestCacheKey()).catch(() => {});
    await cache.put(manifestCacheKey(), new Response(JSON.stringify(manifest), {
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'public, max-age=60',
      },
    }));
  } catch {
    // The next read falls through to R2 when the edge cache is unavailable.
  }
}

function rememberManifest(bucket, manifest) {
  if (bucket && typeof bucket === 'object') manifestMemory.set(bucket, { at: Date.now(), manifest });
}

async function readR2Json(object) {
  if (!object) return null;
  if (typeof object.json === 'function') return object.json();
  if (typeof object.text === 'function') return JSON.parse(await object.text());
  if (typeof object.arrayBuffer === 'function') {
    return JSON.parse(new TextDecoder().decode(await object.arrayBuffer()));
  }
  throw new Error('Unreadable manifest');
}

export async function loadVehiclePhotoManifest(env) {
  const bucket = env?.VEHICLE_PHOTOS;
  if (!bucket || typeof bucket.get !== 'function') return emptyManifest();

  const api = cacheApi();
  if (api?.match) {
    const fromCache = await readManifestCache();
    if (fromCache) return fromCache;
  } else {
    const cached = manifestMemory.get(bucket);
    if (cached && Date.now() - cached.at < MANIFEST_TTL_MS) return cached.manifest;
  }

  try {
    const object = await bucket.get(MANIFEST_KEY);
    const manifest = object ? normalizePhotoManifest(await readR2Json(object)) : emptyManifest();
    if (api?.put) await writeManifestCache(manifest);
    else rememberManifest(bucket, manifest);
    return manifest;
  } catch {
    return manifestMemory.get(bucket)?.manifest || emptyManifest();
  }
}

function modelPhotoHeaders(filename, object) {
  const headers = new Headers();
  headers.set('Content-Type', filename.endsWith('.webp') ? 'image/webp' : 'image/jpeg');
  headers.set('Cache-Control', 'public, max-age=31536000, immutable');
  const etag = object?.httpEtag || (object?.etag ? `"${String(object.etag).replace(/"/g, '')}"` : '');
  if (etag) headers.set('ETag', etag);
  return headers;
}

export async function serveModelPhoto(request, env) {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return new Response(null, { status: 405, headers: { Allow: 'GET, HEAD' } });
  }
  const match = new URL(request.url).pathname.match(MODEL_PATH);
  if (!match) return new Response(null, { status: 404, headers: { 'Cache-Control': 'no-store' } });
  const filename = `${match[1]}.${match[2]}`;
  const bucket = env?.VEHICLE_PHOTOS;
  if (!bucket || typeof bucket.get !== 'function') {
    return new Response(null, { status: 404, headers: { 'Cache-Control': 'no-store' } });
  }
  try {
    const key = `models/${filename}`;
    const object = request.method === 'HEAD' && typeof bucket.head === 'function'
      ? await bucket.head(key)
      : await bucket.get(key);
    if (!object) return new Response(null, { status: 404, headers: { 'Cache-Control': 'no-store' } });
    const headers = modelPhotoHeaders(filename, object);
    if (request.method === 'HEAD') return new Response(null, { status: 200, headers });
    return new Response(object.body, { status: 200, headers });
  } catch {
    return new Response(null, { status: 404, headers: { 'Cache-Control': 'no-store' } });
  }
}
