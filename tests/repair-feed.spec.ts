import { expect, test } from '@playwright/test';
import worker from '../worker/index.mjs';
import {
  FEED_CACHE_VERSION,
  PUBLIC_REPAIR_STORIES_SQL,
  containsDisallowedPii,
  expandShopCopy,
  formatPublicStory,
  injectRepairMarkup,
  makePageHref,
  renderRepairGrid,
  resolveMake,
  sanitizeRepairSummary,
  serveRecentRepairs,
  serviceLinksForRepairs,
  storiesFromRows,
  withRepairStories,
} from '../worker/repair-feed.mjs';
import { serviceDetails } from '../src/data/service-details';
import { vehicleMakePath, vehicleMakes } from '../src/data/vehicles';

const VIN = '1HGCM82633A004352';
const SECRET = 'postgres://shopkey_user:super-secret-password@ep-test.neon.tech/shopkey';

const messySummary = [
  'I, Johnathan Miller, authorize the above repairs and agree to pay the amount shown. Signed Johnathan Miller',
  'Replaced front brake pads and rotors',
  'Warranty claim contact claims@acmewarranty.com or call 888-555-0142',
  'Customer states Jane Doe heard a grinding noise from the front brakes',
  `VIN ${VIN}`,
  'License plate ABC-1234',
  'Towed from 1842 Vance Street',
  'INTERNAL NOTE: do not tell the customer we called his wife at (303) 555-0199',
  'Replaced the battery',
  'https://claims.example.com/ro/12',
  'Authorized by Robert Johnson',
  'Replaced cabin air filter',
].join('; ');

const forbidden = [
  'Johnathan', 'Miller', 'Jane', 'Doe', 'Robert', 'Johnson',
  'claims@', 'acmewarranty', '888-555-0142', '8885550142', '(303) 555-0199',
  VIN, 'ABC-1234', '1842', 'Vance', 'example.com', 'https://',
  'authorize', 'Signed', 'Warranty claim', 'wife',
];

let previousCaches: typeof globalThis.caches;

test.beforeEach(() => {
  previousCaches = globalThis.caches;
});

test.afterEach(() => {
  globalThis.caches = previousCaches;
});

test('the public query selects only non-identifying repair story columns', () => {
  const sql = PUBLIC_REPAIR_STORIES_SQL.toLowerCase();
  expect(sql).toContain('from shopkey_app.v_public_repair_stories');
  expect(sql).toContain('select posted_date, vehicle_year, vehicle_make, vehicle_model, repair_summary');
  expect(sql).not.toMatch(/\b(custid|customer|firstname|lastname|phone|email|vin|plate|address|employee|repairorderid|story_key|invoice)\b/);
});

test('scrubbing removes signed statements, warranty contacts, and identifiers from shop notes', () => {
  const repairs = sanitizeRepairSummary(messySummary);
  const published = repairs.join(' | ');
  expect(repairs.length).toBeGreaterThan(0);
  expect(published).toMatch(/front brake pads and rotors/i);
  expect(published).toMatch(/grinding noise/i);
  expect(published).toMatch(/battery/i);
  expect(published).toMatch(/cabin air filter/i);
  for (const secret of forbidden) expect(published).not.toContain(secret);
  expect(repairs.every(repair => !containsDisallowedPii(repair))).toBe(true);
  expect(published).not.toMatch(/\bcustomer\b/i);
});

test('real shop-note patterns are scrubbed before a story can be published', () => {
  const cases: Array<{ note: string; keep: RegExp; drop: string[] }> = [
    {
      note: 'I, Maria Lopez, authorize replacement of the water pump. Signed Maria Lopez 12/02/2026',
      keep: /$^/,
      drop: ['Maria', 'Lopez', 'authorize', 'Signed'],
    },
    {
      note: 'Warranty vendor: claims@acmewarranty.com and 888.555.0142. Replaced the alternator under warranty',
      keep: /alternator/i,
      drop: ['claims@', '888.555.0142', '888-555-0142'],
    },
    {
      note: 'CUSTOMER STATES THERE IS A GRINDING NOISE WHEN BRAKING',
      keep: /grinding noise/i,
      drop: ['CUSTOMER', 'STATES'],
    },
    {
      note: `Oil and filter change. VIN: ${VIN}. Plate # XYZ-1234`,
      keep: /oil and filter/i,
      drop: [VIN, 'XYZ-1234'],
    },
    {
      note: 'Call 1-800-555-0199 or text 888 555 0142. www.vendor-warranty.test/contact',
      keep: /$^/,
      drop: ['800-555-0199', '888 555 0142', 'vendor-warranty.test'],
    },
    {
      note: 'Replaced the serpentine belt after a no-start at 1842 Vance Street, Wheat Ridge',
      keep: /serpentine belt/i,
      drop: ['1842', 'Vance Street'],
    },
    {
      note: 'Diagnosed a 4 wheel drive vibration',
      keep: /4 wheel drive/i,
      drop: [],
    },
    {
      note: 'Replace the license plate light bulb',
      keep: /license plate light bulb/i,
      drop: [],
    },
    {
      note: 'C/S left front strut clunk over bumps',
      keep: /strut clunk/i,
      drop: ['C/S'],
    },
    {
      note: 'Mr. Alan Briggs requested an oil change. jane.briggs@gmail.com',
      keep: /oil change/i,
      drop: ['Alan', 'Briggs', 'jane.briggs@gmail.com'],
    },
  ];

  for (const entry of cases) {
    const repairs = sanitizeRepairSummary(entry.note);
    const published = repairs.join(' | ');
    if (String(entry.keep) === '/$^/') expect(repairs, entry.note).toEqual([]);
    else expect(published, entry.note).toMatch(entry.keep);
    for (const secret of entry.drop) expect(published, entry.note).not.toContain(secret);
    expect(containsDisallowedPii(published), entry.note).toBe(false);
  }
});

test('a story publishes the vehicle and the scrubbed work, never the private columns', () => {
  const story = formatPublicStory({
    posted_date: '2026-12-17',
    vehicle_year: 2018,
    vehicle_make: 'Chevy',
    vehicle_model: 'SILVERADO 1500',
    repair_summary: messySummary,
    customer_name: 'Jane Doe',
    vin: VIN,
    phone: '888-555-0142',
    email: 'jane@example.com',
    plate: 'ABC-1234',
    address: '1842 Vance Street',
    story_key: '998877',
  });
  expect(story).toMatchObject({
    postedDate: '2026-12-17',
    postedLabel: 'December 17, 2026',
    year: 2018,
    make: 'Chevrolet',
    model: 'Silverado 1500',
    title: '2018 Chevrolet Silverado 1500',
    image: '/images/workshop-hero.webp',
    imageAlt: 'A vehicle inside the Nichols Auto Repair shop in Wheat Ridge',
  });
  const encoded = JSON.stringify(story);
  for (const secret of [...forbidden, '998877', 'jane@example.com', 'customer_name']) {
    expect(encoded).not.toContain(secret);
  }
  expect(story?.repairs.some(repair => /brake pads/i.test(repair))).toBe(true);
});

test('dates from the database stay on the posted calendar day', () => {
  const story = formatPublicStory({
    posted_date: new Date('2026-12-17T00:00:00.000Z'),
    vehicle_year: '2016',
    vehicle_make: 'Subaru',
    vehicle_model: 'Outback',
    repair_summary: 'Rear wheel bearing replacement',
  });
  expect(story?.postedDate).toBe('2026-12-17');
  expect(story?.postedLabel).toBe('December 17, 2026');
  expect(story?.year).toBe(2016);
});

test('vehicle makes map to stock photos, with a shop photo when no make file exists', () => {
  expect(resolveMake('Chevy')).toMatchObject({ display: 'Chevrolet', image: '/images/vehicles/chevrolet.webp' });
  expect(resolveMake('VW')).toMatchObject({ display: 'Volkswagen', image: '/images/vehicles/volkswagen.webp' });
  expect(resolveMake('Mercedes Benz')).toMatchObject({ display: 'Mercedes-Benz', image: '/images/vehicles/mercedes-benz.webp' });
  expect(resolveMake('MINI')).toMatchObject({ display: 'MINI Cooper', image: '/images/vehicles/mini-cooper.webp' });
  expect(resolveMake('Land Rover')).toMatchObject({ display: 'Land Rover', image: '/images/vehicles/land-rover.webp' });
  expect(resolveMake('GMC')).toMatchObject({ display: 'GMC', image: '/images/vehicles/gmc.webp' });
  expect(resolveMake('GMC Truck')).toMatchObject({ display: 'GMC', image: '/images/vehicles/gmc.webp' });
  expect(resolveMake('General Motors')).toMatchObject({ display: 'GM', image: '/images/vehicles/gm.webp' });
  expect(resolveMake('Ram')).toMatchObject({ display: 'Ram', image: '/images/vehicles/ram.webp' });
  expect(resolveMake('Dodge Ram')).toMatchObject({ display: 'Ram', image: '/images/vehicles/ram.webp' });
  expect(resolveMake('Scion')).toMatchObject({ display: 'Scion', image: '/images/vehicles/scion.webp' });
  for (const make of ['Buick', 'Saturn', 'Hummer', 'Isuzu', 'Jaguar', 'Geo', 'Fiat']) {
    expect(resolveMake(make)?.image).toBe(`/images/vehicles/${make.toLowerCase()}.webp`);
  }
  expect(resolveMake('Buick LeSabre')).toMatchObject({ display: 'Buick', image: '/images/vehicles/buick.webp' });
  expect(resolveMake('Tesla')?.image).toBe('/images/vehicles/tesla.webp');
  expect(resolveMake('Tesla')?.display).toBe('Tesla');
});

test('a note that is only personal or warranty correspondence is not published', () => {
  expect(sanitizeRepairSummary('I, Jane Doe, authorize the above repairs. Signed Jane Doe')).toEqual([]);
  expect(formatPublicStory({
    vehicle_make: 'Honda',
    vehicle_model: 'Civic',
    vehicle_year: 2014,
    posted_date: '2026-12-01',
    repair_summary: 'Warranty claim contact claims@acmewarranty.com or call 888-555-0142',
  })).toBeNull();
});

test('rendered cards escape markup and omit disallowed contact details', () => {
  const [story] = storiesFromRows([{
    posted_date: '2026-12-17',
    vehicle_year: 2019,
    vehicle_make: 'Ford',
    vehicle_model: 'F-150 <script>',
    repair_summary: 'Replaced the starter',
  }]);
  const html = renderRepairGrid([story]);
  expect(html).toContain('2019 <a href="/vehicles/domestic/ford/">Ford</a> F-150 &lt;script&gt;');
  expect(html).not.toContain('<script>');
  expect(html).toContain('/images/workshop-hero.webp');
  expect(html).not.toContain('/images/vehicles/ford.webp');
  const page = injectRepairMarkup(`<!doctype html><html><head></head><body><div data-recent-repairs data-limit="6"><!--recent-repairs--><p>fallback</p><!--/recent-repairs--></div></body></html>`, [story, story, story, story, story, story, story], 6);
  expect(page.injected).toBe(true);
  expect(page.html.match(/<article/g)).toHaveLength(6);
  expect(page.html).toContain('data-loaded="server"');
  expect(page.html).toContain('ItemList');
  expect(page.html).not.toContain('<script>alert');
});

function installCache() {
  const store = new Map<string, Response>();
  globalThis.caches = {
    default: {
      async match(request: RequestInfo) {
        const url = request instanceof Request ? request.url : String(request);
        const hit = store.get(url);
        return hit ? hit.clone() : undefined;
      },
      async put(request: RequestInfo, response: Response) {
        const url = request instanceof Request ? request.url : String(request);
        store.set(url, response.clone());
      },
    },
  } as unknown as CacheStorage;
  return store;
}

test('an unconfigured repair feed is an empty uncached list', async () => {
  const response = await serveRecentRepairs(new Request('https://nicholsautorepair.net/api/recent-repairs'), {}, {});
  expect(response.status).toBe(200);
  expect(response.headers.get('Cache-Control')).toBe('no-store');
  expect(await response.json()).toEqual({ updated: null, stories: [] });
});

test('the worker route returns that empty list without a database secret', async () => {
  const response = await worker.fetch(new Request('https://nicholsautorepair.net/api/recent-repairs'), {}, {});
  expect(response.status).toBe(200);
  expect(await response.json()).toEqual({ updated: null, stories: [] });
  const denied = await worker.fetch(new Request('https://nicholsautorepair.net/api/recent-repairs', { method: 'POST' }), {}, {});
  expect(denied.status).toBe(405);
});

test('a successful query is cached for the day and a failure falls back to the stale list', async () => {
  const store = installCache();
  let calls = 0;
  const query = async () => {
    calls += 1;
    if (calls > 1) throw new Error(`connect failed ${SECRET}`);
    return [{
      posted_date: '2026-12-17',
      vehicle_year: 2018,
      vehicle_make: 'Honda',
      vehicle_model: 'Civic',
      repair_summary: 'Replaced front brake pads',
    }];
  };
  const request = new Request('https://nicholsautorepair.net/api/recent-repairs');
  const env = { SHOPKEY_DATABASE_URL: SECRET };
  const first = await serveRecentRepairs(request, env, {}, query);
  expect(first.headers.get('Cache-Control')).toContain('max-age=86400');
  expect((await first.json()).stories[0].title).toBe('2018 Honda Civic');
  const cached = await serveRecentRepairs(request, env, {}, query);
  expect((await cached.json()).stories).toHaveLength(1);
  expect(calls).toBe(1);

  store.delete(`https://nicholsautorepair.net/api/recent-repairs?feed=${FEED_CACHE_VERSION}`);
  const stale = await serveRecentRepairs(request, env, {}, query);
  expect(stale.headers.get('X-Repair-Feed')).toBe('stale');
  const body = await stale.text();
  expect(body).not.toContain('super-secret-password');
  expect(body).not.toContain('shopkey_user');
  expect(JSON.parse(body).stories[0].make).toBe('Honda');
});

test('a database failure with no cache still returns an empty list and hides the connection string', async () => {
  installCache();
  const response = await serveRecentRepairs(
    new Request('https://nicholsautorepair.net/api/recent-repairs'),
    { SHOPKEY_DATABASE_URL: SECRET },
    {},
    async () => { throw new Error(`connect failed ${SECRET}`); },
  );
  expect(response.headers.get('Cache-Control')).toBe('public, max-age=300');
  const body = await response.text();
  expect(body).not.toContain('super-secret-password');
  expect(JSON.parse(body)).toEqual({ updated: null, stories: [] });
});

test('homepage HTML receives the scrubbed cards from the worker', async () => {
  const html = `<!doctype html><html><head><title>Home</title></head><body><div id="recent-repairs" data-recent-repairs data-limit="6"><!--recent-repairs--><p>fallback</p><!--/recent-repairs--></div></body></html>`;
  const rows = Array.from({ length: 8 }, (_, index) => ({
    posted_date: '2026-12-17',
    vehicle_year: 2010 + index,
    vehicle_make: 'Honda',
    vehicle_model: 'Civic',
    repair_summary: `Replaced brake pads ${index}`,
  }));
  const response = await withRepairStories(
    new Request('https://nicholsautorepair.net/'),
    new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8' } }),
    { SHOPKEY_DATABASE_URL: SECRET },
    {},
    async () => rows,
  );
  const page = await response.text();
  expect(response.headers.get('Cache-Control')).toContain('max-age=3600');
  expect(page.match(/<article/g)).toHaveLength(6);
  expect(page).toContain('data-loaded="server"');
  expect(page).not.toContain('super-secret-password');
  expect(page).not.toContain('fallback');
});

function feed(stories: unknown[]) {
  return {
    status: 200,
    contentType: 'application/json',
    body: JSON.stringify({ updated: '2026-12-17', stories }),
  };
}

test('the homepage and repair stories page render the daily feed without private details', async ({ page }) => {
  const clean = Array.from({ length: 8 }, (_, index) => ({
    postedDate: `2026-12-${String(10 + index).padStart(2, '0')}`,
    postedLabel: `December ${10 + index}, 2026`,
    year: 2010 + index,
    make: index % 2 === 0 ? 'Honda' : 'Subaru',
    model: index % 2 === 0 ? 'Civic' : 'Outback',
    title: `${2010 + index} ${index % 2 === 0 ? 'Honda Civic' : 'Subaru Outback'}`,
    repairs: index === 0
      ? ['Replaced front brake pads and rotors', 'Oil and filter change']
      : ['Replaced the rear wheel bearing'],
    image: index === 0 ? '/images/models/honda-civic.webp' : index % 2 === 0 ? '/images/vehicles/honda.webp' : '/images/vehicles/subaru.webp',
    imageAlt: 'Stock vehicle photo used by Nichols Auto Repair in Wheat Ridge',
  }));
  const stories = [
    ...clean,
    {
      postedDate: '2026-12-18',
      postedLabel: 'December 18, 2026',
      year: 2014,
      make: 'Ford',
      model: 'F-150',
      title: '2014 Ford F-150',
      repairs: ['Call Jane Doe at 888-555-0142', 'claims@acmewarranty.com'],
      image: '/images/vehicles/ford.webp',
      imageAlt: 'Ford',
    },
    {
      postedDate: '2026-12-09',
      postedLabel: 'December 9, 2026',
      year: 2016,
      make: 'Toyota',
      model: 'Camry',
      title: '2016 Toyota Camry',
      repairs: ['Replaced the water pump', `VIN ${VIN}`],
      image: '/images/vehicles/toyota.webp',
      imageAlt: 'Toyota, the kind of vehicle serviced at Nichols Auto Repair in Wheat Ridge',
    },
  ];
  await page.route('**/api/recent-repairs', route => route.fulfill(feed(stories)));
  await page.setViewportSize({ width: 390, height: 900 });
  await page.goto('/');
  const home = page.locator('#recent-repairs');
  await expect(home.locator('article')).toHaveCount(6);
  await expect(home).toContainText('2010 Honda Civic');
  await expect(home).toContainText('Replaced front brake pads and rotors');
  await expect(home).not.toContainText(/Jane Doe|888-555-0142|claims@|1HGCM82633A004352/);
  await expect(home.locator('img').first()).toHaveAttribute('src', '/images/models/honda-civic.webp');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);

  await page.getByRole('link', { name: 'See the repair stories' }).click();
  await expect(page).toHaveURL(/\/repair-stories\/?$/);
  await expect(page).toHaveTitle('Cars We Worked On in Wheat Ridge, CO | Nichols Auto Repair');
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', 'Recent cars serviced at Nichols Auto Repair in Wheat Ridge, CO. See the year, make, model, and repairs. No customer names, VINs, or plates.');
  await expect(page.locator('h1')).toContainText('Cars we worked on');
  await expect(page.locator('main')).not.toContainText(/coming soon/i);
  const feedRoot = page.locator('#recent-repairs');
  await expect(feedRoot.locator('article')).toHaveCount(9);
  await expect(feedRoot).toContainText('2016 Toyota Camry');
  await expect(feedRoot).toContainText('Replaced the water pump');
  await expect(feedRoot).not.toContainText(/Jane Doe|888-555-0142|claims@|1HGCM82633A004352|VIN/);
  await expect(page.getByRole('heading', { name: 'A little car confidence.' })).toBeVisible();
  const nodes = (await page.locator('script[type="application/ld+json"]').allTextContents()).flatMap(text => {
    const data = JSON.parse(text);
    return data['@graph'] ?? [data];
  });
  expect(nodes.some(node => node['@type'] === 'CollectionPage' && node.about?.['@id'] === 'https://nicholsautorepair.net/#shop')).toBe(true);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});

test('shop abbreviations and typos become readable copy without inventing work', () => {
  expect(sanitizeRepairSummary('Diagnose vehcle over heating')).toEqual(['Diagnose vehicle overheating']);
  expect(sanitizeRepairSummary('R&R alt and batt')).toEqual(['Replace alternator and battery']);
  expect(sanitizeRepairSummary('R/R front brks')).toEqual(['Replace front brakes']);
  expect(sanitizeRepairSummary('CK A/C and P/S leak')).toEqual(['Check A/C and power steering leak']);
  expect(sanitizeRepairSummary('DIAG CEL')).toEqual(['Diagnostic check engine light']);
  expect(sanitizeRepairSummary('REPL TRANS FLUID AND SUSP CK')).toEqual(['Replace transmission fluid and suspension check']);
  expect(expandShopCopy('over heating vehcle')).toBe('overheating vehicle');

  const published = sanitizeRepairSummary('Diagnose vehcle over heating').join(' ');
  expect(published).not.toMatch(/thermostat|radiator|water pump|head gasket|replaced|found|failed/i);
  expect(published).not.toMatch(/warranty/i);
});

test('cleanup still drops names, phones, VINs, and plates', () => {
  const repairs = sanitizeRepairSummary([
    'Diagnose vehcle over heating for Jane Doe',
    `VIN ${VIN}`,
    'License plate ABC-1234',
    'Call 888-555-0142',
    'R&R batt',
  ].join('; '));
  const published = repairs.join(' | ');
  expect(published).toMatch(/overheating/i);
  expect(published).not.toMatch(/\bfor\s*$/i);
  expect(published).toMatch(/battery/i);
  for (const secret of ['Jane', 'Doe', VIN, 'ABC-1234', '888-555-0142']) {
    expect(published).not.toContain(secret);
  }
  expect(containsDisallowedPii(published)).toBe(false);
});

test('make and service links use only live vehicle and service routes', () => {
  for (const make of vehicleMakes) {
    expect(makePageHref(make.slug)).toBe(vehicleMakePath(make));
  }
  expect(makePageHref('gmc')).toBeNull();
  expect(makePageHref('buick')).toBeNull();
  expect(makePageHref('ram')).toBeNull();

  const liveServices = new Set(serviceDetails.map(service => `/services/${service.slug}/`));
  const honda = formatPublicStory({
    posted_date: '2026-12-17',
    vehicle_year: 2018,
    vehicle_make: 'Honda',
    vehicle_model: 'Civic',
    repair_summary: 'Replaced front brake pads and rotors; Oil and filter change',
  });
  expect(honda?.makeHref).toBe('/vehicles/asian/honda/');
  expect(honda?.serviceLinks).toEqual([
    { href: '/services/brake-repair/', label: 'Brake repair' },
    { href: '/services/oil-change/', label: 'Oil change' },
  ]);
  for (const link of honda?.serviceLinks ?? []) expect(liveServices.has(link.href)).toBe(true);

  const cooling = formatPublicStory({
    posted_date: '2026-12-17',
    vehicle_year: 2014,
    vehicle_make: 'Subaru',
    vehicle_model: 'Outback',
    repair_summary: 'Diagnose vehcle over heating',
  });
  expect(cooling?.repairs).toEqual(['Diagnose vehicle overheating']);
  expect(cooling?.serviceLinks).toEqual([{ href: '/services/cooling-system/', label: 'Cooling system' }]);
  expect(cooling?.repairs.join(' ')).not.toMatch(/thermostat|radiator|water pump/i);

  const gmc = formatPublicStory({
    posted_date: '2026-12-17',
    vehicle_year: 2016,
    vehicle_make: 'GMC',
    vehicle_model: 'Terrain',
    repair_summary: 'Replaced the cabin air filter',
  });
  expect(gmc?.makeHref).toBeNull();
  expect(gmc?.serviceLinks).toEqual([{ href: '/services/cabin-filter/', label: 'Cabin air filter' }]);

  expect(serviceLinksForRepairs(['Rotated the tires'])).toEqual([]);
  const html = renderRepairGrid([honda]);
  expect(html).toContain('href="/vehicles/asian/honda/"');
  expect(html).toContain('href="/services/brake-repair/"');
  expect(html).toContain('href="/services/oil-change/"');
  expect(html).not.toContain('/vehicles/honda/');
  expect(renderRepairGrid([{
    ...honda,
    makeHref: '/vehicles/honda/',
    serviceLinks: [{ href: 'https://evil.example/phish', label: 'Brake repair' }],
  }])).not.toContain('evil.example');
});

test('repair cards keep unobtrusive make and service links on small screens', async ({ page }) => {
  await page.route('**/api/recent-repairs', route => route.fulfill(feed([{
    postedDate: '2026-12-17',
    postedLabel: 'December 17, 2026',
    year: 2018,
    make: 'Honda',
    model: 'Civic',
    title: '2018 Honda Civic',
    repairs: ['Diagnose vehicle overheating'],
    image: '/images/workshop-hero.webp',
    imageAlt: 'A vehicle inside the Nichols Auto Repair shop in Wheat Ridge',
    makeHref: '/vehicles/asian/honda/',
    serviceLinks: [{ href: '/services/cooling-system/', label: 'Cooling system' }],
  }, {
    postedDate: '2026-12-16',
    postedLabel: 'December 16, 2026',
    year: 2016,
    make: 'GMC',
    model: 'Terrain',
    title: '2016 GMC Terrain',
    repairs: ['Replaced the cabin air filter'],
    image: '/images/workshop-hero.webp',
    imageAlt: 'A vehicle inside the Nichols Auto Repair shop in Wheat Ridge',
    makeHref: null,
    serviceLinks: [{ href: '/services/cabin-filter/', label: 'Cabin air filter' }],
  }])));
  await page.setViewportSize({ width: 390, height: 900 });
  await page.goto('/');
  const home = page.locator('#recent-repairs');
  await expect(home.getByRole('link', { name: 'Honda' })).toHaveAttribute('href', '/vehicles/asian/honda/');
  await expect(home.getByRole('link', { name: 'Cooling system' })).toHaveAttribute('href', '/services/cooling-system/');
  await expect(home.getByRole('link', { name: 'GMC' })).toHaveCount(0);
  await expect(home.getByRole('link', { name: 'Cabin air filter' })).toHaveAttribute('href', '/services/cabin-filter/');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);

  await page.goto('/repair-stories/');
  await expect(page.locator('#recent-repairs').getByRole('link', { name: 'Honda' })).toHaveAttribute('href', '/vehicles/asian/honda/');
  await page.getByRole('link', { name: 'Cooling system' }).click();
  await expect(page).toHaveURL(/\/services\/cooling-system\/?$/);
});

test('a missing repair feed leaves the public fallback in place', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.route('**/api/recent-repairs', route => route.fulfill({ status: 404, contentType: 'text/html', body: '<html>missing</html>' }));
  await page.goto('/repair-stories/');
  await expect(page.locator('.recent-repairs-fallback')).toContainText('customer names');
  await expect(page.locator('#recent-repairs article')).toHaveCount(0);
  expect(errors).toEqual([]);
});
