import { serveGoogleReviews } from './google-reviews.mjs';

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

    return withSecurityHeaders(await env.ASSETS.fetch(request));
  },
};
