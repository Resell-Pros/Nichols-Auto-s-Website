import { expect, test } from '@playwright/test';
import { getGoogleReviews, serveGoogleReviews } from '../worker/google-reviews.mjs';

test('Google feed keeps the actual overall rating and filters paginated results', async () => {
  const seen: URL[] = [];
  const fetcher: typeof fetch = async (input) => {
    const url = new URL(input instanceof Request ? input.url : input);
    seen.push(url);

    if (url.pathname === '/token') return Response.json({access_token:'test-access-token'});
    if (url.searchParams.has('pageToken')) {
      return Response.json({reviews:[
        {reviewId:'first', starRating:'FOUR', reviewer:{displayName:'Repeated reviewer'}},
        {reviewId:'third', starRating:'FIVE', reviewer:{displayName:'Name ignored', isAnonymous:true}},
      ]});
    }

    return Response.json({
      averageRating:4.3,
      totalReviewCount:103,
      nextPageToken:'next',
      reviews:[
        {reviewId:'first', starRating:'FOUR', reviewer:{displayName:'Test reviewer'}, comment:'Four-star feedback', createTime:'2026-10-12T00:00:00Z'},
        {reviewId:'second', starRating:'THREE', comment:'Three-star feedback'},
      ],
    });
  };
  const result = await getGoogleReviews({
    GOOGLE_BUSINESS_ACCOUNT_ID:'123',
    GOOGLE_BUSINESS_LOCATION_ID:'456',
    GOOGLE_OAUTH_CLIENT_ID:'test-client',
    GOOGLE_OAUTH_CLIENT_SECRET:'test-secret',
    GOOGLE_OAUTH_REFRESH_TOKEN:'test-refresh',
  }, fetcher);

  expect(result).toEqual({
    averageRating:4.3,
    totalReviewCount:103,
    reviews:[
      {rating:4, name:'Test reviewer', text:'Four-star feedback', date:'2026-10-12T00:00:00Z'},
      {rating:5, name:'', text:'', date:''},
    ],
  });
  expect(seen[1].pathname).toBe('/v4/accounts/123/locations/456/reviews');
  expect(seen[1].searchParams.get('orderBy')).toBe('updateTime desc');
  expect(seen[2].searchParams.get('pageToken')).toBe('next');
});

test('an unconfigured Google feed returns a generic, uncached error', async () => {
  const response = await serveGoogleReviews(new Request('https://example.test/api/google-reviews'), {}, {});
  expect(response.status).toBe(503);
  expect(response.headers.get('Cache-Control')).toBe('no-store');
  expect(await response.json()).toEqual({error:'Reviews are temporarily unavailable'});
});

test('featured reviews label the selection and display accurate ratings without a Google review link', async ({ page }) => {
  await page.route('**/api/google-reviews', route => route.fulfill({
    json:{
      averageRating:4.7,
      totalReviewCount:120,
      reviews:[
        {rating:4, name:'Test reviewer', text:'<strong>Shown as plain text</strong>', date:'2026-10-12T00:00:00Z'},
        {rating:2, name:'Hidden reviewer', text:'Two-star feedback'},
        ...Array.from({length:4}, (_, index) => ({
          rating:5, name:`Test reviewer ${index}`, text:'Five-star feedback', date:'2026-11-01T00:00:00Z',
        })),
      ],
    },
  }));
  await page.setViewportSize({width:390,height:850});
  await page.goto('/reviews/');
  const main = page.locator('main');
  await expect(main).toContainText('Featured 4- and 5-star Google reviews');
  await expect(main).toContainText('4.7 out of 5');
  await expect(main).toContainText('120 Google reviews');
  await expect(main).toContainText('Overall rating across all Google reviews.');
  await expect(main.getByRole('img', {name:'4 out of 5 stars'})).toBeVisible();
  await expect(main.getByRole('article')).toHaveCount(4);
  await expect(main.getByText('<strong>Shown as plain text</strong>', {exact:true})).toBeVisible();
  await expect(main.getByText('Hidden reviewer')).toHaveCount(0);
  await expect(main.locator('a[href*="google"]')).toHaveCount(0);
  await main.getByRole('button', {name:'Show more reviews'}).click();
  await expect(main.getByRole('article')).toHaveCount(5);
  await expect(main.getByRole('article').last()).toBeFocused();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});

test('an unavailable review feed shows neither a rating nor example reviews', async ({ page }) => {
  await page.route('**/api/google-reviews', route => route.fulfill({status:503}));
  await page.goto('/reviews/');
  const main = page.locator('main');
  await expect(main.getByRole('status')).toHaveText('Customer reviews are temporarily unavailable.');
  await expect(main.locator('[data-review-summary]')).toBeHidden();
  await expect(main.getByRole('article')).toHaveCount(0);
});
