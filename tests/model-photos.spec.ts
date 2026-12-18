import { expect, test } from '@playwright/test';
import worker from '../worker/index.mjs';
import {
  DAILY_MODEL_PHOTO_LIMIT,
  FEED_CACHE_VERSION,
  RECENT_MODEL_PHOTO_SQL,
  decodeBase64Image,
  filenameForModelSlug,
  formatPublicStory,
  generateDailyModelPhotos,
  loadVehiclePhotoManifest,
  normalizeModelSlug,
  serveRecentRepairs,
} from '../worker/repair-feed.mjs';

const SECRET = 'postgres://shopkey_user:super-secret-password@ep-test.neon.tech/shopkey';
const SHOP = '/images/workshop-hero.webp';
const SEEDED = [
  'buick-lesabre', 'chevrolet-cruze', 'chevrolet-equinox', 'chevrolet-malibu', 'chevrolet-tahoe',
  'ford-bronco', 'ford-escape', 'ford-flex', 'gmc-terrain', 'honda-civic', 'honda-element',
  'jeep-cherokee', 'jeep-grand-cherokee', 'jeep-wrangler', 'lincoln-town-car',
  'mazda-cx-30', 'mazda-mx-5-miata', 'nissan-xterra', 'ram-1500',
  'toyota-matrix', 'toyota-rav4', 'toyota-tundra', 'volvo-xc90',
];

const SEEDED_CASES: Array<[string, string, string]> = [
  ['Buick', 'LeSabre', 'buick-lesabre'],
  ['Chevrolet', 'Cruze', 'chevrolet-cruze'],
  ['Chevy', 'Equinox LT AWD', 'chevrolet-equinox'],
  ['Chevrolet', 'Malibu LT', 'chevrolet-malibu'],
  ['Chevrolet', 'Tahoe LTZ', 'chevrolet-tahoe'],
  ['Ford', 'Bronco', 'ford-bronco'],
  ['Ford', 'Escape SE', 'ford-escape'],
  ['Ford', 'Flex SEL', 'ford-flex'],
  ['GMC', 'Terrain Denali', 'gmc-terrain'],
  ['Honda', 'Civic EX-L', 'honda-civic'],
  ['Honda', 'Element', 'honda-element'],
  ['Jeep', 'Cherokee Sport', 'jeep-cherokee'],
  ['Jeep', 'Grand Cherokee Limited', 'jeep-grand-cherokee'],
  ['Jeep', 'Wrangler Sport 4x4', 'jeep-wrangler'],
  ['Lincoln', 'Town Car', 'lincoln-town-car'],
  ['Mazda', 'CX-30', 'mazda-cx-30'],
  ['Mazda', 'MX-5 Miata', 'mazda-mx-5-miata'],
  ['Nissan', 'Xterra', 'nissan-xterra'],
  ['Ram', '1500 Laramie', 'ram-1500'],
  ['Toyota', 'Matrix', 'toyota-matrix'],
  ['Toyota', 'RAV4 AWD', 'toyota-rav4'],
  ['Toyota', 'Tundra', 'toyota-tundra'],
  ['Volvo', 'XC90', 'volvo-xc90'],
];

let previousCaches: typeof globalThis.caches;

test.beforeEach(() => {
  previousCaches = globalThis.caches;
});

test.afterEach(() => {
  globalThis.caches = previousCaches;
});

test('normalizeModelSlug matches every pre-seeded model and strips trim tokens', () => {
  for (const [make, model, slug] of SEEDED_CASES) {
    expect(normalizeModelSlug(make, model), `${make} ${model}`).toBe(slug);
  }
  expect(SEEDED_CASES.map(([, , slug]) => slug)).toEqual(SEEDED);
  expect(normalizeModelSlug('Dodge Ram', '1500 Crew Cab 4WD')).toBe('ram-1500');
  expect(normalizeModelSlug('Dodge', 'Ram 1500 Laramie')).toBe('ram-1500');
  expect(normalizeModelSlug('GMC Truck', 'Terrain Denali')).toBe('gmc-terrain');
  expect(normalizeModelSlug('VW', 'Jetta SE')).toBe('volkswagen-jetta');
  expect(normalizeModelSlug('Mercedes', 'E350 Luxury')).toBe('mercedes-benz-e350');
  expect(normalizeModelSlug('MINI', 'Clubman')).toBe('mini-cooper-clubman');
  expect(normalizeModelSlug('Ford', 'F-150 XLT SuperCrew')).toBe('ford-f-150');
  expect(normalizeModelSlug('Mazda', 'MX-5 Miata Touring')).toBe('mazda-mx-5-miata');
});

test('generic and blank model names never produce a slug', () => {
  for (const model of ['Pickup', ' pickup ', 'TRUCK', 'Pickup Truck', 'Van', 'SUV', 'Sedan', 'Cab & Chassis', 'Chassis', 'Wagon', 'Coupe', 'Convertible', 'Hatchback', 'Crossover', '', '   ', 'N/A', 'unknown']) {
    expect(normalizeModelSlug('Chevrolet', model), model).toBeNull();
  }
  expect(normalizeModelSlug('', 'Civic')).toBeNull();
  expect(normalizeModelSlug('Honda', null)).toBeNull();
  expect(normalizeModelSlug('Chevy', 'Silverado Limited')).toBe('chevrolet-silverado');
});

test('a manifest hit uses the exact model file and a miss uses the shop photo', () => {
  const manifest = {
    version: 1,
    updatedAt: '2026-12-18T19:36:53.216Z',
    slugs: ['chevrolet-equinox', 'nissan-xterra'],
    files: { 'honda-accord': 'honda-accord.jpg' },
  };
  const story = (make: string, model: string) => formatPublicStory({
    posted_date: '2026-12-17',
    vehicle_year: 2018,
    vehicle_make: make,
    vehicle_model: model,
    repair_summary: 'Replaced front brake pads',
  }, manifest);

  expect(story('Chevy', 'Equinox LT AWD')?.image).toBe('/images/models/chevrolet-equinox.webp');
  expect(story('Nissan', 'Xterra')?.image).toBe('/images/models/nissan-xterra.webp');
  expect(story('Honda', 'Accord EX-L')?.image).toBe('/images/models/honda-accord.jpg');
  expect(story('Chevrolet', 'Cruze')?.image).toBe(SHOP);
  expect(story('Nissan', 'Altima')?.image).toBe(SHOP);
  expect(story('Chevy', 'Pickup')?.image).toBe(SHOP);
  for (const make of ['Chevrolet', 'Nissan', 'Chevy']) {
    expect(story(make, 'Cruze')?.image).not.toContain('/images/vehicles/');
  }
  expect(story('Chevy', 'Equinox')?.imageAlt).toContain('Chevrolet Equinox');
  expect(story('Chevy', 'Pickup')?.imageAlt).toBe('A vehicle inside the Nichols Auto Repair shop in Wheat Ridge');
  expect(filenameForModelSlug({ slugs: ['honda-civic'], files: { 'honda-civic': '../secret.webp' } }, 'honda-civic')).toBe('honda-civic.webp');
});

test('the repair feed reads the R2 manifest and does not fall back to a make photo', async () => {
  const manifest = {
    version: 1,
    updatedAt: '2026-12-18T19:36:53.216Z',
    slugs: ['chevrolet-equinox', 'nissan-xterra'],
    files: { 'honda-accord': 'honda-accord.jpg' },
  };
  const bucket = memoryBucket({ 'models/manifest.json': JSON.stringify(manifest) });
  globalThis.caches = undefined as unknown as CacheStorage;
  const response = await serveRecentRepairs(
    new Request('https://nicholsautorepair.net/api/recent-repairs'),
    { SHOPKEY_DATABASE_URL: SECRET, VEHICLE_PHOTOS: bucket },
    {},
    async () => [
      row('Chevy', 'Equinox LT', 'Replaced front brake pads'),
      row('Chevrolet', 'Cruze', 'Replaced the starter'),
      row('Nissan', 'Altima', 'Replaced the battery'),
      row('Nissan', 'Xterra', 'Replaced the alternator'),
      row('Chevy', 'Pickup', 'Replaced the water pump'),
      row('Honda', 'Accord EX-L', 'Replaced the radiator'),
    ],
  );
  const stories = (await response.json()).stories;
  expect(stories.map((story: { image: string }) => story.image)).toEqual([
    '/images/models/chevrolet-equinox.webp',
    SHOP,
    SHOP,
    '/images/models/nissan-xterra.webp',
    SHOP,
    '/images/models/honda-accord.jpg',
  ]);
  expect(JSON.stringify(stories)).not.toContain('/images/vehicles/');
});

test('model photo requests are served from R2 only for a safe filename', async () => {
  const bytes = new Uint8Array([255, 216, 255, 217]);
  const jpeg = new Uint8Array([255, 216, 10, 217]);
  const bucket = memoryBucket({
    'models/honda-civic.webp': bytes,
    'models/honda-accord.jpg': jpeg,
    'models/honda-accord.jpeg': jpeg,
  });
  const env = { VEHICLE_PHOTOS: bucket };

  const webp = await worker.fetch(new Request('https://nicholsautorepair.net/images/models/honda-civic.webp'), env, {});
  expect(webp.status).toBe(200);
  expect(webp.headers.get('Content-Type')).toBe('image/webp');
  expect(webp.headers.get('Cache-Control')).toBe('public, max-age=31536000, immutable');
  expect(webp.headers.get('ETag')).toBe(`"${'models/honda-civic.webp'.length}"`);
  expect(webp.headers.get('X-Content-Type-Options')).toBe('nosniff');
  expect(new Uint8Array(await webp.arrayBuffer())).toEqual(bytes);

  const jpg = await worker.fetch(new Request('https://nicholsautorepair.net/images/models/honda-accord.jpg'), env, {});
  expect(jpg.headers.get('Content-Type')).toBe('image/jpeg');
  expect(new Uint8Array(await jpg.arrayBuffer())).toEqual(jpeg);
  const jpegResponse = await worker.fetch(new Request('https://nicholsautorepair.net/images/models/honda-accord.jpeg'), env, {});
  expect(jpegResponse.headers.get('Content-Type')).toBe('image/jpeg');

  const head = await worker.fetch(new Request('https://nicholsautorepair.net/images/models/honda-civic.webp', { method: 'HEAD' }), env, {});
  expect(head.status).toBe(200);
  expect(head.headers.get('ETag')).toBe(`"${'models/honda-civic.webp'.length}"`);
  expect(await head.text()).toBe('');
  expect(bucket.heads).toContain('models/honda-civic.webp');

  const missing = await worker.fetch(new Request('https://nicholsautorepair.net/images/models/ford-bronco.webp'), env, {});
  expect(missing.status).toBe(404);
  expect(missing.headers.get('Cache-Control')).toBe('no-store');

  const unbound = await worker.fetch(new Request('https://nicholsautorepair.net/images/models/honda-civic.webp'), {}, {});
  expect(unbound.status).toBe(404);

  for (const path of [
    '/images/models/foo.png',
    '/images/models/Foo.webp',
    '/images/models/a/b.webp',
    '/images/models/honda_civic.webp',
    '/images/models/..%2Fsecret.webp',
    '/images/models/',
  ]) {
    const denied = await worker.fetch(new Request(`https://nicholsautorepair.net${path}`), env, {});
    expect(denied.status, path).toBe(404);
  }
  expect(bucket.gets.some(key => key.includes('..') || key.includes('secret'))).toBe(false);

  const posted = await worker.fetch(new Request('https://nicholsautorepair.net/images/models/honda-civic.webp', { method: 'POST' }), env, {});
  expect(posted.status).toBe(405);
  expect(posted.headers.get('Allow')).toContain('GET');
});

test('the manifest is cached briefly and a read failure falls back without throwing', async () => {
  const manifest = { version: 1, updatedAt: '2026-12-18T19:36:53.216Z', slugs: ['honda-civic'] };
  const bucket = memoryBucket({ 'models/manifest.json': JSON.stringify(manifest) });
  globalThis.caches = undefined as unknown as CacheStorage;
  const env = { VEHICLE_PHOTOS: bucket };
  expect((await loadVehiclePhotoManifest(env)).slugs).toEqual(['honda-civic']);
  expect((await loadVehiclePhotoManifest(env)).slugs).toEqual(['honda-civic']);
  expect(bucket.gets.filter(key => key === 'models/manifest.json')).toHaveLength(1);

  const broken = {
    async get() {
      throw new Error(`connect failed ${SECRET}`);
    },
  };
  const fallback = await loadVehiclePhotoManifest({ VEHICLE_PHOTOS: broken });
  expect(fallback.slugs).toEqual([]);
});

test('decodeBase64Image accepts raw and data-url JPEG payloads', () => {
  const raw = new Uint8Array([255, 216, 255, 217]);
  const encoded = Buffer.from(raw).toString('base64');
  expect(decodeBase64Image(encoded)).toEqual(raw);
  expect(decodeBase64Image(`data:image/jpeg;base64,${encoded}`)).toEqual(raw);
  expect(decodeBase64Image('')).toBeNull();
  expect(decodeBase64Image(raw)).toEqual(raw);
});

test('the daily cron generates at most five missing model photos and keeps going after one failure', async () => {
  expect(DAILY_MODEL_PHOTO_LIMIT).toBe(5);
  const sql = RECENT_MODEL_PHOTO_SQL.toLowerCase();
  expect(sql).toContain('from shopkey_app.v_public_repair_stories');
  expect(sql).toContain('limit 30');
  expect(sql).not.toMatch(/\b(customer|phone|email|vin|plate|address|invoice)\b/);

  const bucket = memoryBucket({
    'models/manifest.json': JSON.stringify({
      version: 1,
      updatedAt: '2026-12-18T19:36:53.216Z',
      slugs: ['chevrolet-equinox', 'honda-civic'],
      files: { 'honda-civic': 'honda-civic.webp' },
    }),
  });
  const calls: Array<{ model: string; prompt: string; steps: number }> = [];
  const ai = {
    async run(model: string, input: { prompt: string; steps: number }) {
      calls.push({ model, prompt: input.prompt, steps: input.steps });
      if (input.prompt.includes('Bronco')) throw new Error('model overloaded');
      const marker = new Uint8Array([255, 216, calls.length, 217]);
      return { image: Buffer.from(marker).toString('base64') };
    },
  };
  const rows = [
    row('Chevy', 'Equinox LT AWD', 'Replaced front brake pads', 2018),
    row('Chevrolet', 'Pickup', 'Replaced the water pump', 2012),
    row('Nissan', 'Xterra', 'Replaced the alternator', 2008),
    row('Nissan', 'Xterra SE', 'Replaced the battery', 2008),
    row('GMC', 'Terrain Denali', 'Replaced the starter', null),
    row('Dodge', 'Ram 1500 Laramie', 'Replaced front brake pads', 2019),
    row('Ford', 'Bronco', 'Replaced the radiator', 2021),
    row('Jeep', 'Grand Cherokee Limited', 'Replaced the alternator', 2017),
    row('Mazda', 'CX-30', 'Replaced the battery', 2022),
  ];
  let queries = 0;
  const waits: Array<Promise<unknown>> = [];
  const env = {
    SHOPKEY_DATABASE_URL: SECRET,
    VEHICLE_PHOTOS: bucket,
    AI: ai,
    async queryRecentModelPhotoRows() {
      queries += 1;
      return rows;
    },
  };
  globalThis.caches = undefined as unknown as CacheStorage;
  const direct = await worker.scheduled({ cron: '0 9 * * *' }, env, {
    waitUntil(promise: Promise<unknown>) {
      waits.push(promise);
    },
  });
  expect(waits).toHaveLength(1);
  expect(queries).toBe(1);
  expect(direct.generated).toEqual(['nissan-xterra', 'gmc-terrain', 'ram-1500', 'jeep-grand-cherokee']);
  expect(direct.failed).toEqual(['ford-bronco']);
  expect(calls).toHaveLength(5);
  expect(calls.every(call => call.model === '@cf/black-forest-labs/flux-1-schnell' && call.steps === 4)).toBe(true);
  expect(calls.some(call => call.prompt.includes('CX-30') || call.prompt.includes('Pickup'))).toBe(false);
  expect(calls[0].prompt).toBe('Photorealistic 3/4 front-angle outdoor photo of a 2008 Nissan Xterra parked on a clean asphalt pullout with Colorado Rocky Mountain foothills in the background, natural daylight, sharp automotive photography, blank license plate, no text, no watermarks.');
  expect(calls[1].prompt).toContain('a GMC Terrain Denali parked');
  expect(calls[1].prompt).not.toContain('null');

  const stored = bucket.objects.get('models/nissan-xterra.jpg');
  expect(stored?.slice(0, 2)).toEqual(new Uint8Array([255, 216]));
  expect(bucket.puts.find(put => put.key === 'models/gmc-terrain.jpg')?.options).toEqual({
    httpMetadata: { contentType: 'image/jpeg' },
  });
  expect(bucket.objects.has('models/ford-bronco.jpg')).toBe(false);
  expect(bucket.objects.has('models/mazda-cx-30.jpg')).toBe(false);

  const manifest = JSON.parse(new TextDecoder().decode(bucket.objects.get('models/manifest.json')!));
  expect(manifest.slugs).toEqual([
    'chevrolet-equinox', 'gmc-terrain', 'honda-civic', 'jeep-grand-cherokee', 'nissan-xterra', 'ram-1500',
  ]);
  expect(manifest.files).toMatchObject({
    'honda-civic': 'honda-civic.webp',
    'nissan-xterra': 'nissan-xterra.jpg',
    'gmc-terrain': 'gmc-terrain.jpg',
    'ram-1500': 'ram-1500.jpg',
    'jeep-grand-cherokee': 'jeep-grand-cherokee.jpg',
  });
  expect(manifest.files['ford-bronco']).toBeUndefined();
  expect(manifest.version).toBe(1);
  expect(manifest.updatedAt > '2026-12-18T19:36:53.216Z').toBe(true);
  expect(FEED_CACHE_VERSION).toBe('v3');
});

test('a scheduled run with missing bindings or a failed read does not leak the database url', async () => {
  const ai = { async run() { throw new Error('should not run'); } };
  const skipped = await generateDailyModelPhotos({ VEHICLE_PHOTOS: memoryBucket(), AI: ai });
  expect(skipped).toMatchObject({ skipped: 'bindings', generated: [] });

  await expect(generateDailyModelPhotos({
    SHOPKEY_DATABASE_URL: SECRET,
    VEHICLE_PHOTOS: memoryBucket(),
    AI: ai,
  }, async () => {
    throw new Error(`connect failed ${SECRET}`);
  })).rejects.toThrow('could not read repair stories');

  const bucket = {
    async get() {
      throw new Error(`manifest ${SECRET}`);
    },
    async put() {
      throw new Error('should not write');
    },
  };
  await expect(generateDailyModelPhotos({
    SHOPKEY_DATABASE_URL: SECRET,
    VEHICLE_PHOTOS: bucket,
    AI: { async run() { throw new Error('should not run'); } },
  }, async () => [])).rejects.toThrow('could not read the photo manifest');
});

test('an empty bucket gets a manifest for the models generated in that run', async () => {
  const bucket = memoryBucket();
  const ai = {
    async run() {
      return { image: Buffer.from(new Uint8Array([255, 216, 7, 217])).toString('base64') };
    },
  };
  const deleted: string[] = [];
  const cacheStore = new Map<string, Response>();
  globalThis.caches = {
    default: {
      async match(request: RequestInfo) {
        const url = request instanceof Request ? request.url : String(request);
        return cacheStore.get(url)?.clone();
      },
      async put(request: RequestInfo, response: Response) {
        const url = request instanceof Request ? request.url : String(request);
        cacheStore.set(url, response.clone());
      },
      async delete(request: RequestInfo) {
        const url = request instanceof Request ? request.url : String(request);
        deleted.push(url);
        return cacheStore.delete(url);
      },
    },
  } as unknown as CacheStorage;
  const result = await generateDailyModelPhotos({
    SHOPKEY_DATABASE_URL: SECRET,
    VEHICLE_PHOTOS: bucket,
    AI: ai,
  }, async () => [row('Volvo', 'XC90', 'Replaced the battery', 2016)]);
  expect(result.generated).toEqual(['volvo-xc90']);
  const manifest = JSON.parse(new TextDecoder().decode(bucket.objects.get('models/manifest.json')!));
  expect(manifest.slugs).toEqual(['volvo-xc90']);
  expect(manifest.files['volvo-xc90']).toBe('volvo-xc90.jpg');
  expect(deleted).toEqual(expect.arrayContaining([
    `https://nicholsautorepair.net/api/recent-repairs?feed=${FEED_CACHE_VERSION}`,
    `https://nicholsautorepair.net/api/recent-repairs?feed=stale-${FEED_CACHE_VERSION}`,
  ]));
  bucket.gets.length = 0;
  const loaded = await loadVehiclePhotoManifest({ VEHICLE_PHOTOS: bucket });
  expect(loaded.files['volvo-xc90']).toBe('volvo-xc90.jpg');
  expect(bucket.gets).toEqual([]);
});

function row(make: string, model: string, repair: string, year: number | null = 2018) {
  return {
    posted_date: '2026-12-17',
    vehicle_year: year,
    vehicle_make: make,
    vehicle_model: model,
    repair_summary: repair,
  };
}

function memoryBucket(initial: Record<string, Uint8Array | string> = {}) {
  const objects = new Map<string, Uint8Array>();
  for (const [key, value] of Object.entries(initial)) {
    objects.set(key, typeof value === 'string' ? new TextEncoder().encode(value) : value);
  }
  const bucket = {
    objects,
    gets: [] as string[],
    heads: [] as string[],
    puts: [] as Array<{ key: string; options?: { httpMetadata?: { contentType?: string } } }>,
    async get(key: string) {
      bucket.gets.push(key);
      const body = objects.get(key);
      if (!body) return null;
      const copy = body.slice();
      return {
        body: copy,
        httpEtag: `"${key.length}"`,
        json: async () => JSON.parse(new TextDecoder().decode(copy)),
        text: async () => new TextDecoder().decode(copy),
      };
    },
    async head(key: string) {
      bucket.heads.push(key);
      if (!objects.has(key)) return null;
      return { httpEtag: `"${key.length}"` };
    },
    async put(key: string, body: Uint8Array | string, options?: { httpMetadata?: { contentType?: string } }) {
      const bytes = typeof body === 'string' ? new TextEncoder().encode(body) : body;
      objects.set(key, bytes.slice());
      bucket.puts.push({ key, options });
    },
  };
  return bucket;
}
