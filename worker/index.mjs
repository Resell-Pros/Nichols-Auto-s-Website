import { serveGoogleReviews } from './google-reviews.mjs';

const APEX = 'https://nicholsautorepair.net';
const LEGACY_HOSTS = new Set([
  'www.nicholsautorepair.net',
  'nichols-auto-s-website.madradretrotoys.workers.dev',
]);

function redirectToApex(url) {
  return Response.redirect(`${APEX}${url.pathname}${url.search}`, 301);
}

export default {
  fetch(request, env, ctx) {
    const url = new URL(request.url);
    const host = url.hostname.toLowerCase();
    const forwarded = (request.headers.get('x-forwarded-proto') || url.protocol.replace(':', '')).toLowerCase();

    if (LEGACY_HOSTS.has(host)) return redirectToApex(url);
    if (host === 'nicholsautorepair.net' && forwarded === 'http') return redirectToApex(url);

    if (url.pathname === '/api/google-reviews') {
      return serveGoogleReviews(request, env, ctx);
    }

    return env.ASSETS.fetch(request);
  },
};
