const origin = "https://blackcarapace.com";
const [mode, ...paths] = process.argv.slice(2);
if (!["--check", "--submit"].includes(mode) || paths.length === 0) {
  throw new Error("Use node scripts/indexnow.mjs --check /changed-path [more paths], or --submit after owner approval.");
}
const key = process.env.INDEXNOW_KEY?.trim() ?? "";
if (!/^[A-Za-z0-9-]{8,128}$/.test(key)) throw new Error("Set INDEXNOW_KEY to the key published by the production build.");
const keyLocation = `${origin}/${key}.txt`;
const urls = [...new Set(paths.map((path) => {
  const parsed = new URL(path, origin);
  if (parsed.origin !== origin || parsed.search || parsed.hash) throw new Error("Use only canonical Black Carapace URLs.");
  return parsed.href;
}))];
if (urls.length > 10_000) throw new Error("IndexNow accepts up to 10,000 URLs per request.");

const doFetch = (url, options) => fetch(url, { redirect: "error", signal: AbortSignal.timeout(15_000), ...options });
const [keyResponse, sitemapResponse] = await Promise.all([doFetch(keyLocation), doFetch(`${origin}/sitemap.xml`)]);
if (!keyResponse.ok || (await keyResponse.text()).trim() !== key) throw new Error("The configured key file is not yet live on the canonical host.");
if (!sitemapResponse.ok) throw new Error("The production sitemap is not available.");
const sitemap = new Set(Array.from((await sitemapResponse.text()).matchAll(/<loc>([^<]+)<\/loc>/g), ([, path]) => path));
for (const url of urls) {
  if (!sitemap.has(url)) throw new Error(`Not present in the production sitemap: ${url}`);
  const response = await doFetch(url);
  if (!response.ok || /noindex/i.test(response.headers.get("x-robots-tag") ?? "") ||
    /<meta\b[^>]*\bname=["'](?:robots|bingbot)["'][^>]*\bcontent=["'][^"']*noindex/i.test(await response.text())) {
    throw new Error(`URL is not publicly indexable: ${url}`);
  }
}
if (mode === "--check") {
  console.log(`Verified ${urls.length} changed public URL(s) and the live key file. No notification sent.`);
} else {
  const response = await doFetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: new URL(origin).hostname, key, keyLocation, urlList: urls }),
  });
  if (!response.ok) throw new Error(`IndexNow returned HTTP ${response.status}.`);
  console.log(`IndexNow accepted the notification (HTTP ${response.status}) for ${urls.length} changed URL(s).`);
}
