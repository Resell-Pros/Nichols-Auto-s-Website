import { serveGoogleReviews } from './google-reviews.mjs';
import {
  generateDailyModelPhotos,
  isRepairFeedPage,
  serveModelPhoto,
  serveRecentRepairs,
  withRepairStories,
} from './repair-feed.mjs';

const APEX = 'https://nicholsautorepair.net';
const LEGACY_HOSTS = new Set([
  'www.nicholsautorepair.net',
  'nichols-auto-s-website.madradretrotoys.workers.dev',
]);

function redirectToApex(url) {
  return Response.redirect(`${APEX}${url.pathname}${url.search}`, 301);
}

function withSecurityHeaders(response) {
  const headers = new Headers(response.headers);
  headers.set('X-Content-Type-Options', 'nosniff');
  headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const host = url.hostname.toLowerCase();
    const forwarded = (request.headers.get('x-forwarded-proto') || url.protocol.replace(':', '')).toLowerCase();

    if (LEGACY_HOSTS.has(host)) return redirectToApex(url);
    if (host === 'nicholsautorepair.net' && forwarded === 'http') return redirectToApex(url);

    if (url.pathname === '/api/google-reviews') {
      return withSecurityHeaders(await serveGoogleReviews(request, env, ctx));
    }

    if (url.pathname === '/api/recent-repairs') {
      return withSecurityHeaders(await serveRecentRepairs(request, env, ctx));
    }

    if (url.pathname === '/images/models' || url.pathname.startsWith('/images/models/')) {
      return withSecurityHeaders(await serveModelPhoto(request, env));
    }

    const asset = await env.ASSETS.fetch(request);
    if (request.method === 'GET' && isRepairFeedPage(url.pathname)) {
      return withSecurityHeaders(await withRepairStories(request, asset, env, ctx));
    }

    return withSecurityHeaders(asset);
  },

  async scheduled(event, env, ctx) {
    // A function here is a test double. Deployed env vars are strings, so production uses the ShopKey query.
    const query = typeof env?.queryRecentModelPhotoRows === 'function' ? env.queryRecentModelPhotoRows : undefined;
    const work = generateDailyModelPhotos(env, query);
    if (typeof ctx?.waitUntil === 'function') ctx.waitUntil(work);
    const result = await work;
    console.log(JSON.stringify({
      source: 'vehicle-model-photos',
      cron: event?.cron ?? null,
      generated: result?.generated?.length ?? 0,
    }));
    return result;
  },
};
