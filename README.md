# Black Carapace — Public Marketing Website

Separate, statically prerendered marketing website for **Black Carapace** (`blackcarapace.com`), intentionally isolated from the core software repository and authenticated Web Command application (`app.blackcarapace.com`).

## Local Development

Use Node.js 24 LTS for builds and local Wrangler commands.

```sh
npm ci
npm run dev
```

Open `http://127.0.0.1:5173`.

## Production Build & Local Preview

`npm run build` runs strict TypeScript typechecking, builds the Vite client bundle, builds the SSR bundle, prerenders static HTML across all 7 routes (`/`, `/platform`, `/solutions`, `/how-it-works`, `/about`, `/contact`, `/privacy`), and generates `robots.txt` (and `sitemap.xml` when `VITE_SITE_URL` is set).

```sh
npm run build
npm run preview
```

Preview serves at `http://127.0.0.1:4173`.

## Environment Configuration

For local builds, copy `.env.example` to `.env.local`. Production builds also read `.env.production` and exported shell variables, with shell variables taking precedence. Set production values in Cloudflare under **Settings → Build → Build variables and secrets**. All `VITE_*` values are public and may be embedded in browser assets. Keep tokens, passwords and private webhook URLs in server-side secrets.

| Variable | Default | Purpose |
| :--- | :--- | :--- |
| `VITE_SITE_URL` | *(empty)* | Canonical public origin (e.g. `https://blackcarapace.com`). When set, builds canonical tags and `dist/sitemap.xml`. |
| `VITE_APP_SIGNIN_URL` | *(empty)* | Destination for the discreet header `Sign in` link (e.g. `https://app.blackcarapace.com`). Hidden when empty. |
| `VITE_CONTACT_ENDPOINT` | *(empty)* | Verified enquiry POST endpoint. Leave empty on Workers Static Assets to use the validated copy fallback, or set a separate HTTPS endpoint that allows the site origin. Use `/api/enquiries` only with the Pages Function. |
| `VITE_ALLOW_INDEXING` | `false` | Pre-release guardrail. Keeps `noindex, nofollow` and `Disallow: /` until set explicitly to `true`. |
| `VITE_SOCIAL_LINKS_JSON` | *(empty)* | Optional JSON array of verified social links (`[{"label":"…","href":"https://…"}]`). |

## Cloudflare Workers GitHub Deployment

Connect the standalone `GhattoApps/black-carapace-website` repository in Workers Builds. Use these production settings:

| Dashboard setting | Value |
| :--- | :--- |
| Worker name | `black-carapace-website` (must match `wrangler.jsonc`) |
| Production branch | `main` |
| Root directory | Repository root (`/`, or leave the field blank) |
| Build command | `npm ci --include=dev && npm run build` |
| Deploy command | `npx wrangler deploy --config wrangler.jsonc` |
| Build variable | `SKIP_DEPENDENCY_INSTALL=1` |
| Build variable | `NODE_VERSION=24` |
| Build variable | `VITE_SITE_URL=https://blackcarapace.com` |
| Build variable | `VITE_ALLOW_INDEXING=false` until search indexing is approved |
| Optional build variables | Leave `VITE_APP_SIGNIN_URL`, `VITE_CONTACT_ENDPOINT` and `VITE_SOCIAL_LINKS_JSON` unset until the corresponding values are verified |

Wrangler uploads the built `dist/` directory. The explicit config skips framework detection, serves clean URLs without trailing slashes and returns HTTP 404 for missing paths. The SSR bundle is temporary build output. For a local Workers preview and a deployment dry run:

```sh
npm ci --include=dev
VITE_SITE_URL=https://blackcarapace.com npm run build
npx wrangler dev --config wrangler.jsonc --ip 127.0.0.1 --port 8787
# In a separate terminal
npx wrangler deploy --config wrangler.jsonc --dry-run
```

### Existing Cloudflare Pages workflow

The same build still produces `dist/` for the existing Pages project or another static host. On Pages, retain the existing Pages build settings and use `dist` as the build output directory. The optional `functions/api/enquiries.ts` handler is a Pages Function. To enable it on Pages, set the private runtime secret `CONTACT_FORWARD_WEBHOOK` and the public build variable `VITE_CONTACT_ENDPOINT=/api/enquiries`.

## Outstanding External Requirements

1. **Confirmed Public Domain & DNS:** Ownership verification and DNS cutover for `blackcarapace.com`.
2. **Production Enquiry Service:** Provision a verified webhook/email forwarding target (`CONTACT_FORWARD_WEBHOOK`) or dedicated contact destination and set `VITE_CONTACT_ENDPOINT`.
3. **Web Command Sign-In URL:** Set `VITE_APP_SIGNIN_URL` once `https://app.blackcarapace.com` is live.
4. **Commissioned Photography:** Replace conceptual pre-release imagery in `public/images/` with real commissioned site/brand photography when available.
5. **Legal Review:** Publish formal Privacy Policy and Terms of Service content before commercial launch.
6. **Search Indexing Switch:** Set `VITE_ALLOW_INDEXING=true` when ready for public search engines.
