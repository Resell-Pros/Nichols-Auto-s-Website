import { test, expect } from '@playwright/test';

import { guideLinks } from '../src/data/repair-guides';

const couponCodes = ['Brakes299', '10%off', 'Health123', 'Fluids123', 'Brakes123'] as const;

test('sitemap omits lastmod and lists every canonical route', async ({ request }) => {
  test.setTimeout(120000);
  const sitemap = await request.get('/sitemap.xml');
  expect(sitemap.ok()).toBeTruthy();
  expect(sitemap.headers()['content-type']).toMatch(/(?:application|text)\/xml/);
  const xml = await sitemap.text();
  expect(xml).toContain('<?xml version="1.0" encoding="UTF-8"?>');
  expect(xml).toContain('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">');
  expect(xml).not.toContain('<lastmod>');
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
  expect(urls.length).toBe(112 + 1 + guideLinks.length);
  expect(new Set(urls).size).toBe(urls.length);
  for (const url of urls) {
    expect(url.startsWith('https://nicholsautorepair.net/')).toBeTruthy();
    const path = new URL(url).pathname;
    expect((await request.get(path)).status(), path).toBe(200);
  }
  expect(urls).toEqual(expect.arrayContaining([
    'https://nicholsautorepair.net/',
    'https://nicholsautorepair.net/services/check-engine/',
    'https://nicholsautorepair.net/services/engine-light/',
    'https://nicholsautorepair.net/shop/specials/',
    'https://nicholsautorepair.net/appointments/',
  ]));
});

test('check engine and engine light pages are distinct and cross-linked', async ({ page }) => {
  await page.goto('/services/check-engine/');
  const checkTitle = await page.title();
  const checkH1 = await page.locator('main h1').innerText();
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://nicholsautorepair.net/services/check-engine/');
  await expect(page.locator('#main').getByRole('link', { name: 'Schedule Diagnostics' })).toHaveAttribute('href', '/appointments/');
  await expect(page.locator('#main').getByRole('link', { name: 'Call 303-421-1414' }).first()).toHaveAttribute('href', 'tel:+13034211414');
  await expect(page.locator('#main a[href="/services/engine-light/"]').first()).toBeVisible();
  await expect(page.getByRole('heading', { name: 'What affects check engine light diagnostic cost?' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'What is included in a diagnostic inspection?' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'What is the difference between a free code scan and a professional diagnostic?' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Can a check engine light be emissions-related?' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'What affects diagnostic turnaround time?' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Can you diagnose electrical and intermittent engine issues?' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Do I need an appointment for a check engine light?' })).toBeVisible();
  const checkFaqs = (await page.locator('script[type="application/ld+json"]').allTextContents())
    .flatMap(text => JSON.parse(text)['@graph'] ?? [JSON.parse(text)])
    .find(node => node['@type'] === 'FAQPage');
  expect(checkFaqs.mainEntity.length).toBeGreaterThanOrEqual(7);
  expect(JSON.stringify(checkFaqs)).not.toMatch(/\$\d+/);

  await page.goto('/services/engine-light/');
  await expect(page).toHaveTitle(/Engine Diagnostics & OBD-II Testing/);
  await expect(page.locator('main h1')).toHaveText('Engine Diagnostics & OBD-II Testing');
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://nicholsautorepair.net/services/engine-light/');
  await expect(page.locator('#main a[href="/services/check-engine/"]').first()).toBeVisible();
  expect(await page.title()).not.toBe(checkTitle);
  expect(await page.locator('main h1').innerText()).not.toBe(checkH1);
});

test('services index uses the updated heading and appointment CTA', async ({ page }) => {
  await page.goto('/services/');
  await expect(page.locator('main h1')).toHaveText('Car repair & maintenance in Wheat Ridge');
  await expect(page.locator('main')).not.toContainText('Maintenance included');
  await expect(page.locator('.page-intro').getByRole('link', { name: 'Schedule an Appointment' })).toHaveAttribute('href', '/appointments/');
  await expect(page.getByRole('heading', { name: 'Find a specific service' })).toBeVisible();
  await expect(page.locator('#main a[href="/services/brake-repair/"]')).toBeVisible();
  await expect(page.locator('#main a[href="/services/check-engine/"]')).toBeVisible();
});

test('Brakes299 lists the one-axle terms and carries through to booking', async ({ page }) => {
  await page.goto('/shop/specials/?utm_source=google');
  const card = page.locator('article#Brakes299');
  await expect(card.getByRole('heading')).toContainText('$299 brake package per axle');
  await expect(card).toContainText('Front or rear');
  await expect(card).toContainText('brake pads, new hardware, installation labor and a visual vehicle health check');
  await expect(card.locator('.fine')).toContainText('Rotors and additional repairs cost extra.');
  await expect(card.locator('.fine')).toContainText('No cash value. Cannot be combined with any other offer.');
  await card.locator('.coupon-book').click();
  expect(new URL(page.url()).searchParams.get('utm_source')).toBe('google');
  await expect(page.getByLabel('More information')).toHaveValue('Coupon code: Brakes299');
  await expect(page.locator('#booking-coupon-applied')).toContainText('Brakes299');
});

test('specials cards book with a coupon and appointments prefill valid codes', async ({ page }) => {
  await page.goto('/shop/specials/');
  const books = page.getByRole('link', { name: 'Book with this coupon' });
  await expect(books).toHaveCount(couponCodes.length);
  for (const [index, code] of couponCodes.entries()) {
    await expect(books.nth(index)).toHaveAttribute('href', `/appointments/?coupon=${encodeURIComponent(code)}`);
  }
  await expect(page.locator('main')).toContainText('Any repair over $300');
  await expect(page.locator('main')).toContainText('Maximum discount $100');
  await expect(page.locator('main')).toContainText('Mention code at check-in. No cash value. Cannot be combined with any other offer.');
  await expect(page.locator('main')).not.toContainText('after taxes');

  await page.goto('/appointments/?coupon=Brakes123');
  await expect(page.getByLabel('More information')).toHaveValue('Coupon code: Brakes123');
  await expect(page.locator('#booking-coupon-applied')).toContainText('Brakes123');

  await page.goto('/appointments/?coupon=10%25off');
  await expect(page.getByLabel('More information')).toHaveValue('Coupon code: 10%off');

  await page.goto('/appointments/?coupon=health123');
  await expect(page.getByLabel('More information')).toHaveValue('Coupon code: Health123');

  await page.goto('/appointments/?coupon=not-a-real-coupon');
  await expect(page.getByLabel('More information')).toHaveValue('');
  await expect(page.locator('#booking-coupon-applied')).toBeHidden();
});

test('specials coupon links keep ad attribution params and still prefill the coupon', async ({ page }) => {
  await page.goto('/shop/specials/?gclid=test123&utm_source=google&utm_medium=cpc');
  const books = page.getByRole('link', { name: 'Book with this coupon' });
  await expect(books).toHaveCount(couponCodes.length);
  for (const [index, code] of couponCodes.entries()) {
    const href = await books.nth(index).getAttribute('href');
    const url = new URL(href!, 'http://127.0.0.1:4322');
    expect(url.pathname).toBe('/appointments/');
    expect(url.searchParams.get('coupon')).toBe(code);
    expect(url.searchParams.get('gclid')).toBe('test123');
    expect(url.searchParams.get('utm_source')).toBe('google');
    expect(url.searchParams.get('utm_medium')).toBe('cpc');
  }

  await books.nth(couponCodes.indexOf('Brakes123')).click();
  await expect(page).toHaveURL(/\/appointments\/\?/);
  const landed = new URL(page.url());
  expect(landed.searchParams.get('coupon')).toBe('Brakes123');
  expect(landed.searchParams.get('gclid')).toBe('test123');
  expect(landed.searchParams.get('utm_source')).toBe('google');
  expect(landed.searchParams.get('utm_medium')).toBe('cpc');
  await expect(page.getByLabel('More information')).toHaveValue('Coupon code: Brakes123');
  await expect(page.locator('#booking-coupon-applied')).toContainText('Brakes123');
});

test('coupon and attribution query params still fire appointment_request once', async ({ page }) => {
  const slot = { local_date: '2027-01-29', starts_at: '2027-01-29T15:30:00.000Z' };
  let posts = 0;
  await page.route('https://www.googletagmanager.com/**', route => route.abort());
  await page.route('https://challenges.cloudflare.com/turnstile/v0/api.js?*', route => route.fulfill({
    contentType: 'text/javascript',
    body: "window.turnstile={render:()=> 'test-widget',getResponse:()=> 'test-token',reset:()=>{}}",
  }));
  await page.route(url => url.origin === 'https://resellpros.com' && url.pathname === '/api/appointments/online', async route => {
    const headers = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'Content-Type',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS' };
    if (route.request().method() === 'OPTIONS') return route.fulfill({ status: 204, headers });
    if (route.request().method() === 'GET') {
      if (new URL(route.request().url()).searchParams.get('view') === 'hours') return route.fulfill({ headers, json: { ok: true, hours: [] } });
      return route.fulfill({ headers, json: { ok: true, site_key: 'test', slots: [slot] } });
    }
    posts++;
    const payload = route.request().postDataJSON();
    expect(payload.reason).toBe('Coupon code: Brakes123');
    return route.fulfill({ headers, status: 201, json: { ok: true, ends_at: '2027-01-29T16:30:00.000Z', needs_confirmation: true } });
  });

  await page.goto('/appointments/?coupon=Brakes123&gclid=test123&utm_source=google');
  await expect(page.getByLabel('More information')).toHaveValue('Coupon code: Brakes123');
  await page.evaluate(() => {
    const recorded: unknown[][] = [];
    (window as Window & { __appointmentEvents?: unknown[][] }).__appointmentEvents = recorded;
    window.gtag = (...args: unknown[]) => { recorded.push(args); };
  });
  await page.getByLabel('First name').fill('Website test');
  await page.getByLabel('Last name').fill('Example');
  await page.getByLabel('Phone number').fill('3035550100');
  await page.getByLabel('Email', { exact: true }).fill('driver@example.com');
  await page.getByRole('checkbox', { name: 'Oil Change', exact: true }).check();
  await page.getByRole('combobox', { name: 'Visit preference', exact: true }).selectOption('wait');
  await page.getByRole('radio', { name: 'Friday, January 29, 2027', exact: true }).check();
  await page.getByRole('combobox', { name: 'Time', exact: true }).selectOption(slot.starts_at);
  await page.getByRole('button', { name: 'Request appointment' }).click();
  await expect(page.getByRole('heading', { name: 'Appointment request received.' })).toBeVisible();
  expect(posts).toBe(1);
  expect(await page.evaluate(() => (window as Window & { __appointmentEvents?: unknown[][] }).__appointmentEvents ?? [])).toEqual([
    ['event', 'appointment_request', { event_category: 'lead', event_label: 'appointments_form' }],
  ]);
});

test('changed pages fit mobile, tablet, and desktop widths', async ({ page }) => {
  for (const width of [1440, 768, 390]) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of ['/services/', '/services/check-engine/', '/services/engine-light/', '/shop/specials/', '/appointments/?coupon=Fluids123']) {
      await page.goto(route);
      expect(await page.evaluate(() => document.documentElement.scrollWidth), `${route} at ${width}px`).toBeLessThanOrEqual(width);
    }
  }
});
