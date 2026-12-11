# Black Carapace SEO launch guide

The canonical marketing site is **https://blackcarapace.com/**. Use the website repository for every step below.

**Owner approval required** before pushing a production-triggering commit, changing Cloudflare settings or DNS, verifying a property on the owner’s behalf, enabling production indexing, sending IndexNow notifications, or publishing new company identity and product claims. Preview builds, local audits and review of public responses can be done before approval.

## Before enabling indexing

1. In Cloudflare, open **Workers & Pages → black-carapace-website → Settings → Build**. Confirm the existing repository, production branch and commands listed in the README.
2. Under **Build variables and secrets**, set the production build’s `VITE_SITE_URL` to `https://blackcarapace.com`. Hosted Cloudflare builds from `main` enable indexing by default. Remove any existing production override of `VITE_ALLOW_INDEXING=false` or change it to `true` before approving the next build. Preview branches stay non-indexable even if an indexing value is inherited.
3. After the approved deployment, open the HTTPS apex, `/robots.txt`, `/sitemap.xml`, `/llms.txt`, `/llms-full.txt`, and a deliberately missing URL. Confirm the homepage gives 200, the live public pages omit `noindex`, and the missing URL gives 404. A preview should return an `X-Robots-Tag: noindex` response header, and no indexable sitemap. Keep sensitive content out of public artifacts. Use authentication for any private environment.
4. Test from a terminal with `curl -sSI http://blackcarapace.com/`, `curl -sSI https://blackcarapace.com/`, `curl -sSI http://www.blackcarapace.com/` and `curl -sSI https://www.blackcarapace.com/`. Also try a path with a query string. The preferred result is a permanent redirect to the equivalent HTTPS apex URL for each alternate. At the audit, the HTTPS apex returned 200 and both `www` variants redirected to it; HTTP on the apex returned 200 directly. If HTTP at the apex still returns 200, use the Cloudflare zone's **Rules → Redirect Rules → Create rule → Single Redirect** with wildcard request URL `http://blackcarapace.com/*` and target `https://blackcarapace.com/${1}`. Enable **Preserve query string**. Test with 302, then use 301 once it works. Retain the existing working `www` redirects and leave DNS, SSL, DNSSEC and mail records in place. The production build serves an apex-only HSTS header with a one-day lifetime. Confirm it on HTTPS before considering a longer lifetime or any subdomain scope.

References: [Cloudflare Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/configuration/), [Cloudflare Single Redirect settings](https://developers.cloudflare.com/rules/url-forwarding/single-redirects/settings/), [Google canonical URLs](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls), [Google robots meta and noindex](https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag).

## 1. Verify the domain in Google Search Console

1. Sign in to [Google Search Console](https://search.google.com/search-console) with the business-owned Google account. Open the property selector and click **Add property**.
2. Select **Domain**, enter `blackcarapace.com` without a protocol or path, and click **Continue**. Copy the TXT value exactly as Google shows it.
3. **With owner approval**, open [Cloudflare](https://dash.cloudflare.com/), select **blackcarapace.com → DNS → Records → Add record**, choose **TXT**, and enter **@** for the zone apex. Paste the Google-issued value into **Content**, keep **TTL** at **Auto**, and click **Save**. Add a new record alongside any existing TXT records, including mail verification records.
4. Back in Search Console click **Verify**. If the record is still propagating, leave it in place and retry later. Keep the verification record after verification.
5. If using a **URL prefix** property instead, select its **HTML tag** method. Put only the supplied tag’s content value in the Cloudflare production build variable `VITE_GOOGLE_SITE_VERIFICATION`, deploy with approval, confirm the tag is in the live homepage HTML, then click **Verify**. If the URL-prefix property supplies the already installed HTML file method instead, verify directly at `/googlecd839e6f6a5bcd6e.html` and click **Verify** without removing the file afterward.

References: [Google site ownership verification](https://support.google.com/webmasters/answer/9008080), [Cloudflare DNS record instructions](https://developers.cloudflare.com/dns/manage-dns-records/how-to/create-dns-records/).

## 2. Submit the sitemap and request indexing

1. Choose the verified property. Click **Indexing → Sitemaps**.
2. Enter `https://blackcarapace.com/sitemap.xml` (or `sitemap.xml` if the UI supplies the prefix) and click **Submit**. Check the status later for **Success** and the expected known URLs.
3. Paste a canonical URL into **URL Inspection**. Start with the homepage, the two product pages and the launch article. Select **Test Live URL** and check that Google can fetch and index it.
4. For a new or materially changed priority page, click **Request Indexing**. Use the sitemap for the wider site. Repeated requests do not accelerate indexing.

References: [Google sitemap guide](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap), [URL Inspection](https://support.google.com/webmasters/answer/9012289/).

## 3. Verify Bing Webmaster Tools

1. Sign in to [Bing Webmaster Tools](https://www.bing.com/webmasters/) with an owner-approved business account and select **Add a site**.
2. Select **Import** to use an already verified Google Search Console property. Approve the connection with the owner and select only the Black Carapace site.
3. For manual verification, enter `https://blackcarapace.com/` and choose **HTML Meta Tag**. Put only the issued content value in the Cloudflare production build variable `VITE_BING_SITE_VERIFICATION`. After the owner-approved deployment, check the homepage source for the `msvalidate.01` tag and click **Verify** in Bing. Bing’s account flow also offers DNS verification where preferred.
4. Open **Sitemaps** and verify the imported sitemap or submit `https://blackcarapace.com/sitemap.xml`.

References: [Add and verify a site in Bing](https://www.bing.com/webmasters/help/add-and-verify-site-12184f8b), [Bing sitemap help](https://www.bing.com/webmasters/help/Sitemaps-3b5cf6ed).

## 4. Configure IndexNow

1. With owner approval generate a key locally, for example with `openssl rand -hex 16`. Add it as `INDEXNOW_KEY` to the production build variables. The corresponding text file is a **public ownership proof** served only by an indexable build. Use a designated IndexNow key, never an account token.
2. After deployment, open `https://blackcarapace.com/<issued-key>.txt` and check that the key file responds with the exact key. Confirm that the new or changed canonical URLs are live and in the sitemap.
3. In a local terminal where the issued key is available as `INDEXNOW_KEY`, run a read-only validation.

   ```sh
   node scripts/indexnow.mjs --check /blog/introducing-black-carapace
   ```

4. After owner approval, run the following for just the genuinely new or changed URLs. The script verifies the live key file, sitemap membership and indexable responses again before sending. No notifications are sent by the build or automatically on deployments.

   ```sh
   node scripts/indexnow.mjs --submit /blog/introducing-black-carapace
   ```

5. Check **IndexNow** in Bing Webmaster Tools for eligible submission activity. HTTP 200 or 202 acknowledges receipt or pending validation. Search engines still decide what to index.

Reference: [Official IndexNow protocol](https://www.indexnow.org/documentation).

## 5. Validate structured data

1. Open [Google Rich Results Test](https://search.google.com/test/rich-results). Select **URL** for publicly reachable pages or **Code** for locally rendered HTML. Test the homepage, both product pages and the article with the smartphone crawler.
2. Examine detected items and errors. Use [Schema Markup Validator](https://validator.schema.org/) → **New test** to check general Schema.org vocabulary as well as Google’s eligible types.
3. Check that article dates and author, breadcrumbs, app availability and visible FAQs match the page. With one brand author, organization attribution is intentional. No reviews, live offers or commercial availability are asserted. A valid item can be ineligible for a rich result.

References: [Google structured data policies](https://developers.google.com/search/docs/appearance/structured-data/sd-policies), [Schema.org](https://schema.org/).

## 6. Check performance and sharing previews

1. Open [PageSpeed Insights](https://pagespeed.web.dev/), enter each priority canonical URL, then click **Analyze → Mobile**. Read **Discover what your real users are experiencing** separately from lab diagnostics.
2. When field data is available, check the 75th percentile for **LCP ≤ 2.5 s**, **INP ≤ 200 ms** and **CLS ≤ 0.1**. If CrUX has insufficient data, track the page locally in Lighthouse and wait for field coverage. Lighthouse Total Blocking Time measures lab blocking and cannot establish field INP.
3. Open [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/) or [Meta Sharing Debugger](https://developers.facebook.com/tools/debug/), enter the canonical URL and refresh the preview if cached. Check title, description and 1200×630 image on the homepage, both product pages and the article. For X, inspect the `twitter:card`, image and image-alt tags in source, then verify in an owner-approved sharing preview.

References: [Web Vitals](https://web.dev/articles/vitals), [Open Graph protocol](https://ogp.me/).

## 7. Monitor search and crawler coverage

1. In Search Console, review **Pages** after launch. Look for unexpected `noindex`, soft 404s, redirect errors and canonical disagreements. Use **URL Inspection** for individual examples. In Bing, review **Site Explorer** and sitemap status.
2. Review **Core Web Vitals** by device. In **Performance → Search results**, compare queries and pages over time, including impressions, clicks and how visitors find each product. Check monthly and after significant releases.
3. Production robots rules allow public URLs to Googlebot, Bingbot, OAI-SearchBot, Claude-SearchBot, PerplexityBot and other crawlers under the wildcard group. GPTBot, Google-Extended, ClaudeBot and CCBot are also allowed by default. Set `SEO_ALLOW_AI_TRAINING=false` to opt out separately. Search crawlers retain public access when training crawlers are blocked. Google-Extended also affects some Google Gemini uses outside Google Search. Check Cloudflare bot policies separately because they can override crawler access in practice.
4. Keep `llms.txt` and `llms-full.txt` consistent with public product pages. It is supplementary public documentation. Google’s AI search features use normal search eligibility and guidance.

References: [Google AI search guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), [Google generative AI controls](https://developers.google.com/search/docs/fundamentals/gen-ai-controls), [OpenAI crawler controls](https://platform.openai.com/docs/bots), [Bing guidelines](https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a).

## 8. Publish future articles

1. Keep unpublished MDX files outside `src/content/published/`, for example in a separate private workspace. Move a reviewed article into that directory only when it is approved for the next public deploy.
2. Copy the metadata pattern in `src/content/published/introducing-black-carapace.mdx`. Use a lowercase, hyphenated filename. The filename becomes the permanent slug. Set the title, description, genuine author and author path, category, actual publication date, cover asset and accurate dimensions, cover alternative text, 1200×630 social image, and optional related slugs. The layout renders the article’s single H1. Begin article headings at H2.
3. Include `modified` only for meaningful article updates. Adjust the launch article publication date if the owner chooses a different first publication date. Update sitemap dates alongside substantial marketing page changes in `src/lib/routes.tsx`. Build timestamps are not used for dates.
4. Run `npm run build` and preview using Wrangler. In an indexable local test build, confirm the prerendered article, metadata, links and sitemap entry. Check a missing blog slug returns 404.
5. After an approved deployment, confirm the live canonical URL and sitemap. Use Google URL Inspection or IndexNow as appropriate for the material change.

## 9. Build genuine brand authority

1. Have the owner verify the legal or registered business name, any public address or service area, contact method and profile URLs. Use the same verified identity on the About page, in Organization markup and on official profiles.
2. Claim and maintain only eligible business profiles. Use consistent names, URLs and accurate descriptions. Only add verified social links to `VITE_SOCIAL_LINKS_JSON`. Never invent credentials, locations, testimonials or customer results.
3. Publish useful materials based on real experience, such as how to add trusted emergency contacts, plan a check-in or document a patrol. Obtain permission for any pilot stories or testimonials and omit private operational details.
4. Have the owner review the website Privacy Policy and Terms, including controller identity, retention and enquiry handling, before collecting public submissions. Prepare separate legal notices for the mobile apps before public release.

References: [Google Business Profile eligibility](https://support.google.com/business/answer/3038177), [Google helpful content guidance](https://developers.google.com/search/docs/fundamentals/creating-helpful-content), [Nigeria Data Protection Commission](https://ndpc.gov.ng/).
