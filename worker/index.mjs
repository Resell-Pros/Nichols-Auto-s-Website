import { serveGoogleReviews } from './google-reviews.mjs';

export default {
  fetch(request, env, ctx) {
    if (new URL(request.url).pathname === '/api/google-reviews') {
      return serveGoogleReviews(request, env, ctx);
    }
    return env.ASSETS.fetch(request);
  },
};
