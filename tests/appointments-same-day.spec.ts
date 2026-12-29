import { test, expect, type Page } from '@playwright/test';

const sameDayCallout = (page: Page) => page.locator('.same-day-callout');
const sameDayCall = (page: Page) => sameDayCallout(page).getByRole('link', { name: 'Call (303) 421-1414' });

async function expectAboveTheFold(page: Page, locator: ReturnType<Page['locator']>, viewportHeight: number) {
  await expect(locator).toBeVisible();
  const box = await locator.boundingBox();
  expect(box).not.toBeNull();
  expect(box!.y).toBeGreaterThanOrEqual(0);
  expect(box!.y + box!.height).toBeLessThanOrEqual(viewportHeight);
}

test('appointments page shows the same-day callout above the fold on mobile and desktop', async ({ page }) => {
  for (const viewport of [
    { width: 390, height: 844 },
    { width: 1440, height: 900 },
  ]) {
    await page.setViewportSize(viewport);
    await page.goto('/appointments/');
    const callout = sameDayCallout(page);
    await expect(callout.getByText('Same-Day Service Available')).toBeVisible();
    await expect(callout.getByText('Call now to get in today')).toBeVisible();
    await expect(sameDayCall(page)).toBeVisible();
    await expect(sameDayCall(page)).toHaveAttribute('href', 'tel:+13034211414');
    await expectAboveTheFold(page, callout.getByText('Same-Day Service Available'), viewport.height);
    await expectAboveTheFold(page, callout.getByText('Call now to get in today'), viewport.height);
    await expectAboveTheFold(page, sameDayCall(page), viewport.height);
    expect((await callout.boundingBox())!.y).toBeLessThan((await page.locator('#booking-form-panel').boundingBox())!.y);
  }
});

test('coupon and GBP attribution still prefill while the same-day call button keeps tel tracking', async ({ page }) => {
  const pageErrors: string[] = [];
  page.on('pageerror', error => pageErrors.push(error.message));
  await page.route('https://www.googletagmanager.com/**', route => route.abort());
  await page.goto('/appointments/?coupon=Brakes123&gclid=test123&utm_source=gbp');

  const landed = new URL(page.url());
  expect(landed.searchParams.get('coupon')).toBe('Brakes123');
  expect(landed.searchParams.get('gclid')).toBe('test123');
  expect(landed.searchParams.get('utm_source')).toBe('gbp');
  await expect(page.getByLabel('More information')).toHaveValue('Coupon code: Brakes123');
  await expect(page.locator('#booking-coupon-applied')).toContainText('Brakes123');
  await expect(sameDayCall(page)).toHaveAttribute('href', 'tel:+13034211414');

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
  await sameDayCall(page).click();
  await expect.poll(() => page.evaluate(() => (window as Window & { __telEvents?: unknown[][] }).__telEvents ?? [])).toEqual([
    ['event', 'conversion', { send_to: 'AW-18637055649/l9qkCNnpys8dEKHN67ZF', value: 1, currency: 'USD' }],
    ['event', 'phone_call_click', { send_to: 'G-8K6R2S9C0M', event_category: 'lead', event_label: 'tel_link' }],
  ]);
  expect(pageErrors).toEqual([]);
  await expect(page.getByLabel('More information')).toHaveValue('Coupon code: Brakes123');
});

test('appointments same-day callout fits mobile, tablet, and desktop without horizontal overflow', async ({ page }) => {
  for (const width of [1440, 768, 390]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/appointments/?coupon=Brakes123&gclid=test123&utm_source=gbp');
    await expect(sameDayCallout(page)).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth), `/appointments/ at ${width}px`).toBeLessThanOrEqual(width);
  }
});
