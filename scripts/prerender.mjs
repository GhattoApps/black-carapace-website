import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { loadEnv } from "vite";

const dist = path.resolve("dist");
const ssrEntry = path.resolve("dist-ssr/entry-server.js");
const { render, routeInventory, canonicalOrigin } = await import(pathToFileURL(ssrEntry).href);
const env = loadEnv("production", process.cwd(), ["VITE_", "INDEXNOW_", "SEO_"]);
const branch = process.env.WORKERS_CI_BRANCH ?? process.env.CF_PAGES_BRANCH;
const hostedBuild = process.env.WORKERS_CI === "1" || process.env.CF_PAGES === "1";
const siteUrl = env.VITE_SITE_URL?.trim().replace(/\/$/, "");
const indexingOverride = env.VITE_ALLOW_INDEXING?.trim();
if (indexingOverride && !["true", "false"].includes(indexingOverride)) {
  throw new Error("VITE_ALLOW_INDEXING must be true, false, or unset.");
}

const productionBuild = hostedBuild && branch === "main";
const localProductionCheck = !hostedBuild && !branch && indexingOverride === "true";
const indexable = indexingOverride !== "false" && (productionBuild || localProductionCheck);
console.log(`Search indexing: ${indexable ? "enabled" : "disabled"}${branch ? ` (branch: ${branch})` : ""}.`);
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

const privatePaths = ["/dashboard", "/admin", "/api", "/auth", "/settings", "/search"];
const searchParameters = ["q", "search"];
const robots = [
  "User-agent: *",
  ...privatePaths.flatMap((route) => [`Disallow: ${route}$`, `Disallow: ${route}/`, `Disallow: ${route}?`]),
  ...searchParameters.flatMap((parameter) => [`Disallow: /*?${parameter}=`, `Disallow: /*?*&${parameter}=`]),
];
if (!indexable || env.SEO_ALLOW_AI_TRAINING?.trim() === "false") {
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
if (indexable) {
  headers.push(`${canonicalOrigin}/*`, "  Strict-Transport-Security: max-age=86400");
} else {
  headers.push("/*", "  X-Robots-Tag: noindex, follow");
}
fs.writeFileSync(path.join(dist, "_headers"), headers.join("\n") + "\n");

if (indexable) {
  const entries = routeInventory.map(({ path: route, lastmod }) => {
    const legal = route === "/privacy" || route === "/terms";
    const article = route.startsWith("/blog/");
    const product = route === "/personal-safety" || route === "/professional-security";
    const changefreq = route === "/" ? "weekly" : legal || article ? "yearly" : "monthly";
    const priority = route === "/" ? "1.0" : product ? "0.9" : legal ? "0.3" : "0.7";
    return `  <url><loc>${new URL(route, canonicalOrigin)}</loc><lastmod>${lastmod}</lastmod><changefreq>${changefreq}</changefreq><priority>${priority}</priority></url>`;
  });
  const sitemap = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">', ...entries, "</urlset>", ""];
  fs.writeFileSync(path.join(dist, "sitemap.xml"), sitemap.join("\n"));
  const key = env.INDEXNOW_KEY?.trim();
  if (key) {
    if (!/^[A-Za-z0-9-]{8,128}$/.test(key)) throw new Error("Invalid IndexNow key format.");
    fs.writeFileSync(path.join(dist, `${key}.txt`), key);
  }
  console.log(`Generated sitemap with ${entries.length} indexable URLs.`);
}
