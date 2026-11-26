import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const DIST_DIR = path.resolve(process.cwd(), "dist");
const ASSETS_DIR = path.join(DIST_DIR, "assets");
const SSR_ENTRY = path.resolve(process.cwd(), "dist-ssr/entry-server.js");
const TEMPLATE_PATH = path.join(DIST_DIR, "index.html");

const ROUTES = [
  "/",
  "/platform",
  "/solutions",
  "/how-it-works",
  "/about",
  "/contact",
  "/privacy",
];

// Find critical above-the-fold latin woff2 fonts emitted by Vite for <head> preload
const emittedAssets = fs.existsSync(ASSETS_DIR) ? fs.readdirSync(ASSETS_DIR) : [];
const criticalFonts = emittedAssets
  .filter(
    (name) =>
      name.endsWith(".woff2") &&
      (name.startsWith("manrope-latin-600-normal-") || name.startsWith("inter-latin-400-normal-")),
  )
  .map(
    (name) =>
      `<link rel="preload" as="font" type="font/woff2" href="/assets/${name}" crossorigin />`,
  )
  .join("\n    ");

const template = fs.readFileSync(TEMPLATE_PATH, "utf-8");
const { render } = await import(pathToFileURL(SSR_ENTRY).href);

for (const route of ROUTES) {
  const { html, head } = render(route);
  const fullHead = criticalFonts ? `${criticalFonts}\n    ${head}` : head;
  const pageHtml = template
    .replace("<!--app-head-->", fullHead)
    .replace("<!--app-html-->", html);

  const outPath =
    route === "/"
      ? path.join(DIST_DIR, "index.html")
      : path.join(DIST_DIR, route.slice(1), "index.html");

  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, pageHtml, "utf-8");
  console.log(`Prerendered ${route} -> ${path.relative(process.cwd(), outPath)}`);
}

// Generate robots.txt respecting pre-release indexing guardrail
const allowIndexing = process.env.VITE_ALLOW_INDEXING === "true";
const siteUrl = (process.env.VITE_SITE_URL || "").trim().replace(/\/+$/, "");

const robotsLines = allowIndexing
  ? ["User-agent: *", "Allow: /", siteUrl ? `Sitemap: ${siteUrl}/sitemap.xml` : ""]
  : ["User-agent: *", "Disallow: /"];

fs.writeFileSync(
  path.join(DIST_DIR, "robots.txt"),
  robotsLines.filter(Boolean).join("\n") + "\n",
  "utf-8",
);

if (siteUrl) {
  const sitemapEntries = ROUTES.map(
    (route) => `  <url>\n    <loc>${siteUrl}${route === "/" ? "/" : route}</loc>\n  </url>`,
  ).join("\n");
  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapEntries}\n</urlset>\n`;
  fs.writeFileSync(path.join(DIST_DIR, "sitemap.xml"), sitemapXml, "utf-8");
  console.log("Generated dist/sitemap.xml");
} else {
  console.log("Skipped dist/sitemap.xml (VITE_SITE_URL is not configured yet).");
}
