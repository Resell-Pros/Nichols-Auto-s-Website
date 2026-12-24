# Nichols Auto Repair

First design preview of a new independent website for Nichols Auto Repair in Wheat Ridge, Colorado. Inspired by the shop’s original Wix site, with locally stored Wix imagery supplied under the owner’s statement that they own or have rights to use those images. No AutoVitals photos, widgets, video assets, or code are reused.

## Develop

Use the existing checkout at `/workspace/Nichols-Auto-s-Website`. Cloud tasks are already isolated; do not create a worktree unless explicitly requested.

Requires Node.js 22.12+ (tested with 24.22.1) and npm. No database or credentials are needed for the preview.

```sh
cd /workspace/Nichols-Auto-s-Website
npm ci
npm run dev -- --port 4321
```

The environment runs a local development server. There is no public deployment and no domain change. Images, styles, and fonts are local; website visitors do not need access to Wix.

## Verify

```sh
npm run check
npm run build
PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/chromium npm test
```

Tests use the production build and start/stop their own preview server on port 4322. On another machine, install Playwright Chromium with `npx playwright install chromium` and omit the executable override. The development server can run separately on port 4321.

## Content and behavior

- Shared shop details and services: `src/data/site.ts`.
- Shared page structure: `src/layouts/Base.astro`.
- Visual design and mobile layouts: `src/styles/global.css`.
- Seventeen content pages plus a custom 404, robots.txt, and XML sitemap.
- Six service detail pages and three general educational guides. Guides are clearly distinguished from actual customer repair stories. No fabricated reviews, repair histories, credentials, or ratings.
- Contact Us posts to `PUBLIC_BOOKING_API` with `?view=contact`. Deploy the corresponding Resell Pros handler first. It uses the existing allowed origins and Turnstile configuration with a separate `nichols_contact` action. The handler emails the shop and then acknowledges the customer. It creates no appointment. Confirmed online bookings include a calendar file and Google Calendar link by email.
- The daily “Cars We Worked On” feed reads the public ShopKey view when `SHOPKEY_DATABASE_URL` is set on the website Worker. Local preview does not need that database. The pages stay up with an empty list when the secret is missing.
- Preview builds default to `noindex, nofollow` and disallow crawling. This is indexing guidance, not access control; use hosting authentication for a private public preview.

## Before launch

The owner confirmed **303-421-1414** for this site. Confirm the contact email, weekday hours, Saturday hours, Sunday closure, current staff photo, services/restoration scope, and all copy. Saturday times differ across the old sites, so this draft asks visitors to call. Confirm current financing and warranty terms before adding claims or application links. Review imagery and design with the owner.

Select hosting and a real inquiry/appointment workflow. Audit every existing URL and traffic data, implement and test redirects, review the privacy notice, confirm the Google Business Profile link, and test accessibility and the final mobile experience. The old domain’s email/DNS records must be preserved during cutover. Nothing should be pointed to the new site until the owner approves launch.

After approval, build with `SITE_LIVE=true npm run build` to enable indexing. Confirm canonical URLs, sitemap, robots.txt and privacy copy on the chosen host. Deployment and DNS cutover are not performed by these commands.

See `docs/DATA-PLAN.md` for the proposed future repair-story pipeline and `docs/ASSETS.md` for image provenance.

## Cloud environment persistence

The attempted save of `install_script` and `start_skill` could not be confirmed by the environment configuration service. The equivalent setup is retained in `scripts/setup.sh`; run it from this checkout. To restart the website, run `npm run dev -- --port 4321`. Files and dependencies may be captured by an environment snapshot, but running processes must be restarted. The setup script does not push code, publish the website, or change domain settings.

## Cloudflare Pages preview

The website branch is `preview/website`. Configure Cloudflare Pages with build command `npm run build` and output directory `dist`, using the repository root. Enable preview deployments for this branch. Keep `SITE_LIVE` unset or `false` for previews. Do not attach or change the live domain until launch is approved. No Cloudflare account configuration is managed by this repository.

## Cars we worked on

`/api/recent-repairs` reads `shopkey_app.v_public_repair_stories` from the dedicated shopkey Neon database with `@neondatabase/serverless` over HTTP. The Worker selects the posted date, year, make, model, and repair summary, scrubs free-text notes, and caches the JSON for a day. A stale copy is kept for a week so a database outage can still serve the last good list. The homepage and `/repair-stories/` render that list in the HTML response. Each card uses an exact make-and-model photo from the shared `shopkey-vehicle-stock` R2 bucket when `models/manifest.json` lists that model. A generic model name such as Pickup, or any model that does not have a photo yet, uses the neutral shop photo. Make-level files in `public/images/vehicles/` stay on the vehicle pages and are not used on these cards. This Worker only reads that bucket.

Set `SHOPKEY_DATABASE_URL` on the **website Worker** (`npx wrangler secret put SHOPKEY_DATABASE_URL`). Use the Neon **pooled** connection string. Do not put the URL in the repository. When the secret is absent, the endpoint returns `{ "updated": null, "stories": [] }` and the pages show their fallback.

## Google reviews

The reviews screen currently shows two mockup quotes in design previews only. The website Worker retains `/api/google-reviews` for the future live screen. When configured, it returns up to 12 recent 4- and 5-star entries and the overall Google rating and count for the full location, with a five-minute edge cache.

To connect the Wheat Ridge location, the shop must authorize an OAuth client from a Google Cloud project approved for Google Business Profile API access. Authorize the `https://www.googleapis.com/auth/business.manage` scope with offline access using a Google account that manages the location. Use the business account and location numeric IDs from the authorized Google Business Profile. Set these five variables on the **website Worker** through the Cloudflare dashboard, using secrets for the OAuth values:

- `GOOGLE_BUSINESS_ACCOUNT_ID`
- `GOOGLE_BUSINESS_LOCATION_ID`
- `GOOGLE_OAUTH_CLIENT_ID`
- `GOOGLE_OAUTH_CLIENT_SECRET`
- `GOOGLE_OAUTH_REFRESH_TOKEN`

Build with `npm run build` before deploying the Worker using `wrangler.jsonc`. Test the endpoint on a configured review environment before deployment to the customer site. Reconnect the reviews page to the endpoint when the live design is ready.
