import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { loadEnv } from "vite";

const dist = path.resolve("dist");
const ssrEntry = path.resolve("dist-ssr/entry-server.js");
const { render, routeInventory, canonicalOrigin } = await import(pathToFileURL(ssrEntry).href);
const env = loadEnv("production", process.cwd(), ["VITE_", "INDEXNOW_", "SEO_"]);
const branch = process.env.WORKERS_CI_BRANCH ?? process.env.CF_PAGES_BRANCH;
const siteUrl = env.VITE_SITE_URL?.trim().replace(/\/$/, "");
const indexable = env.VITE_ALLOW_INDEXING === "true" && (!branch || branch === "main");
if (indexable && siteUrl && siteUrl !== canonicalOrigin) {
  throw new Error(`An indexable build must use ${canonicalOrigin} as VITE_SITE_URL.`);
}

function verificationToken(value) {
  const token = value?.trim();
  return /^[A-Za-z0-9_-]{16,128}$/.test(token ?? "") &&
    !/^(your|example|placeholder|replace|insert|paste)[_-]/i.test(token) ? token : undefined;
}

const options = {
  indexable,
  googleVerification: verificationToken(env.VITE_GOOGLE_SITE_VERIFICATION),
  bingVerification: verificationToken(env.VITE_BING_SITE_VERIFICATION),
};

const assets = fs.readdirSync(path.join(dist, "assets"));
const criticalFonts = assets
  .filter((name) => /^(manrope-latin-600|inter-latin-400)-normal-.+\.woff2$/.test(name))
  .map((name) => `<link rel="preload" as="font" type="font/woff2" href="/assets/${name}" crossorigin />`)
  .join("\n    ");

const template = fs.readFileSync(path.join(dist, "index.html"), "utf8");
if (new Set(routeInventory.map(({ path }) => path)).size !== routeInventory.length) {
  throw new Error("The public route inventory contains a duplicate URL.");
}

function writePage(route, destination) {
  const { html, head } = render(route, options);
  const output = path.join(dist, destination);
  const tags = [criticalFonts, head].filter(Boolean).join("\n    ");
  fs.mkdirSync(path.dirname(output), { recursive: true });
  fs.writeFileSync(output, template.replace("<!--app-head-->", () => tags).replace("<!--app-html-->", () => html));
  console.log(`Prerendered ${route} -> ${path.relative(process.cwd(), output)}`);
}

for (const route of routeInventory) writePage(route.path, path.join(route.path.slice(1), "index.html"));
writePage("/404", "404.html");

const robots = [
  "User-agent: *",
  "Disallow: /api/",
];
if (env.SEO_ALLOW_AI_TRAINING !== "true") {
  robots.push(...["GPTBot", "Google-Extended", "ClaudeBot", "CCBot"].flatMap((agent) => ["", `User-agent: ${agent}`, "Disallow: /"]));
}
if (indexable) robots.push("", `Sitemap: ${canonicalOrigin}/sitemap.xml`);
fs.writeFileSync(path.join(dist, "robots.txt"), robots.join("\n") + "\n");

const headers = [
  "/404",
  "  X-Robots-Tag: noindex",
  "/404.html",
  "  X-Robots-Tag: noindex",
];
if (!indexable) headers.push("/*", "  X-Robots-Tag: noindex, follow");
fs.writeFileSync(path.join(dist, "_headers"), headers.join("\n") + "\n");

if (indexable) {
  const entries = routeInventory.map(({ path: route, lastmod }) =>
    `  <url><loc>${new URL(route, canonicalOrigin)}</loc><lastmod>${lastmod}</lastmod></url>`,
  );
  const sitemap = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">', ...entries, "</urlset>", ""];
  fs.writeFileSync(path.join(dist, "sitemap.xml"), sitemap.join("\n"));
  const key = env.INDEXNOW_KEY?.trim();
  if (key) {
    if (!/^[A-Za-z0-9-]{8,128}$/.test(key)) throw new Error("Invalid IndexNow key format.");
    fs.writeFileSync(path.join(dist, `${key}.txt`), key);
  }
  console.log(`Generated sitemap with ${entries.length} indexable URLs.`);
}
