import { readFile } from 'node:fs/promises';
import { test, expect } from '@playwright/test';

const routes=['/','/about/','/services/','/classic-cars/','/repair-stories/','/reviews/','/contact/','/privacy/','/services/brakes/','/services/diagnostics/','/services/maintenance/','/services/steering-suspension/','/services/heating-cooling/','/services/transmission/','/guides/understanding-brake-vibration/','/guides/shocks-and-struts/','/guides/check-engine-light/'];

test('every page loads with working local links and image assets',async({page,request})=>{
 const errors:string[]=[];
 page.on('pageerror',error=>errors.push(error.message));
 const targets=new Set<string>();
 for(const route of routes){
  const response=await page.goto(route);
  expect(response?.status(),route).toBe(200);
  await expect(page.locator('main h1'),route).toHaveCount(1);
  await expect(page.locator('meta[name="robots"]'),route).toHaveAttribute('content','index, follow');
  for(const image of await page.locator('img').all()){
   await image.scrollIntoViewIfNeeded();
   await expect.poll(()=>image.evaluate((img:HTMLImageElement)=>img.complete&&img.naturalWidth>0),{message:route}).toBe(true);
  }
  const links=await page.locator('a[href^="/"]').evaluateAll(anchors=>anchors.map(a=>a.getAttribute('href')!));
  links.forEach(link=>targets.add(link));
 }
 for(const target of targets) expect((await request.get(target)).status(),target).toBe(200);
 expect(errors).toEqual([]);
});

test('service navigation reaches useful detail and the contact page',async({page})=>{
 await page.goto('/');
 await page.getByRole('link',{name:'Brakes & stopping power'}).click();
 await expect(page).toHaveURL(/\/services\/brakes\//);
 await expect(page.getByRole('heading',{name:'Here to help with'})).toBeVisible();
 await page.getByRole('link',{name:'Talk about your vehicle'}).click();
 await expect(page.getByRole('link',{name:'303-421-1414',exact:true}).first()).toHaveAttribute('href','tel:+13034211414');
});

test('mobile menu opens, navigates, and closes using Escape',async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.goto('/');
 const menu=page.getByRole('button',{name:'Menu'});
 await expect(menu).toHaveAttribute('aria-expanded','false');
 await menu.click();
 await expect(menu).toHaveAttribute('aria-expanded','true');
 await page.keyboard.press('Escape');
 await expect(menu).toHaveAttribute('aria-expanded','false');
 await menu.click();
 await page.getByRole('navigation',{name:'Main navigation'}).getByRole('link',{name:'Classic cars'}).click();
 await expect(page).toHaveURL(/\/classic-cars\//);
});

test('contact sends a verified message and preserves the same inquiry on retry', async ({ page }) => {
 const requests: Record<string,string>[] = [];
 await page.route('https://challenges.cloudflare.com/turnstile/v0/api.js?*', route => route.fulfill({
  contentType: 'text/javascript',
  body: "window.turnstile={render:(_,o)=>o.action,getResponse:id=>id,reset:()=>{}}",
 }));
 await page.route('https://resellpros.com/api/appointments/online?view=contact', route => {
  const headers = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'Content-Type',
   'Access-Control-Allow-Methods': 'GET, POST, OPTIONS' };
  if (route.request().method() === 'OPTIONS') return route.fulfill({ status: 204, headers });
  if (route.request().method() === 'GET') return route.fulfill({ headers, json: { ok: true, site_key: 'test' } });
  requests.push(route.request().postDataJSON());
  return route.fulfill({ headers, status: requests.length === 1 ? 503 : 201, json: { ok: requests.length > 1, email_sent: true } });
 });
 await page.goto('/contact/');
 const submit = page.getByRole('button', { name: 'Send message' });
 await submit.click();
 expect(requests).toHaveLength(0);
 await page.getByLabel('Your name',{exact:true}).fill('Test & Neighbor');
 await page.getByLabel('Phone number').fill('303-555-0100');
 await page.getByLabel('Your email',{exact:true}).fill('neighbor@example.com');
 await page.getByLabel('Vehicle year, make & model').fill('2015 Subaru Outback');
 await page.getByLabel('What can we help with?').fill('A noise & vibration');
 await submit.click();
 await expect(page.locator('#form-status')).toContainText('try again');
 await expect(page.getByLabel('What can we help with?')).toHaveValue('A noise & vibration');
 await submit.click();
 await expect(page.locator('#form-status')).toContainText('Check your inbox');
 await expect(page.getByRole('button', { name: 'Message sent' })).toBeDisabled();
 expect(requests).toHaveLength(2);
 expect(requests[0]).toMatchObject({ name: 'Test & Neighbor', email: 'neighbor@example.com',
  message: 'A noise & vibration', turnstile_token: 'nichols_contact' });
 expect(requests[0].request_id).toBeTruthy();
 expect(requests[0].request_id).toBe(requests[1].request_id);
});

test('preview indexing controls and sitemap are valid',async({request})=>{
 const robots=await request.get('/robots.txt');
 const robotsText=await robots.text();
 expect(robotsText).toContain('Allow: /');
 expect(robotsText).not.toContain('Disallow: /');
 expect(robotsText).toContain('Sitemap: https://nicholsautorepair.net/sitemap.xml');
 expect(await (await request.get('/')).text()).not.toContain('DESIGN PREVIEW');
 const sitemap=await request.get('/sitemap.xml');
 expect(sitemap.headers()['content-type']).toMatch(/(?:application|text)\/xml/);
 const urls = [...(await sitemap.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => new URL(match[1]).pathname);
 const canonicalPaths = new Set(urls);
 expect(canonicalPaths.size).toBe(urls.length);
 expect(canonicalPaths).toContain('/services/brakes/');
 const redirectRules = (await readFile('dist/_redirects', 'utf8')).trim().split('\n');
 const oldPaths = new Set<string>();
 for (const rule of redirectRules) {
  const [oldPath, destination, status] = rule.split(/\s+/);
  expect(oldPaths.has(oldPath), rule).toBe(false);
  oldPaths.add(oldPath);
  expect(canonicalPaths.has(destination), rule).toBe(true);
  expect(status, rule).toBe('301');
 }
 expect((await request.get('/this-page-does-not-exist/')).status()).toBe(404);
});

test('classic car page uses the confirmed copy', async ({ page }) => {
  await page.goto('/classic-cars/');
  await expect(page).toHaveTitle('Classic Car Repair in Wheat Ridge, CO | Nichols Auto Repair');
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', 'Looking for classic car repair in Wheat Ridge, CO? Discuss carburetor adjustments, drivability concerns, maintenance, and repair planning with Nichols Auto Repair. Call 303-421-1414.');
  await expect(page.locator('#main h1')).toHaveText('Classic Car Repair in Wheat Ridge, CO');
  const mainText = await page.locator('#main').innerText();
  expect(mainText.match(/5030 Kipling/g)).toHaveLength(1);
  expect(mainText.match(/303-421-1414/g)).toHaveLength(2);
  expect(mainText).not.toMatch(/warranty|family-owned|aggregate/i);
  expect(mainText).not.toMatch(/\bhours\b|8:30|5:30/i);
  const calls = page.locator('#main').getByRole('link', { name: 'Call 303-421-1414' });
  await expect(calls).toHaveCount(2);
  await expect(calls.nth(0)).toHaveAttribute('href', 'tel:+13034211414');
  await expect(calls.nth(1)).toHaveAttribute('href', 'tel:+13034211414');
  await expect(page.locator('#main').getByRole('link', { name: 'Ask about an appointment' })).toHaveAttribute('href', '/appointments/');
  const nodes = (await page.locator('script[type="application/ld+json"]').allTextContents()).flatMap(text => {
    const data = JSON.parse(text);
    return data['@graph'] ?? [data];
  });
  const faq = nodes.find(node => node['@type'] === 'FAQPage');
  const questions = await page.locator('.classic-faq h3').allTextContents();
  const answers = await page.locator('.classic-faq p').allTextContents();
  expect(faq.mainEntity.map((item: { name: string }) => item.name)).toEqual(questions);
  expect(faq.mainEntity.map((item: { acceptedAnswer: { text: string } }) => item.acceptedAnswer.text)).toEqual(answers);
  expect(nodes.find(node => node['@type'] === 'Service').provider['@id']).toBe('https://nicholsautorepair.net/#shop');
  expect(nodes.find(node => node['@type'] === 'BreadcrumbList').itemListElement.map((item: { name: string }) => item.name)).toEqual(['Home', 'Classic car repair']);
  const guide = await (await page.request.get('/llms.txt')).text();
  expect(guide).toContain('https://nicholsautorepair.net/classic-cars/');
  expect(guide).toContain('carburetor adjustments and repair planning');
});

test('desktop and small-screen layouts fit without horizontal scrolling',async({page})=>{
 for(const width of [1440,901,851,768,390,320]){
  await page.setViewportSize({width,height:900});
  for(const route of ['/','/contact/','/classic-cars/','/repair-stories/','/services/','/services/steering-suspension/','/services/brake-repair/','/vehicles/','/vehicles/european/mercedes-benz/']){
   await page.goto(route);
   expect(await page.evaluate(()=>document.documentElement.scrollWidth),`${route} at ${width}px`).toBeLessThanOrEqual(width);
  }
 }
});

const vehicleMenus = [
 {name:'Domestic', slug:'domestic', makes:['Cadillac','Chevrolet','Chrysler','Dodge','Ford','GM','Jeep','Lincoln','Mercury','Oldsmobile','Plymouth','Pontiac']},
 {name:'Asian', slug:'asian', makes:['Acura','Honda','Hyundai','Infiniti','Kia','Lexus','Mazda','Mitsubishi','Nissan','Subaru','Suzuki','Toyota']},
 {name:'European', slug:'european', makes:['Audi','Bentley','BMW','Land Rover','Mercedes-Benz','MINI Cooper','Porsche','Range Rover','Saab','Volkswagen','Volvo']},
];

test('vehicle menu matches the live menu and every make has its own page and image', async ({page, request}) => {
 await page.goto('/vehicles/');
 const disclosure = page.locator('.vehicle-menu summary');
 await disclosure.focus();
 await page.keyboard.press('Enter');

 const menu = page.locator('.vehicle-menu-panel');
 await expect(menu).toBeVisible();
 const sitemap = await (await request.get('/sitemap.xml')).text();
 const images = new Set<string>();

 for (const {name, slug, makes} of vehicleMenus) {
  const groupLink = menu.getByRole('link', {name, exact:true});
  await expect(groupLink).toHaveAttribute('href', `/vehicles/${slug}/`);
  const group = await request.get(`/vehicles/${slug}/`);
  expect(group.ok()).toBe(true);
  expect(sitemap).toContain(`/vehicles/${slug}/</loc>`);
  await expect(groupLink.locator('..').getByRole('listitem')).toHaveText(makes);

  for (const make of makes) {
   const href = await menu.getByRole('link', {name:make, exact:true}).getAttribute('href');
   const response = await request.get(href!);
   expect(response.ok(), href!).toBe(true);
   const html = await response.text();
   expect(html).toContain(`<title>`);
   expect(html).toContain(make);
   expect(html).not.toContain(`${make} repair in Wheat Ridge, CO`);
   expect(sitemap).toContain(`${href}</loc>`);
   const imageSrc = html.match(/src="(\/images\/vehicles\/[^"]+\.webp)"/)?.[1];
   expect(imageSrc, href!).toBeTruthy();
   expect(images.has(imageSrc!)).toBe(false);
   expect((await request.get(imageSrc!)).headers()['content-type']).toBe('image/webp');
   images.add(imageSrc!);
  }
 }
 expect(images.size).toBe(35);
 await page.keyboard.press('Escape');
 await expect(disclosure).toBeFocused();
 await expect(menu).toBeHidden();
});

test('vehicle submenu works on a small screen', async ({page}) => {
 await page.setViewportSize({width:320,height:740});
 await page.goto('/');
 await page.getByRole('button',{name:'Menu'}).click();
 await page.locator('.vehicle-menu summary').click();
 expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
 await expect(page.getByRole('navigation',{name:'Main navigation'}).getByRole('link',{name:'Financing Options'})).toHaveAttribute('href', 'https://apply.snapfinance.com?paramId=itTlPR8G48ZW%2BVlvsQTudWWnzGvZoPaMUjG%2FkQRDOROvs%2BvgA9DlM3YSf7%2F3L0d6');
 await expect(page.getByRole('navigation',{name:'Main navigation'}).getByRole('link',{name:'Financing Options'})).toHaveAttribute('target', '_blank');
 const reviewBadge = page.locator('.review-badge');
 await expect(reviewBadge).toContainText('471');
 await expect(reviewBadge).toContainText('Reviews');
 await expect(reviewBadge.locator('a')).toHaveCount(0);
 await page.getByRole('navigation',{name:'Main navigation'}).getByRole('link',{name:'Range Rover',exact:true}).click();
 await expect(page).toHaveURL(/\/vehicles\/european\/range-rover\//);
  await expect(page.getByRole('heading',{level:1})).toHaveText('Range Rover Sport and Velar mechanical repair');
 await expect.poll(() => page.locator('.vehicle-hero img').evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true);
 expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
 await page.getByRole('link',{name:'European',exact:true}).click();
 await expect(page.getByRole('heading',{level:1})).toHaveText('European vehicles');
});

test('service dropdown exposes all migrated service pages in the live menu categories', async ({page}) => {
 await page.goto('/');
 const menu = page.locator('.services-menu');
 const summary = menu.locator(':scope > summary');
 await summary.focus();
 await page.keyboard.press('Enter');
 await expect(menu.getByRole('link', {name:'View all services'})).toBeVisible();
 const groups = menu.locator('.nav-submenu > summary');
 await expect(groups).toHaveText([
  'A/C', 'Auto Repair', 'Brakes', 'Diagnostics', 'Electrical', 'Glass Repair',
  'Maintenance', 'Tires / Wheels', 'Transmission Repair', 'Underhood',
 ]);
 const links = await menu.locator('.nav-submenu a').evaluateAll(anchors => anchors.map(anchor => anchor.getAttribute('href')!));
 const redirects = (await readFile('dist/_redirects', 'utf8')).trim().split('\n');
 const services = redirects.filter(rule => rule.startsWith('/service-') && !rule.includes('video')).map(rule => rule.split(/\s+/)[1]);
 expect(links.filter(link => link !== '/services/fluid-flush/').sort()).toEqual([...services].sort());
 expect(links).toContain('/services/fluid-flush/');

 const maintenance = groups.getByText('Maintenance', {exact:true});
 await maintenance.click();
 const oilChange = menu.getByRole('link', {name:'Oil change service', exact:true});
 await expect(oilChange).toBeVisible();
 await oilChange.focus();
 await page.keyboard.press('Escape');
 await expect(oilChange).toBeHidden();
 await expect(maintenance).toBeFocused();
 await page.keyboard.press('Escape');
 await expect(summary).toBeFocused();
 await expect(menu.getByRole('link', {name:'View all services'})).toBeHidden();
 await summary.click();
 await maintenance.click();
 await oilChange.click();
 await expect(page).toHaveURL(/\/services\/oil-change\//);
  await expect(page.getByRole('heading', {level:1})).toHaveText('Oil change in Wheat Ridge');
});

test('mobile header reaches city and shop pages without using the footer', async ({page}) => {
 await page.setViewportSize({width:320,height:740});
 await page.goto('/');
 await page.getByRole('button', {name:'Menu'}).click();
 const nav = page.getByRole('navigation', {name:'Main navigation'});
 const shop = nav.locator('.shop-menu');
 await shop.locator(':scope > summary').click();
 for (const name of ['About us', 'Meet the team', 'Reviews', 'FAQs', 'Coupons & Discounts', 'Careers', 'Site map']) {
  await expect(shop.getByRole('link', {name, exact:true})).toBeVisible();
 }
 await shop.getByText('Service areas', {exact:true}).click();
 const cities = shop.locator('.nav-submenu li');
 await expect(cities).toHaveText(['Arvada, CO', 'Edgewater, CO', 'Golden, CO', 'Lakewood, CO', 'Wheat Ridge, CO']);
 expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
 await shop.getByRole('link', {name:'Arvada, CO', exact:true}).click();
 await expect(page).toHaveURL(/\/service-areas\/arvada\//);

 await page.getByRole('button', {name:'Menu'}).click();
 const services = nav.locator('.services-menu');
 await services.locator(':scope > summary').click();
 await services.getByText('Brakes', {exact:true}).click();
 await services.getByRole('link', {name:'Brake repair', exact:true}).click();
 await expect(page).toHaveURL(/\/services\/brake-repair\//);
});

test('booking calendar shows available Mountain times, validates notes, and handles a slot that was taken', async ({ page }) => {
 const slots = [
  { local_date: '2027-01-29', starts_at: '2027-01-29T15:30:00.000Z' },
  { local_date: '2027-01-29', starts_at: '2027-01-29T16:30:00.000Z' },
  { local_date: '2027-02-01', starts_at: '2027-02-01T17:30:00.000Z' },
  { local_date: '2027-02-02', starts_at: '2027-02-02T16:30:00.000Z' },
  { local_date: '2027-02-03', starts_at: '2027-02-03T15:30:00.000Z' },
 ];
 let submitted = 0;
 await page.route('https://challenges.cloudflare.com/turnstile/v0/api.js?*', route => route.fulfill({
  contentType: 'text/javascript',
  body: "window.turnstile={render:()=> 'test-widget',getResponse:()=> 'test-token',reset:()=>{}}",
 }));
 await page.route(url => url.origin === 'https://resellpros.com' && url.pathname === '/api/appointments/online', async route => {
  const headers = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'Content-Type',
   'Access-Control-Allow-Methods': 'GET, POST, OPTIONS' };
  if (route.request().method() === 'OPTIONS') return route.fulfill({ status: 204, headers });
  if (route.request().method() === 'GET') {
   const params = new URL(route.request().url()).searchParams;
   if (params.get('view') === 'hours') return route.fulfill({ headers, json: { ok: true, hours: [] } });
   expect(params.getAll('service').length).toBeGreaterThan(0);
   expect(params.get('visit')).toBe('wait');
   return route.fulfill({ headers, json: { ok: true, site_key: 'test', slots: slots.slice(submitted), other_service_days: ['2027-01-31'] } });
  }
  const payload = route.request().postDataJSON();
  expect(payload).toMatchObject({ starts_at: slots[submitted].starts_at, email: 'driver@example.com',
   phone: '(303) 555-0100', last_name: 'Example', address: { street: '5030 Kipling Street', unit: '', city: 'Wheat Ridge', state: 'CO', zip: '80033' },
   service_types: ['Alignment', 'Oil Change', 'Pre-purchase inspection', 'Other'], reason: 'A rattle on startup', visit_type: 'wait' });
  submitted++;
  return route.fulfill({ headers, status: submitted === 1 ? 409 : 201, json: submitted === 1 ? { ok: false, error: 'slot_taken' } : { ok: true, ends_at: '2027-01-29T18:00:00.000Z', needs_confirmation: true } });
 });
 await page.goto('/');
 await page.getByRole('link', { name: 'Book Appointment' }).click();
 await expect(page).toHaveURL(/\/appointments\//);
 const contact = page.getByRole('group', { name: 'Contact information', exact: true });
 const details = page.getByRole('group', { name: 'Appointment details', exact: true });
 await expect(contact.getByRole('group', { name: 'Address (optional)', exact: true })).toBeVisible();
 await expect(details.getByRole('group', { name: 'Date', exact: true })).toBeVisible();
 await expect(details.getByRole('combobox', { name: 'Time', exact: true })).toBeVisible();
 await expect(page.getByText('If you add an address, include the street, city, state, and ZIP.', { exact: true })).toHaveCount(0);
 const submit = page.getByRole('button', { name: 'Request appointment' });
 const date = details.getByRole('radio', { name: 'Friday, January 29, 2027', exact: true });
 const time = details.getByRole('combobox', { name: 'Time', exact: true });
 const service = (name: string) => details.getByRole('checkbox', { name, exact: true });
 const visit = details.getByRole('combobox', { name: 'Visit preference', exact: true });
 await expect(submit).toBeEnabled();
 await expect(time).toBeDisabled();
 await page.getByLabel('Street address').fill('5030 Kipling Street');
 await submit.click();
 await expect(contact.getByLabel('First name')).toBeFocused();
 await contact.getByLabel('First name').fill('Website test');
 await submit.click();
 await expect(contact.getByLabel('Last name')).toBeFocused();
 await contact.getByLabel('Last name').fill('Example');
 await submit.click();
 await expect(contact.getByLabel('Phone number')).toBeFocused();
 await contact.getByLabel('Phone number').fill('3035550100');
 await submit.click();
 await expect(contact.getByLabel('Email', { exact: true })).toBeFocused();
 await contact.getByLabel('Email', { exact: true }).fill('driver@example.com');
 await submit.click();
 await expect(contact.getByLabel('City', { exact: true })).toBeFocused();
 await contact.getByLabel('City', { exact: true }).fill('Wheat Ridge');
 await submit.click();
 await expect(contact.getByLabel('State', { exact: true })).toBeFocused();
 await contact.getByLabel('State', { exact: true }).fill('CO');
 await submit.click();
 await expect(contact.getByLabel('ZIP', { exact: true })).toBeFocused();
 await contact.getByLabel('ZIP', { exact: true }).fill('80033');
 await submit.click();
 await expect(service('Alignment')).toBeFocused();
 await service('Alignment').check();
 await submit.click();
 await expect(visit).toBeFocused();
 await visit.selectOption('wait');
 const otherDay = details.getByRole('radio', { name: 'Sunday, January 31, 2027, other services available' });
 await otherDay.check();
 await expect(time).toBeDisabled();
 await expect(page.locator('#booking-day-status')).toContainText('Try a different service or date.');
 await submit.click();
 expect(submitted).toBe(0);
 await expect(details.getByRole('radio', { name: 'Saturday, January 30, 2027, no appointments available' })).toBeDisabled();
 await details.getByRole('button', { name: 'Next month' }).click();
 await expect(details.locator('#booking-month')).toHaveText('February 2027');
 await expect(details.getByRole('radio', { name: 'Wednesday, February 3, 2027', exact: true })).toBeEnabled();
 await details.getByRole('radio', { name: 'Monday, February 1, 2027', exact: true }).check();
 await expect(time.locator('option')).toHaveText(['Select a time', '10:30 AM']);
 await details.getByRole('button', { name: 'Previous month' }).click();
 await expect(time).toBeDisabled();
 const notes = details.getByLabel('More information');
 await expect(notes).toBeVisible();
 for (const selection of ['Oil Change', 'Pre-purchase inspection']) {
  await service(selection).check();
  await expect(notes).not.toHaveAttribute('required', '');
 }
 for (const selection of ['Repair', 'Diagnosis', 'Other']) {
  await service(selection).check();
  await expect(notes).toBeVisible();
  await expect(notes).toHaveAttribute('required', '');
  await service(selection).uncheck();
  await expect(notes).not.toHaveAttribute('required', '');
 }
 await service('Other').check();
 await submit.click();
 await expect(date).toBeFocused();
 await date.check();
 await submit.click();
 await expect(time).toBeFocused();
 await time.selectOption(slots[0].starts_at);
 await submit.click();
 await expect(notes).toBeFocused();
 await notes.fill('A rattle on startup');
 await contact.getByLabel('First name').fill('Website test');
 await contact.getByLabel('Last name').fill('Example');
 await expect(page.getByLabel('Phone number')).toHaveAttribute('required', '');
 await expect(page.getByLabel('Email', { exact: true })).toHaveAttribute('required', '');
 await page.getByLabel('Phone number').fill('(303) 214-87238546486');
 await expect(page.locator('#booking-phone-error')).toBeVisible();
 await page.getByLabel('Phone number').fill('3035550100');
 await expect(page.getByLabel('Phone number')).toHaveValue('(303) 555-0100');
 await page.getByLabel('Email', { exact: true }).fill('driver@example');
 await expect(page.locator('#booking-email-error')).toBeVisible();
 await page.getByLabel('Email', { exact: true }).fill('driver@example.com');
 await expect(page.getByLabel('Unit #', { exact: true })).not.toHaveAttribute('required', '');
 await page.getByLabel('City', { exact: true }).fill('');
 await page.getByLabel('Street address').fill('5030 Kipling Street');
 await page.getByRole('button', { name: 'Request appointment' }).click();
 await expect(page.locator('#booking-address-error')).toContainText('Enter the city.');
 expect(submitted).toBe(0);
 await page.getByLabel('City', { exact: true }).fill('Wheat Ridge');
 await page.getByLabel('State', { exact: true }).fill('co');
 await page.getByLabel('ZIP', { exact: true }).fill('80033');
 await expect(page.getByLabel('State', { exact: true })).toHaveValue('CO');
 await page.getByRole('button', { name: 'Request appointment' }).click();
 await expect(page.getByRole('status')).toContainText('That time is no longer available.');
 await date.check();
 await expect(page.getByRole('option', { name: '8:30 AM', exact: true })).toHaveCount(0);
 await page.getByRole('combobox', { name: 'Time', exact: true }).selectOption(slots[1].starts_at);
 await page.getByRole('button', { name: 'Request appointment' }).click();
 const heading = page.getByRole('heading', { name: 'Appointment request received.' });
 const confirmation = page.getByRole('region', { name: 'Appointment request received.' });
 await expect(heading).toBeFocused();
 await expect(confirmation.locator('time')).toHaveAttribute('datetime', slots[1].starts_at);
 await expect(confirmation.getByText('Friday, January 29, 2027', { exact: true })).toBeVisible();
 await expect(confirmation.getByText('9:30 AM Mountain Time', { exact: true })).toBeVisible();
 await expect(confirmation.getByRole('link', { name: 'Need to make a change? Call 303-421-1414' })).toHaveAttribute('href', 'tel:+13034211414');
 await expect(confirmation.getByRole('link', { name: 'Get directions' })).toHaveAttribute('href', /google.com\/maps/);
 const downloadEvent = page.waitForEvent('download');
 await confirmation.getByRole('link', { name: 'Add to calendar' }).click();
 const download = await downloadEvent;
 expect(download.suggestedFilename()).toBe('nichols-auto-appointment.ics');
 const calendar = await readFile(await download.path(), 'utf8');
 expect(calendar).toContain('DTSTART:20270129T163000Z');
 expect(calendar).toContain('DTEND:20270129T180000Z');
 expect(calendar).toContain('STATUS:TENTATIVE');
 expect(calendar).toContain('LOCATION:5030 Kipling Street');
 await page.setViewportSize({ width: 390, height: 844 });
 await expect(confirmation).toBeVisible();
 expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
 expect(submitted).toBe(2);
});

test('home page answers local repair questions', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle('Nichols Auto Repair | Auto Repair in Wheat Ridge, CO');
  await expect(page.locator('main h1')).toHaveText('Nichols Auto Repair in Wheat Ridge');
  const main = page.locator('#main');
  await expect(main).toContainText('ASE certified');
  await expect(main).toContainText('3-year / 36,000-mile warranty');
  await expect(main).toContainText('most repairs');
  await expect(main.getByRole('link', { name: 'Apply for financing' })).toHaveAttribute('href', /apply\.snapfinance\.com/);
  await expect(main.getByRole('link', { name: 'Oil change service' })).toHaveAttribute('href', '/services/oil-change/');
  await expect(main.getByRole('link', { name: 'Toyota' })).toHaveAttribute('href', '/vehicles/asian/toyota/');
  await expect(main.getByRole('link', { name: 'Arvada, CO' })).toHaveAttribute('href', '/service-areas/arvada/');
  await expect(main.locator('.home-visit')).toContainText('5030 Kipling Street');
  await expect(main.locator('.home-visit')).toContainText('303-421-1414');
  const blocks = await page.locator('script[type="application/ld+json"]').evaluateAll(nodes => nodes.map(node => JSON.parse(node.textContent || '{}')));
  const types = blocks.map(block => block['@type']);
  expect(types).toEqual(expect.arrayContaining(['AutoRepair', 'FAQPage', 'WebSite']));
  const business = blocks.find(block => block['@type'] === 'AutoRepair');
  expect(business.hasOfferCatalog.itemListElement.length).toBeGreaterThan(40);
  expect(business.areaServed.map((area: { name: string }) => area.name)).toEqual(expect.arrayContaining(['Wheat Ridge', 'Arvada', 'Lakewood', 'Golden', 'Edgewater']));
  expect(business.sameAs).toEqual(['https://www.google.com/maps/place/?q=place_id:ChIJj8qvfx-Ga4cRj5fn6UNyGXI']);
  expect(JSON.stringify(blocks)).not.toContain('aggregateRating');
});

test('home and contact show Resell Pros hours and holiday closures', async ({ page }) => {
 const hours = [
  { local_date: '2027-01-04', opens: '09:30:00', closes: '17:30:00', special: false, closed: false },
  { local_date: '2027-01-05', opens: null, closes: null, special: true, closed: true },
 ];
 await page.route('https://resellpros.com/api/appointments/online?view=hours', route => route.fulfill({
  headers: { 'Access-Control-Allow-Origin': '*' }, json: { ok: true, hours },
 }));
 for (const path of ['/', '/contact/']) {
  await page.goto(path);
  const hours = page.locator('[data-shop-hours]');
  await expect(hours.getByText('9:30 AM–5:30 PM')).toBeVisible();
  await expect(hours.getByText('Tue, Jan 5 · Special hours')).toBeVisible();
  await expect(hours.getByText('Closed', { exact: true })).toBeVisible();
 }
});

test('expanded service pages keep contact details in the visit card', async ({ page }) => {
  for (const path of ['/services/oil-change/', '/services/wheel-alignment/', '/services/check-engine/']) {
    await page.goto(path);
    await expect(page.locator('main h1')).toHaveCount(1);
    await expect(page.getByRole('heading', { name: 'Brake repair at a glance' })).toHaveCount(0);
    await expect(page.getByRole('heading', { name: 'Visit the shop' })).toBeVisible();
    await expect(page.locator('.visit-aside')).toContainText('5030 Kipling Street');
    await expect(page.locator('.editorial-hero p').first()).not.toContainText('8:30 a.m.');
  }
});

test('brake repair page is written for local search and answer engines', async ({ page, request }) => {
  await page.goto('/services/brake-repair/');
  await expect(page).toHaveTitle('Brake repair in Wheat Ridge, CO | Nichols Auto Repair');
  await expect(page.locator('main h1')).toHaveCount(1);
  await expect(page.locator('main h1')).toHaveText('Brake repair in Wheat Ridge');
  const description = await page.locator('meta[name="description"]').getAttribute('content');
  expect(description).toContain('5030 Kipling Street');
  expect(description).toContain('303-421-1414');
  expect(description!.length).toBeLessThanOrEqual(170);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://nicholsautorepair.net/services/brake-repair/');
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', 'Brake repair in Wheat Ridge, CO | Nichols Auto Repair');
  await expect(page.locator('meta[property="og:description"]')).toHaveAttribute('content', description!);
  await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', 'https://nicholsautorepair.net/services/brake-repair/');
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', 'https://nicholsautorepair.net/images/services/brake-repair.webp');
  await expect(page.locator('meta[property="og:image:alt"]')).toHaveAttribute('content', /brake rotor and caliper/i);
  const hero = page.locator('.editorial-hero img');
  await expect(hero).toHaveAttribute('alt', /brake rotor and caliper/i);
  await expect.poll(() => hero.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true);

  const main = await page.locator('#main').innerText();
  expect(main).toContain('Monday–Friday, 8:30 AM–5:30 PM');
  expect(main).toContain('Saturday, 9:00 AM–3:00 PM');
  expect(main).not.toContain('Call for Saturday');
  expect(main).toContain('Walk-ins are welcome');
  expect(main).not.toMatch(/461 happy|Smooth Stops|cutting-edge|Reliable technicians/i);

  for (const href of [
    '/services/brake-fluid/', '/services/abs-wheel-sensor/', '/services/wheel-alignment/',
    '/appointments/', '/contact/', '/service-areas/arvada/', '/service-areas/lakewood/', '/service-areas/golden/',
  ]) {
    await expect(page.locator(`#main a[href="${href}"]`).first()).toBeVisible();
  }
  await expect(page.getByRole('heading', { level: 3, name: 'Where do I go for brake repair in Wheat Ridge?' })).toBeVisible();

  const blocks = await page.locator('script[type="application/ld+json"]').evaluateAll(nodes =>
    nodes.map(node => JSON.parse(node.textContent || '{}')),
  );
  const typed = blocks.flatMap(block => block['@graph'] ?? [block]);
  const types = typed.map(node => node['@type']);
  expect(types).toEqual(expect.arrayContaining(['AutoRepair', 'Service', 'FAQPage', 'BreadcrumbList']));
  const business = typed.find(node => node['@type'] === 'AutoRepair');
  expect(business.telephone).toBe('303-421-1414');
  expect(business.address.streetAddress).toBe('5030 Kipling Street');
  expect(business.address.postalCode).toBe('80033');
  expect(business.openingHoursSpecification).toEqual(expect.arrayContaining([
    expect.objectContaining({ opens: '08:30', closes: '17:30' }),
    expect.objectContaining({ dayOfWeek: 'Saturday', opens: '09:00', closes: '15:00' }),
  ]));
  expect(business.geo).toEqual({ '@type': 'GeoCoordinates', latitude: 39.788060349638, longitude: -105.109465832693 });
  expect(business.sameAs).toEqual(['https://www.google.com/maps/place/?q=place_id:ChIJj8qvfx-Ga4cRj5fn6UNyGXI']);
  expect(JSON.stringify(typed)).not.toContain('aggregateRating');
  const faq = typed.find(node => node['@type'] === 'FAQPage');
  expect(faq.mainEntity.length).toBeGreaterThanOrEqual(8);
  const visibleAnswer = await page.locator('#where-do-i-go-for-brake-repair-in-wheat-ridge + p').innerText();
  expect(faq.mainEntity[0].acceptedAnswer.text).toBe(visibleAnswer);
  const crumbs = typed.find(node => node['@type'] === 'BreadcrumbList');
  expect(crumbs.itemListElement.map((item: { name: string }) => item.name)).toEqual(['Home', 'Services', 'Brakes', 'Brake repair']);

  const llms = await request.get('/llms.txt');
  expect(llms.ok()).toBeTruthy();
  const guide = await llms.text();
  expect(guide).toContain('https://nicholsautorepair.net/services/brake-repair/');
  expect(guide).toContain('303-421-1414');
  expect(guide).toContain('5030 Kipling Street, Wheat Ridge, CO 80033');

  await page.setViewportSize({ width: 390, height: 900 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  await page.locator('#main').getByRole('link', { name: 'Book an appointment' }).first().click();
  await expect(page).toHaveURL(/\/appointments\//);
});

test('same-day limited services direct customers to call and a mixed request shows times', async ({ page }) => {
 const today = '2027-01-29';
 const tomorrow = { local_date: '2027-01-30', starts_at: '2027-01-30T15:30:00.000Z' };
 await page.route('https://challenges.cloudflare.com/turnstile/v0/api.js?*', route => route.fulfill({
  contentType: 'text/javascript',
  body: "window.turnstile={render:()=> 'test-widget',getResponse:()=> 'test-token',reset:()=>{}}",
 }));
 await page.route(url => url.origin === 'https://resellpros.com' && url.pathname === '/api/appointments/online', route => {
  const allowed = new URL(route.request().url()).searchParams.getAll('service').includes('Diagnosis');
  return route.fulfill({ headers: { 'Access-Control-Allow-Origin': '*' }, json: {
   ok: true, site_key: 'test', phone_only_date: allowed ? null : today, other_service_days: allowed ? [] : [today],
   slots: allowed ? [{ local_date: today, starts_at: '2027-01-29T16:30:00.000Z' }, tomorrow] : [tomorrow],
  } });
 });
 await page.goto('/appointments/');
 await page.getByRole('checkbox', { name: 'Oil Change' }).check();
 await page.getByRole('checkbox', { name: 'Alignment' }).check();
 await page.getByRole('combobox', { name: 'Visit preference' }).selectOption('wait');
 const restricted = page.getByRole('radio', { name: 'Friday, January 29, 2027, call for same-day availability' });
 const banner = page.locator('#booking-phone-only');
 const phone = banner.getByRole('link', { name: 'Call 303-421-1414' });
 await expect(banner.getByRole('heading', { name: 'Need an appointment today?' })).toBeVisible();
 expect((await banner.boundingBox())!.y).toBeLessThan((await page.locator('#booking-date-step').boundingBox())!.y);
 await page.setViewportSize({ width: 390, height: 844 });
 await expect(phone).toBeVisible();
 expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
 await expect(phone).toHaveAttribute('href', 'tel:+13034211414');
 await restricted.check();
 const time = page.getByRole('combobox', { name: 'Time', exact: true });
 await expect(time).toBeDisabled();
 await expect(time.locator('option')).toHaveText('Call for same-day availability');
 await page.getByRole('radio', { name: 'Saturday, January 30, 2027', exact: true }).check();
 await expect(time).toBeEnabled();
 await page.getByRole('checkbox', { name: 'Diagnosis' }).check();
 await expect(phone).toBeHidden();
 await page.getByRole('radio', { name: 'Friday, January 29, 2027', exact: true }).check();
 await expect(time).toBeEnabled();
 await expect(time.locator('option')).toHaveText(['Select a time', '9:30 AM']);
});

test('appointment_request fires only after a successful booking', async ({ page }) => {
 const slot = { local_date: '2027-01-29', starts_at: '2027-01-29T15:30:00.000Z' };
 let outcome: 'fail' | 'taken' | 'ok' = 'fail';
 let posts = 0;
 await page.route('https://www.googletagmanager.com/**', route => route.abort());
 await page.route('https://challenges.cloudflare.com/turnstile/v0/api.js?*', route => route.fulfill({
  contentType: 'text/javascript',
  body: "window.turnstile={render:()=> 'test-widget',getResponse:()=> window.__bookingToken,reset:()=>{}}",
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
  if (outcome === 'taken') return route.fulfill({ headers, status: 409, json: { ok: false, error: 'slot_taken' } });
  if (outcome === 'fail') return route.fulfill({ headers, status: 500, json: { ok: false } });
  return route.fulfill({ headers, status: 201, json: { ok: true, ends_at: '2027-01-29T16:30:00.000Z', needs_confirmation: posts !== 4, email_sent: posts !== 4 } });
 });
 const events = () => page.evaluate(() => (window as Window & { __appointmentEvents?: unknown[][] }).__appointmentEvents ?? []);
 const watchGtag = () => page.evaluate(() => {
  const recorded: unknown[][] = [];
  (window as Window & { __appointmentEvents?: unknown[][] }).__appointmentEvents = recorded;
  window.gtag = (...args: unknown[]) => { recorded.push(args); };
 });
 const fillBooking = async () => {
  await page.getByLabel('First name').fill('Website test');
  await page.getByLabel('Last name').fill('Example');
  await page.getByLabel('Phone number').fill('3035550100');
  await page.getByLabel('Email', { exact: true }).fill('driver@example.com');
  await page.getByRole('checkbox', { name: 'Oil Change', exact: true }).check();
  await page.getByRole('combobox', { name: 'Visit preference', exact: true }).selectOption('wait');
  await page.getByRole('radio', { name: 'Friday, January 29, 2027', exact: true }).check();
  await page.getByRole('combobox', { name: 'Time', exact: true }).selectOption(slot.starts_at);
 };
 await page.goto('/appointments/');
 await watchGtag();
 await page.getByRole('button', { name: 'Request appointment' }).click();
 await expect(page.getByLabel('First name')).toBeFocused();
 expect(posts).toBe(0);
 expect(await events()).toEqual([]);

 await fillBooking();
 await page.getByRole('button', { name: 'Request appointment' }).click();
 await expect(page.getByRole('status')).toContainText('Complete the verification before booking.');
 expect(posts).toBe(0);
 expect(await events()).toEqual([]);

 await page.evaluate(() => { (window as Window & { __bookingToken?: string }).__bookingToken = 'test-token'; });
 await page.getByRole('button', { name: 'Request appointment' }).click();
 await expect(page.getByRole('status')).toContainText('We couldn’t confirm your booking.');
 await expect(page.getByRole('heading', { name: 'Appointment request received.' })).toHaveCount(0);
 expect(posts).toBe(1);
 expect(await events()).toEqual([]);

 outcome = 'taken';
 await page.getByRole('button', { name: 'Request appointment' }).click();
 await expect(page.getByRole('status')).toContainText('That time is no longer available.');
 expect(posts).toBe(2);
 expect(await events()).toEqual([]);

 outcome = 'ok';
 await page.getByRole('radio', { name: 'Friday, January 29, 2027', exact: true }).check();
 await page.getByRole('combobox', { name: 'Time', exact: true }).selectOption(slot.starts_at);
 await page.getByRole('button', { name: 'Request appointment' }).click();
 await expect(page.getByRole('heading', { name: 'Appointment request received.' })).toBeVisible();
 expect(posts).toBe(3);
 expect(await events()).toEqual([
  ['event', 'appointment_request', { event_category: 'lead', event_label: 'appointments_form' }],
 ]);

 await page.goto('/appointments/');
 await page.evaluate(() => {
  (window as Window & { __bookingToken?: string }).__bookingToken = 'test-token';
  window.gtag = () => { throw new Error('analytics blocked'); };
 });
 await fillBooking();
 await page.getByRole('button', { name: 'Request appointment' }).click();
 await expect(page.getByRole('heading', { name: 'Your appointment is confirmed.' })).toBeVisible();
 await expect(page.locator('.confirmation-intro')).toContainText('no need to submit again');
 const file = await page.locator('#booking-calendar-download').getAttribute('href');
 expect(decodeURIComponent(file!)).toContain('TRIGGER:-PT1H');
 expect(posts).toBe(4);
});

test('tel link click fires the Ads conversion and the GA4 phone_call_click event', async ({ page }) => {
 const pageErrors: string[] = [];
 page.on('pageerror', error => pageErrors.push(error.message));
 await page.route('https://www.googletagmanager.com/**', route => route.abort());
 await page.goto('/');
 await page.evaluate(() => {
  const recorded: unknown[][] = [];
  (window as Window & { __telEvents?: unknown[][] }).__telEvents = recorded;
  window.gtag = (command: string, eventName: string, params?: Record<string, unknown>) => {
   recorded.push([command, eventName, params ? {
    send_to: params.send_to,
    event_category: params.event_category,
    event_label: params.event_label,
    value: params.value,
    currency: params.currency,
   } : undefined]);
   if (params && typeof params.event_callback === 'function') (params.event_callback as () => void)();
  };
 });
 const call = page.locator('header a[href="tel:+13034211414"]');
 await expect(call).toHaveAttribute('href', 'tel:+13034211414');
 await call.click();
 await expect.poll(() => page.evaluate(() => (window as Window & { __telEvents?: unknown[][] }).__telEvents ?? [])).toEqual([
  ['event', 'conversion', { send_to: 'AW-18637055649/l9qkCNnpys8dEKHN67ZF', value: 1, currency: 'USD' }],
  ['event', 'phone_call_click', { send_to: 'G-8K6R2S9C0M', event_category: 'lead', event_label: 'tel_link' }],
 ]);
 expect(pageErrors).toEqual([]);
 await expect(page.locator('main h1')).toBeVisible();
 await page.goto('/contact/');
 await expect(page).toHaveURL(/\/contact\//);
 await expect(page.locator('main h1')).toBeVisible();
});
