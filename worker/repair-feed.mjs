import { neon } from '@neondatabase/serverless';

const MAX_STORIES = 24;
const MAX_REPAIRS = 8;
const QUERY_LIMIT = 80;
// Bump FEED_CACHE_VERSION whenever the make-to-image map changes so cached feed JSON is rebuilt.
const FEED_CACHE_VERSION = 'v2';
const FRESH_URL = `https://nicholsautorepair.net/api/recent-repairs?feed=${FEED_CACHE_VERSION}`;
const STALE_URL = `https://nicholsautorepair.net/api/recent-repairs?feed=stale-${FEED_CACHE_VERSION}`;
const DEFAULT_VEHICLE_IMAGE = '/images/workshop-hero.webp';
const DEFAULT_VEHICLE_ALT = 'A vehicle inside the Nichols Auto Repair shop in Wheat Ridge';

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
]);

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

function formatRepair(text) {
  let value = tidy(text)
    .replace(/\b(?:please\s+)?(?:call|e-mail|email|text|contact)\b/gi, ' ')
    .replace(/\b(?:at|from|on|in|near|by)\s*$/i, '');
  value = tidy(value);
  if (!value) return '';
  const letters = value.replace(/[^A-Za-z]/g, '');
  if (letters.length >= 4 && letters === letters.toUpperCase()) value = value.toLowerCase();
  value = value.charAt(0).toUpperCase() + value.slice(1);
  value = value.replace(/\ba\/c\b/gi, 'A/C');
  for (const acronym of ACRONYMS) {
    value = value.replace(new RegExp(`\\b${acronym.replace('/', '\\/')}\\b`, 'gi'), acronym);
  }
  return tidy(value);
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
  text = tidy(text);
  if (!text || text.length > 180 || shouldDrop(text) || containsDisallowedPii(text)) return '';
  if (/\b(?:customer|cust\.?|authorize|authorise|signature|signed|vin)\b/i.test(text)) return '';
  if (!REPAIR_PATTERN.test(text)) return '';
  const formatted = formatRepair(text);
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

export function formatPublicStory(row) {
  const make = resolveMake(field(row, 'vehicle_make'));
  if (!make) return null;
  const model = resolveModel(field(row, 'vehicle_model'));
  const year = cleanYear(field(row, 'vehicle_year'));
  const repairs = sanitizeRepairSummary(field(row, 'repair_summary'));
  if (!repairs.length) return null;
  const { postedDate, postedLabel } = formatPostedDate(field(row, 'posted_date'));
  const title = [year, make.display, model].filter(Boolean).join(' ');
  if (!title || containsDisallowedPii(title) || repairs.some(containsDisallowedPii)) return null;
  return {
    postedDate,
    postedLabel,
    year,
    make: make.display,
    model,
    title,
    repairs,
    image: make.image,
    imageAlt: make.imageAlt,
  };
}

export function storiesFromRows(rows) {
  const stories = [];
  const seen = new Set();
  if (!Array.isArray(rows)) return stories;
  for (const row of rows) {
    const story = formatPublicStory(row);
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
    return `<article class="repair-card"><img src="${escapeHtml(story.image)}" alt="${escapeHtml(story.imageAlt || DEFAULT_VEHICLE_ALT)}" width="512" height="512" loading="lazy" decoding="async"><div class="repair-card-body">${time}<h3>${escapeHtml(story.title)}</h3><ul>${repairs}</ul></div></article>`;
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
    const feed = { updated: new Date().toISOString().slice(0, 10), stories: storiesFromRows(rows) };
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
