# Black Carapace — Public Marketing Website

Separate, statically prerendered marketing website for **Black Carapace** (`blackcarapace.com`), intentionally isolated from the core software repository and authenticated Web Command application (`app.blackcarapace.com`).

## Local Development

Prerequisites: Node.js `>= 22`.

```sh
npm install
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

Copy `.env.example` to `.env` only when configuring verified production targets:

| Variable | Default | Purpose |
| :--- | :--- | :--- |
| `VITE_SITE_URL` | *(empty)* | Canonical public origin (e.g. `https://blackcarapace.com`). When set, builds canonical tags and `dist/sitemap.xml`. |
| `VITE_APP_SIGNIN_URL` | *(empty)* | Destination for the discreet header `Sign in` link (e.g. `https://app.blackcarapace.com`). Hidden when empty. |
| `VITE_CONTACT_ENDPOINT` | *(empty)* | Verified enquiry POST endpoint (e.g. `/api/enquiries`). When empty, the contact form never fakes submission and offers a validated enquiry summary copy fallback. |
| `VITE_ALLOW_INDEXING` | `false` | Pre-release guardrail. Keeps `noindex, nofollow` and `Disallow: /` until set explicitly to `true`. |
| `VITE_SOCIAL_LINKS_JSON` | *(empty)* | Optional JSON array of verified social links (`[{"label":"…","href":"https://…"}]`). |

## Proposed Deployment Architecture

- **Public Marketing (`blackcarapace.com`):** Deploy the static `dist/` directory to Cloudflare Pages (or equivalent static CDN). Keep completely separate from `app.blackcarapace.com` so the public site has zero access to `__Host-` session cookies, operational databases, or API secrets.
- **Optional Enquiry Function (`functions/api/enquiries.ts`):** Included as a Cloudflare Pages Function scaffold with input validation and honeypot filtering. Requires configuring `CONTACT_FORWARD_WEBHOOK` in Cloudflare Pages secrets and setting `VITE_CONTACT_ENDPOINT=/api/enquiries`.
- **Do not deploy publicly or modify DNS** without explicit authorization and completion of the items below.

## Outstanding External Requirements

1. **Confirmed Public Domain & DNS:** Ownership verification and DNS cutover for `blackcarapace.com`.
2. **Production Enquiry Service:** Provision a verified webhook/email forwarding target (`CONTACT_FORWARD_WEBHOOK`) or dedicated contact destination and set `VITE_CONTACT_ENDPOINT`.
3. **Web Command Sign-In URL:** Set `VITE_APP_SIGNIN_URL` once `https://app.blackcarapace.com` is live.
4. **Commissioned Photography:** Replace conceptual pre-release imagery in `public/images/` with real commissioned site/brand photography when available.
5. **Legal Review:** Publish formal Privacy Policy and Terms of Service content before commercial launch.
6. **Search Indexing Switch:** Set `VITE_ALLOW_INDEXING=true` and `VITE_SITE_URL=https://blackcarapace.com` only when ready for public search engines.
