# Black Carapace SEO implementation audit

**Audit date:** 11 December 2026

**Canonical site:** https://blackcarapace.com/

**Scope:** The standalone marketing website and its 13 prerendered public routes. The mobile and operational apps are outside this site.

The repository contains `DESIGN.md`, `README.md`, and `SEO_LAUNCH_GUIDE.md`. `PRD.md`, `ARCHITECTURE.md`, `API.md`, and `agents_coding_rules.md` were not present in this repository. The audit used the current routes, prerender pipeline, public content and Cloudflare Workers Static Assets configuration.

## Confirmed live findings

| Check | Live result before deployment |
| --- | --- |
| Homepage, pricing and Personal Safety | HTTP 200 and correct self-referencing canonical. The HTML and `X-Robots-Tag` both reported `noindex, follow`. |
| Sitemap | `/sitemap.xml` returned HTTP 404. The robots file did not reference it. |
| Crawler policy | Google and conventional crawlers could fetch public pages. Existing rules opted out of GPTBot, ClaudeBot, Google-Extended and CCBot. |
| Verification and AI reference | The uploaded Google file and `/llms.txt` returned HTTP 200. |
| HTTPS and host variants | Both `www` variants gave a 301 to the HTTPS apex with the path and query retained. The HTTP apex served the test path directly as HTTP 200. No HSTS header was present on the audited live HTTPS pages. |

The live response is consistent with the previous build's non-indexable mode. The production build settings were not inspected. Before the next approved deployment, check for a lingering production `VITE_ALLOW_INDEXING=false` value and remove it or set it to `true`.

## Implemented and preserved

- Cloudflare Workers and Pages builds of `main` default to indexable. Preview branches remain non-indexable, and a normal local build omits the sitemap. The explicit production opt-out remains available. Real 404 responses remain outside the sitemap and carry `noindex`.
- The production sitemap is generated from the public route inventory. It has canonical `loc`, content-based `lastmod`, estimated editorial `changefreq` and relative `priority`. Google ignores the last two fields. The production robots file declares the exact sitemap and excludes reserved private, API and search paths plus search query patterns. The website currently has no public internal search surface.
- Public URLs are available to search and AI crawlers. A separate setting can opt out of GPTBot, ClaudeBot, Google-Extended and CCBot. Cloudflare bot policies can still affect requests independently. The two `llms` references reflect public content, pricing and product status. They are supplementary references.
- All public pages use the HTTPS apex and lowercase slugs. Existing alias and slash handling remains in place. The production build adds a one-day HSTS header scoped to the apex. The existing `www` redirects already work. The remaining HTTP apex redirect requires the zone-level rule in the [launch guide](SEO_LAUNCH_GUIDE.md).
- All 13 titles and descriptions are unique and in the requested editorial length ranges. The visible article title remains intact, with a shorter title for search. Open Graph and X cards preserve the existing 1200×630 art, locale, image dimensions and descriptive alt values. The Google and Bing meta fields render only when valid values are provided for an indexable homepage.
- Existing JSON-LD covers Organization, WebSite, FAQPage, BreadcrumbList, SoftwareApplication and BlogPosting. Organization uses configured verified profiles and can add a contact point when online enquiries are configured. Software app operating systems come from configured store listings. The schema does not assert available paid offers, ratings, or certifications. The article uses the visible author and publication date. There is no site-search action to mark up.
- The homepage and navigation retain descriptive links to the other routes and the publisher, contact, privacy and terms pages. Configured outbound links use `noopener noreferrer`. Public images have descriptive alternatives or decorative treatment, and reserve their dimensions before load.
- The client loads the decorative DotField module only for users with a fine pointer and motion enabled. Static dots remain visible on touch devices, in reduced motion, or without WebGL. Product hero images load eagerly and each product page prioritizes one preview. Article images use responsive WebP candidates, with priority for the article's lead image. Critical fonts continue to be self-hosted and preloaded, and the pages have no third-party analytics or script payload.

## Files changed

| Files | Purpose |
| --- | --- |
| `.env.example`, `README.md`, `SEO_LAUNCH_GUIDE.md` | Production and preview settings, redirect setup, verification and indexing handoff |
| `scripts/prerender.mjs` | Production indexing defaults, crawl directives, sitemap hints, scoped HSTS |
| `index.html`, `public/favicon.ico`, `public/apple-touch-icon.png` | Conventional root icon URLs derived from the existing approved mark |
| `public/llms.txt`, `public/llms-full.txt` | Canonical links and verified public product references |
| `src/lib/routes.tsx`, `src/lib/seo.ts` | Metadata and conditional contact and operating-system structured data |
| `src/content/articles.ts`, `src/content/published/introducing-black-carapace.mdx`, `src/pages/BlogPage.tsx` | Short article search title, responsive lead image and priority |
| `src/components/BrandMark.tsx`, `src/components/Footer.tsx`, `src/components/Header.tsx`, `src/components/HeroBackdrop.tsx`, `src/components/Marketing.tsx`, `src/components/MobileAppExpandSection.tsx`, `src/pages/ProductPage.tsx` | Decorative image semantics, outbound links, adaptive JS loading and hero image priority |
| `SEO_IMPLEMENTATION_AUDIT.md` | Audit evidence and remaining live checks |

No manual image assets are needed for these changes. Public app listings, verified company profile URLs and an approved live enquiry endpoint remain optional inputs. No publication, domain configuration, search submission or IndexNow notification was performed.

## Verification

- The production build passed TypeScript, Vite client and SSR builds, and prerendering for 13 public routes plus the custom 404. The local Wrangler preview passed the route, redirect, sitemap, robots, both AI reference files, verification file and apex HSTS checks. The Wrangler deployment dry run passed with 93 asset files and no bindings.
- Browser checks covered every public route and the 404 at 320, 390, 768 and 1440 pixels, with no horizontal overflow, and exercised 22 internal link targets. Automated axe checks, touch and keyboard navigation, mobile menu, reduced motion and scroll interactions passed. Enquiry and store availability states were checked locally. Live vendor delivery and store destinations were unconfigured.
- The production inventory passed canonical, unique title and description, initial HTML headings and landmarks, image alternatives and dimensions, JSON-LD parsing, and click-depth checks. Both webmaster meta tags rendered in a synthetic verification build. Preview, default local and explicit production opt-out builds kept their indexing block. The independent AI training opt-out preserved search crawler access.
- The main client bundle dropped from 348.91 to 336.23 kB, or 109.93 to 104.40 kB gzipped. The DotField chunk is deferred and skipped when the pointer or motion setting calls for static dots.

| Local mobile Lighthouse route | Performance | LCP | CLS | Total Blocking Time |
| --- | ---: | ---: | ---: | ---: |
| Homepage | 99 | 0.80 s | 0.000 | 117 ms |
| Personal Safety | 100 | 1.49 s | 0.000 | 80 ms |
| Professional Security | 100 | 1.54 s | 0.000 | 34 ms |
| Launch article | 97 | 1.63 s | 0.000 | 181 ms |

Each route scored 100 for accessibility, best practices and SEO in this run. These are lab results. Check field LCP, INP and CLS after deployment in PageSpeed Insights and Search Console.

## References

- [Cloudflare Workers build variables](https://developers.cloudflare.com/workers/ci-cd/builds/configuration/)
- [Cloudflare Static Assets headers](https://developers.cloudflare.com/workers/static-assets/headers/)
- [Google sitemap guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
- [Google canonical URL guidance](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)
- [OpenAI crawler controls](https://developers.openai.com/api/docs/bots)
- [IndexNow protocol](https://www.indexnow.org/documentation)
