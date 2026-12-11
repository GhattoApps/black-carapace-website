# Black Carapace marketing website

The standalone public website for Black Carapace and Black Carapace Pro. Vite builds the React client and an SSR bundle, then prerenders every route and published MDX article. Cloudflare Workers Static Assets serves the resulting `dist/` files.

## Development and builds

Use Node.js 24 LTS.

```sh
npm ci --include=dev
npm run dev
npm run build
npx wrangler dev --config wrangler.jsonc --ip 127.0.0.1 --port 8787
```

Wrangler is the local reference for deployment routing, redirects and custom HTTP 404s. Cloudflare builds from `main` include the production sitemap and indexable HTML by default. Local and preview builds omit the sitemap and include `noindex` metadata and headers. To model the indexable production output locally, set `VITE_ALLOW_INDEXING=true` when building. A dry run never publishes the site.

```sh
VITE_SITE_URL=https://blackcarapace.com VITE_ALLOW_INDEXING=true npm run build
npx wrangler deploy --config wrangler.jsonc --dry-run
```

## Workers Builds settings

| Dashboard setting | Value |
| --- | --- |
| GitHub repository | `GhattoApps/black-carapace-website` |
| Production branch | `main` |
| Worker name | `black-carapace-website` |
| Root directory | Repository root (blank or `/`) |
| Build command | `npm ci --include=dev && npm run build` |
| Deploy command | `npx wrangler deploy --config wrangler.jsonc` |
| Build variables | `SKIP_DEPENDENCY_INSTALL=1`, `NODE_VERSION=24`, `VITE_SITE_URL=https://blackcarapace.com` |

Set the environment values in **Settings → Build → Build variables and secrets**. For local configuration, copy `.env.example` to the ignored `.env.local`. The build can also read `.env.production` and shell variables. Every `VITE_*` value must be treated as public.

| Variable | Usage |
| --- | --- |
| `VITE_SITE_URL` | Production origin. An indexable build only accepts `https://blackcarapace.com`. Without a value the canonical tags still use the same production origin. |
| `VITE_ALLOW_INDEXING` | Leave unset for automatic indexing on Cloudflare `main`. Remove any old production value of `false` unless you want to keep indexing disabled. Hosted preview branches stay non-indexable even if set to `true`. |
| `VITE_GOOGLE_SITE_VERIFICATION`, `VITE_BING_SITE_VERIFICATION` | Optional public ownership verification values emitted on the production homepage only. |
| `VITE_APP_SIGNIN_URL` | Optional verified HTTPS Web Command sign-in link. |
| `VITE_PERSONAL_APP_STORE_URL`, `VITE_PERSONAL_GOOGLE_PLAY_URL`, `VITE_PRO_APP_STORE_URL`, `VITE_PRO_GOOGLE_PLAY_URL` | Optional public listing URLs. Set only after confirming the listing’s publisher, app, and platform. Unset or invalid values show an unavailable badge. |
| `VITE_CONTACT_ENDPOINT` | Optional approved enquiry POST endpoint. Without an endpoint the form prepares a copyable summary and sends nothing. |
| `VITE_SOCIAL_LINKS_JSON` | Optional JSON array of verified profiles, each with `label` and HTTPS `href`. |
| `INDEXNOW_KEY` | Optional key for the public IndexNow verification file. Builds never submit notifications. |
| `SEO_ALLOW_AI_TRAINING` | Indexable builds allow public crawling by AI search and training bots. Set `false` to block the listed training and dataset crawlers without blocking the search bots. |

The existing Pages workflow can still publish `dist/`. Its optional `functions/api/enquiries.ts` is a Pages Function. Configure `CONTACT_FORWARD_WEBHOOK` as a private **runtime** secret on Pages and `VITE_CONTACT_ENDPOINT=/api/enquiries` as a public build variable only if that function is enabled. Workers Static Assets does not run the Pages function. For Workers, either use a separately approved endpoint or retain the browser-only fallback.

## Content and launch

Published posts live in `src/content/published/`. Keep drafts out of this directory. Marketing pages and the article inventory drive both routing and prerendering.

See [SEO launch guide](SEO_LAUNCH_GUIDE.md) for owner approvals, Search Console, Bing, IndexNow, crawlers, domain checks and future articles. Product screenshots are supplied pre-release concepts with sample UI data. Public app releases, rollout dates and app store links need separate confirmation.
