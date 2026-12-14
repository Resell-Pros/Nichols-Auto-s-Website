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

test('review preview presents the two mockup quotes without Google review UI', async ({ page }) => {
  const feedRequests: string[] = [];
  page.on('request', request => {
    if (request.url().endsWith('/api/google-reviews')) feedRequests.push(request.url());
  });
  await page.setViewportSize({width:390,height:850});
  await page.goto('/reviews/');
  const main = page.locator('main');
  await expect(main.locator('blockquote')).toHaveText([
    '“Friendly service, clear communication, and a team that takes the time to explain the work.”',
    '“They made the repair process simple and kept me informed from start to finish.”',
  ]);
  const stars = main.locator('.review-ornament svg');
  await expect(stars).toHaveCount(5);
  for (const star of await stars.all()) await expect(star).toHaveCSS('fill', 'rgb(244, 201, 81)');
  await expect(main).not.toContainText(/sample|google reviews|featured 4-/i);
  await expect(main.locator('a[href*="google"]')).toHaveCount(0);
  expect(feedRequests).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});
