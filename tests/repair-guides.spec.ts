import { test, expect } from '@playwright/test';
import { guideLinks, models, modelPath, makePath, codePath, hub } from '../src/data/repair-guides';

test('guide search, canonical paths and booking links', async ({ page }) => {
  await page.goto(hub);
  const input = page.getByRole('searchbox');
  const cards = page.locator('.rg-cards a:visible');
  await input.fill('p0420');
  await expect(cards).toHaveCount(1);
  await expect(cards).toHaveAttribute('href', codePath('P0420'));
  for (const query of ['2014 f150', 'Ford F-150']) {
    await input.fill(query);
    await expect(cards).toHaveCount(1);
    await expect(cards).toHaveAttribute('href', '/vehicles/domestic/ford/f-150/');
  }
  await input.fill('p0456');
  await expect(cards).toHaveCount(1);
  await expect(cards).toHaveAttribute('href', codePath('P0456'));
  await input.fill('missing');
  await expect(cards).toHaveCount(0);
  await input.fill('');
  await expect(cards).toHaveCount(guideLinks.length);
  for (const { href } of guideLinks) {
    await page.goto(href);
    await expect(page.locator('main h1')).toHaveCount(1);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://nicholsautorepair.net' + href);
    await expect(page.locator('.rg-call a.button')).toHaveAttribute('href', '/appointments/');
    await expect(page.locator('.rg-call a[href^="tel:"]')).toHaveAttribute('href', 'tel:+13034211414');
    await expect(page.locator('.rg-sources a').first()).toHaveAttribute('href', /^https:/);
  }
});

test('make and code links lead to the matching guide', async ({ request }) => {
  for (const g of models) {
    expect(await (await request.get(makePath(g))).text()).toContain(modelPath(g));
    if (g.code) {
      expect(await (await request.get(modelPath(g))).text()).toContain(codePath(g.code));
      expect(await (await request.get(codePath(g.code))).text()).toContain(modelPath(g));
    }
  }
});

test('model feed excludes other models and makes, even with matching model names', async ({ page }) => {
  const story = { make: 'Subaru', model: 'Forester', year: 2018, image: '/images/vehicles/subaru.webp', repairs: ['Brake service'] };
  await page.route('**/api/recent-repairs', route => route.fulfill({ json: { stories: [
    { ...story, model: 'Outback' }, { ...story, make: 'Other' }, { ...story, make: 'SUBARU' }
  ] } }));
  await page.goto('/vehicles/asian/subaru/forester/');
  await expect(page.locator('.rg-feed .repair-card')).toHaveCount(1);
  await expect(page.locator('.rg-feed')).toContainText('Brake service');
});

test('mobile guide links stay in flow below the site header', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 840 });
  await page.goto('/vehicles/domestic/ford/escape/');
  await expect(page.locator('.repair-guide nav[aria-label="Breadcrumb"]')).toHaveCSS('position','static');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test('specific warnings take priority over general check engine guidance', async ({ page }) => {
  for (const [code, message] of [['P0521', 'towed'], ['P0456', 'leaking fuel'], ['P0016', 'rattle']] as const) {
    await page.goto(codePath(code));
    await expect(page.locator('.rg-warning')).toContainText(message);
    await expect(page.locator('article')).toContainText('more than 20 years');
  }
});
