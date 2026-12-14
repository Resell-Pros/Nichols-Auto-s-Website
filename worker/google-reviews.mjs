const TOKEN_URL = 'https://oauth2.googleapis.com/token';
const REVIEWS_HOST = 'https://mybusiness.googleapis.com';
const FEATURED_LIMIT = 12;
const ratings = { FOUR: 4, FIVE: 5 };

function json(value, status, cacheControl) {
  return new Response(JSON.stringify(value), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': cacheControl,
      'X-Content-Type-Options': 'nosniff',
    },
  });
}

async function readJson(request, options, fetcher, signal) {
  const response = await fetcher(request, { ...options, signal });
  if (!response.ok) throw new Error('Google review request failed');
  return response.json();
}

export async function getGoogleReviews(env, fetcher = fetch) {
  const {
    GOOGLE_BUSINESS_ACCOUNT_ID: account,
    GOOGLE_BUSINESS_LOCATION_ID: location,
    GOOGLE_OAUTH_CLIENT_ID: clientId,
    GOOGLE_OAUTH_CLIENT_SECRET: clientSecret,
    GOOGLE_OAUTH_REFRESH_TOKEN: refreshToken,
  } = env;
  if (!/^\d+$/.test(account) || !/^\d+$/.test(location) || !clientId || !clientSecret || !refreshToken) {
    throw new Error('Google review connection is incomplete');
  }

  const signal = AbortSignal.timeout(7000);
  const token = await readJson(TOKEN_URL, {
    method: 'POST',
    body: new URLSearchParams({
      client_id: clientId,
      client_secret: clientSecret,
      refresh_token: refreshToken,
      grant_type: 'refresh_token',
    }),
  }, fetcher, signal);
  if (typeof token.access_token !== 'string' || !token.access_token) throw new Error('Google authorization failed');

  const url = new URL(`/v4/accounts/${account}/locations/${location}/reviews`, REVIEWS_HOST);
  url.searchParams.set('pageSize', '50');
  url.searchParams.set('orderBy', 'updateTime desc');
  const headers = { Authorization: `Bearer ${token.access_token}` };
  const reviews = [];
  const seen = new Set();
  let averageRating = null;
  let totalReviewCount = null;

  for (let page = 0; page < 5 && reviews.length < FEATURED_LIMIT; page++) {
    const result = await readJson(url, { headers }, fetcher, signal);
    if (page === 0) {
      if (Number.isFinite(result.averageRating) && result.averageRating >= 1 && result.averageRating <= 5) {
        averageRating = result.averageRating;
      }
      if (Number.isInteger(result.totalReviewCount) && result.totalReviewCount >= 0) {
        totalReviewCount = result.totalReviewCount;
      }
    }

    for (const review of result.reviews ?? []) {
      const rating = ratings[review.starRating];
      if (!Number.isInteger(rating) || seen.has(review.reviewId)) continue;
      if (review.reviewId) seen.add(review.reviewId);
      reviews.push({
        rating,
        name: review.reviewer?.isAnonymous ? '' : review.reviewer?.displayName || '',
        text: typeof review.comment === 'string' ? review.comment.trim() : '',
        date: review.createTime ?? '',
      });
      if (reviews.length === FEATURED_LIMIT) break;
    }

    if (typeof result.nextPageToken !== 'string' || !result.nextPageToken ||
      result.nextPageToken === url.searchParams.get('pageToken')) break;
    url.searchParams.set('pageToken', result.nextPageToken);
  }

  return { averageRating, totalReviewCount, reviews };
}

export async function serveGoogleReviews(request, env, ctx) {
  if (request.method !== 'GET') {
    return new Response(null, { status: 405, headers: { Allow: 'GET' } });
  }

  const cache = globalThis.caches?.default;
  const key = new URL(request.url);
  key.search = '';

  try {
    const cached = await cache?.match(key.href).catch(() => undefined);
    if (cached) return cached;

    const feed = await getGoogleReviews(env);
    const response = json(feed, 200, 'public, max-age=300');
    if (cache) ctx.waitUntil(cache.put(key.href, response.clone()).catch(() => {}));
    return response;
  } catch {
    return json({ error: 'Reviews are temporarily unavailable' }, 503, 'no-store');
  }
}
