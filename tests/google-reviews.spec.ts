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

test('reviews page points to Google without reprinting quotes or a star rating', async ({ page }) => {
  const feedRequests: string[] = [];
  page.on('request', request => {
    if (request.url().endsWith('/api/google-reviews')) feedRequests.push(request.url());
  });
  await page.setViewportSize({width:390,height:850});
  await page.goto('/reviews/');
  const main = page.locator('main');
  await expect(page.locator('main h1')).toHaveText('Customer reviews');
  await expect(main).toContainText('This page does not reprint those reviews or turn them into a rating.');
  await expect(main.getByRole('link', { name: 'Read the Google reviews' })).toHaveAttribute('href', /google\.com\/maps\/place/);
  await expect(main.locator('blockquote')).toHaveCount(0);
  await expect(main).not.toContainText(/sample|featured 4-|aggregateRating/i);
  expect(feedRequests).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});
