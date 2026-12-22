import { test, expect } from '@playwright/test';

async function imageState(page: import('@playwright/test').Page, selector: string) {
  const image = page.locator(selector).first();
  await expect.poll(() => image.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true);
  return image.evaluate((img: HTMLImageElement) => ({
    currentSrc: img.currentSrc.replace(location.origin, ''),
    naturalWidth: img.naturalWidth,
    naturalHeight: img.naturalHeight,
    width: img.getAttribute('width'),
    height: img.getAttribute('height'),
    loading: img.getAttribute('loading'),
    fetchpriority: img.getAttribute('fetchpriority'),
    displayWidth: Math.round(img.getBoundingClientRect().width),
    displayHeight: Math.round(img.getBoundingClientRect().height),
  }));
}

test('home and specials serve smaller mobile images without changing share URLs or copy', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });

  await page.goto('/');
  await expect(page).toHaveTitle('Nichols Auto Repair | Auto Repair in Wheat Ridge, CO');
  await expect(page.locator('.review-badge')).toContainText('471');
  await expect(page.locator('.review-badge')).toContainText('Reviews');
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', 'https://nicholsautorepair.net/images/workshop-hero.webp');
  await expect(page.locator('script[src*="googletagmanager.com/gtag/js?id=GTM-W2DBPPP3"]')).toHaveCount(1);

  const homeHero = await imageState(page, '.hero-photo');
  expect(homeHero.width).toBe('1280');
  expect(homeHero.height).toBe('960');
  expect(homeHero.fetchpriority).toBe('high');
  expect(homeHero.loading).toBeNull();
  expect(homeHero.currentSrc).toMatch(/workshop-hero-(640|768|960|1024)\.webp$/);
  expect(homeHero.currentSrc).not.toContain('/images/workshop-hero.webp');
  expect(homeHero.displayWidth).toBeGreaterThan(300);
  expect(homeHero.displayHeight).toBe(365);

  const homeLogo = await imageState(page, '.header-logo img');
  expect(homeLogo.width).toBe('600');
  expect(homeLogo.height).toBe('306');
  expect(homeLogo.naturalWidth).toBeLessThanOrEqual(372);
  expect(homeLogo.displayWidth).toBe(186);

  await page.goto('/shop/specials/');
  await expect(page.locator('main')).toContainText('10%off');
  await expect(page.locator('main')).toContainText('Health123');
  await expect(page.locator('main')).toContainText('Fluids123');
  await expect(page.locator('main')).toContainText('Brakes123');
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', 'https://nicholsautorepair.net/images/shop/specials-brakes.webp');

  const specialsHero = await imageState(page, '.specials-photo img');
  expect(specialsHero.width).toBe('1400');
  expect(specialsHero.height).toBe('860');
  expect(specialsHero.fetchpriority).toBe('high');
  expect(specialsHero.currentSrc).toMatch(/specials-brakes-(480|640|768|960)\.webp$/);
  expect(specialsHero.currentSrc).not.toContain('/images/shop/specials-brakes.webp');
  expect(specialsHero.displayWidth).toBe(390);
  expect(specialsHero.displayHeight).toBe(280);
});

test('desktop home and specials keep sharp hero images', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });

  await page.goto('/');
  const homeHero = await imageState(page, '.hero-photo');
  expect(homeHero.currentSrc).toMatch(/workshop-hero-(768|960|1024)\.webp$|workshop-hero\.webp$/);
  expect(homeHero.displayWidth).toBe(569);
  expect(homeHero.displayHeight).toBe(545);

  await page.goto('/shop/specials/');
  const specialsHero = await imageState(page, '.specials-photo img');
  expect(specialsHero.currentSrc).toMatch(/specials-brakes-1100\.webp$|specials-brakes\.webp$/);
  expect(specialsHero.displayWidth).toBe(550);
});
