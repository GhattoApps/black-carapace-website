import { products, productFaqs } from "@/content/products";
import { siteConfig } from "./config";
import { getPublicRoute, type PublicRoute } from "./routes";

export const canonicalOrigin = "https://blackcarapace.com";

const url = (path: string) => new URL(path, canonicalOrigin).href;
const organizationId = url("/#organization");
const websiteId = url("/#website");
const defaultImage = "/brand/website-social.png";

export interface SeoOptions {
  indexable: boolean;
  googleVerification?: string;
  bingVerification?: string;
}

function escapeHtml(value: string) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");
}

function schemaFor(route: PublicRoute) {
  const schema = { "@context": "https://schema.org" };
  const organization = {
    "@type": "Organization",
    "@id": organizationId,
    name: "Black Carapace",
    url: url("/"),
    ...(siteConfig.contactEndpoint ? {
      contactPoint: { "@type": "ContactPoint", contactType: "general inquiries", url: url("/contact") },
    } : {}),
    logo: { "@type": "ImageObject", url: url("/brand/personal-512.png"), width: 512, height: 512 },
    ...(siteConfig.socialLinks.length ? { sameAs: siteConfig.socialLinks.map(({ href }) => href) } : {}),
  };
  const entries: Record<string, unknown>[] = [{ ...schema, ...organization }];
  if (route.path === "/") {
    entries.push({
      ...schema, "@type": "WebSite", "@id": websiteId,
      name: "Black Carapace", url: url("/"), inLanguage: "en-NG", publisher: { "@id": organizationId },
    }, {
      ...schema, "@type": "FAQPage",
      mainEntity: productFaqs.map(({ question, answer }) => ({
        "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    });
  } else {
    const path = [{ name: "Home", path: "/" }];
    if (route.article) path.push({ name: "Blog", path: "/blog" });
    path.push({ name: route.label, path: route.path });
    entries.push({
      ...schema, "@type": "BreadcrumbList",
      itemListElement: path.map((item, i) => ({
        "@type": "ListItem", position: i + 1, name: item.name, item: url(item.path),
      })),
    });
  }
  if (route.product) {
    const product = products[route.product];
    const listings = siteConfig.storeListings[route.product];
    const systems = [listings.ios && "iOS", listings.android && "Android"].filter(Boolean);
    entries.push({
      ...schema, "@type": "SoftwareApplication", "@id": url(`${route.path}#app`),
      name: product.name, description: product.description, url: url(route.path),
      applicationCategory: route.product === "personal" ? "LifestyleApplication" : "BusinessApplication",
      creativeWorkStatus: "In development",
      ...(systems.length ? { operatingSystem: systems.join(", ") } : {}),
      ...(route.product === "personal" ? { isAccessibleForFree: true } : {}),
      publisher: { "@id": organizationId }, image: url(product.image),
    });
  }
  if (route.article) {
    const article = route.article;
    entries.push({
      ...schema, "@type": "BlogPosting",
      headline: article.title, description: article.description, articleSection: article.category,
      mainEntityOfPage: url(article.path), image: url(article.socialImage),
      datePublished: article.published, dateModified: article.modified ?? article.published,
      author: { "@type": "Organization", name: article.author, url: url(article.authorPath) },
      publisher: { "@id": organizationId }, inLanguage: "en-NG",
    });
  }
  return entries;
}

export function buildHeadTags(path: string, options: SeoOptions) {
  const route = getPublicRoute(path);
  const title = escapeHtml(route?.title ?? "Page not found | Black Carapace");
  const tags = [
    `<title>${title}</title>`,
    `<meta name="bc-prerender-route" content="${escapeHtml(route?.path ?? "/404")}" />`,
  ];
  if (!route || !options.indexable) tags.push('<meta name="robots" content="noindex, follow" />');
  if (!route) return tags.join("\n    ");

  const description = escapeHtml(route.description);
  const canonical = escapeHtml(url(route.path));
  const image = escapeHtml(url(route.socialImage ?? defaultImage));
  const imageAlt = route.article ? "Black Carapace launch article with both mobile app previews" :
    route.product ? `${products[route.product].name} pre-release mobile app previews` :
    "Black Carapace with pre-release previews of both mobile applications";
  tags.push(
    `<meta name="description" content="${description}" />`,
    `<link rel="canonical" href="${canonical}" />`,
    `<meta property="og:site_name" content="Black Carapace" />`,
    `<meta property="og:locale" content="en_NG" />`,
    `<meta property="og:type" content="${route.article ? "article" : "website"}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${canonical}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:type" content="image/png" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${escapeHtml(imageAlt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${description}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    `<meta name="twitter:image:alt" content="${escapeHtml(imageAlt)}" />`,
  );
  if (route.article) {
    tags.push(
      `<meta property="article:published_time" content="${route.article.published}" />`,
      `<meta property="article:modified_time" content="${route.lastmod}" />`,
      `<meta property="article:section" content="${escapeHtml(route.article.category)}" />`,
    );
  }
  if (route.path === "/" && options.indexable) {
    for (const [name, value] of [["google-site-verification", options.googleVerification], ["msvalidate.01", options.bingVerification]]) {
      if (value) tags.push(`<meta name="${name}" content="${escapeHtml(value)}" />`);
    }
  }
  tags.push(`<script type="application/ld+json">${JSON.stringify(schemaFor(route)).replaceAll("<", "\\u003c")}</script>`);
  return tags.join("\n    ");
}
