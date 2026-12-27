import { expect, test, type Page } from '@playwright/test';

const mobile = { width: 390, height: 844 };
const desktop = { width: 1440, height: 900 };

async function expectClosedMobileMenu(page: Page) {
  const menu = page.locator('button.menu-toggle');
  const nav = page.getByRole('navigation', { name: 'Main navigation' });
  await expect(menu).toBeVisible();
  await expect(menu).toHaveAttribute('aria-expanded', 'false');
  await expect(page.locator('.nav-links')).toBeHidden();
  await expect(nav.getByRole('link', { name: 'Classic Cars', exact: true })).toBeHidden();
  await expect(nav.getByRole('link', { name: 'Repair Stories', exact: true })).toBeHidden();
  await expect(nav.locator('.shop-menu > summary')).toBeHidden();
  await expect(nav.locator('.services-menu > summary')).toBeHidden();
  await expect(nav.locator('.vehicle-menu > summary')).toBeHidden();
}

async function expectOpenMobileMenu(page: Page) {
  const menu = page.locator('button.menu-toggle');
  const nav = page.getByRole('navigation', { name: 'Main navigation' });
  await expect(menu).toHaveAttribute('aria-expanded', 'true');

  const items = [
    nav.locator('.shop-menu > summary'),
    nav.locator('.services-menu > summary'),
    nav.locator('.vehicle-menu > summary'),
    nav.getByRole('link', { name: 'Classic Cars', exact: true }),
    nav.getByRole('link', { name: 'Repair Stories', exact: true }),
  ];

  for (const item of items) {
    await expect(item).toBeVisible();
    await expect(item).toBeInViewport();
    await expect(item).toBeEnabled();
  }

  await expect(nav.locator('.shop-menu > summary')).toHaveText('Our Shop');
  await expect(nav.locator('.services-menu > summary')).toHaveText('Services');
  await expect(nav.locator('.vehicle-menu > summary')).toHaveText('Vehicles We Service');

  const contact = nav.getByRole('link', { name: 'Contact Us' });
  const finance = nav.getByRole('link', { name: 'Financing Options' });
  const book = nav.getByRole('link', { name: 'Book Appointment' });
  await expect(contact).toBeVisible();
  await expect(finance).toBeVisible();
  await expect(book).toBeVisible();

  const menuBox = await page.locator('.nav-links').boundingBox();
  const contactBox = await contact.boundingBox();
  const financeBox = await finance.boundingBox();
  const bookBox = await book.boundingBox();
  expect(menuBox).toBeTruthy();
  expect(contactBox).toBeTruthy();
  expect(financeBox).toBeTruthy();
  expect(bookBox).toBeTruthy();
  expect(menuBox!.y + menuBox!.height).toBeLessThanOrEqual(contactBox!.y + 1);
  expect(contactBox!.x + contactBox!.width).toBeLessThanOrEqual(financeBox!.x + 1);
  expect(Math.max(contactBox!.y + contactBox!.height, financeBox!.y + financeBox!.height)).toBeLessThanOrEqual(bookBox!.y + 1);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(mobile.width);
}

async function exerciseMobileMenu(page: Page, path: string) {
  await page.setViewportSize(mobile);
  await page.goto(path);
  await expectClosedMobileMenu(page);

  await page.locator('button.menu-toggle').click();
  await expectOpenMobileMenu(page);

  const nav = page.getByRole('navigation', { name: 'Main navigation' });
  await nav.locator('.shop-menu > summary').click();
  await expect(nav.getByRole('link', { name: 'About us' })).toBeVisible();
  await expect(nav.getByRole('link', { name: 'About us' })).toBeInViewport();
  await nav.getByText('Service areas', { exact: true }).click();
  await expect(nav.getByRole('link', { name: 'Arvada, CO' })).toBeVisible();

  await nav.locator('.services-menu > summary').click();
  await expect(nav.getByRole('link', { name: 'View all services' })).toBeVisible();
  await nav.locator('.services-menu').getByText('Brakes', { exact: true }).click();
  await expect(nav.getByRole('link', { name: 'Brake repair' })).toBeVisible();

  await nav.locator('.vehicle-menu > summary').click();
  await expect(nav.getByRole('link', { name: 'View all vehicles' })).toBeVisible();
  await expect(nav.getByRole('link', { name: 'Toyota', exact: true })).toBeVisible();

  await page.locator('button.menu-toggle').click();
  await expectClosedMobileMenu(page);
}

test('mobile hamburger menu opens and closes on the home page', async ({ page }) => {
  await exerciseMobileMenu(page, '/');
});

test('mobile hamburger menu opens and closes on the contact page', async ({ page }) => {
  await exerciseMobileMenu(page, '/contact/');
});

test('desktop header navigation stays visible without the hamburger button', async ({ page }) => {
  await page.setViewportSize(desktop);
  await page.goto('/');
  await expect(page.locator('button.menu-toggle')).toBeHidden();
  const nav = page.getByRole('navigation', { name: 'Main navigation' });
  await expect(nav.locator('.shop-menu > summary')).toBeVisible();
  await expect(nav.locator('.services-menu > summary')).toBeVisible();
  await expect(nav.locator('.vehicle-menu > summary')).toBeVisible();
  await expect(nav.getByRole('link', { name: 'Classic Cars' })).toBeVisible();
  await expect(nav.getByRole('link', { name: 'Repair Stories' })).toBeVisible();
  await expect(nav.getByRole('link', { name: 'Contact Us' })).toBeVisible();
  await expect(nav.getByRole('link', { name: 'Financing Options' })).toBeVisible();
  await expect(nav.getByRole('link', { name: 'Book Appointment' })).toBeVisible();
  await nav.locator('.services-menu > summary').click();
  await expect(nav.getByRole('link', { name: 'View all services' })).toBeVisible();
});
