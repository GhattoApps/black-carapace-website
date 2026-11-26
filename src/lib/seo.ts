import { siteConfig } from "./config";

export interface RouteMeta {
  path: string;
  title: string;
  description: string;
  ogType?: "website" | "article";
}

export const ROUTE_META: Record<string, RouteMeta> = {
  "/": {
    path: "/",
    title: "Black Carapace — Connected Security Operations",
    description:
      "Discover Black Carapace, a connected security operations platform designed to bring greater visibility, coordination and accountability to residential estates and private security teams.",
    ogType: "website",
  },
  "/platform": {
    path: "/platform",
    title: "Platform — Black Carapace",
    description:
      "Explore how Black Carapace connects Guard mobile workflows, Supervisor oversight, estate administration and transparent operational evidence.",
    ogType: "website",
  },
  "/solutions": {
    path: "/solutions",
    title: "Solutions — Black Carapace",
    description:
      "Built for residential estates, private security companies and property managers seeking calmer coordination and durable operational records.",
    ogType: "website",
  },
  "/how-it-works": {
    path: "/how-it-works",
    title: "How It Works — Black Carapace",
    description:
      "From configuring estate waypoints and assigning shifts to offline-first field execution and authorized evidence review.",
    ogType: "website",
  },
  "/about": {
    path: "/about",
    title: "About — Black Carapace",
    description:
      "Our mission, vision and principles for building human-first technology that supports private security personnel and estate communities.",
    ogType: "website",
  },
  "/contact": {
    path: "/contact",
    title: "Get in Touch — Black Carapace",
    description:
      "Request early access or start a conversation about piloting Black Carapace for your residential estate or private security operation.",
    ogType: "website",
  },
  "/privacy": {
    path: "/privacy",
    title: "Privacy Information — Black Carapace",
    description:
      "Pre-release privacy information for the Black Carapace public website and early-access enquiries.",
    ogType: "website",
  },
};

export function getRouteMeta(pathname: string): RouteMeta {
  const normalized = pathname !== "/" ? pathname.replace(/\/+$/, "") : "/";
  return ROUTE_META[normalized] ?? ROUTE_META["/"];
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export function buildHeadTags(pathname: string): string {
  const meta = getRouteMeta(pathname);
  const robots = siteConfig.allowIndexing ? "index, follow" : "noindex, nofollow";
  const canonicalUrl = siteConfig.siteUrl ? new URL(meta.path, siteConfig.siteUrl).toString() : null;
  const ogImageUrl = siteConfig.siteUrl
    ? new URL("/images/og-image.png", siteConfig.siteUrl).toString()
    : "/images/og-image.png";

  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "Black Carapace",
      description:
        "Connected security operations platform designed for residential estates, private security companies and property managers.",
      ...(siteConfig.siteUrl ? { url: siteConfig.siteUrl } : {}),
    },
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: "Black Carapace",
      applicationCategory: "SecurityApplication",
      operatingSystem: "Android, iOS, Web",
      description:
        "Security operations platform connecting Guard duty workflows, Supervisor oversight, estate configuration and accountable patrol evidence.",
    },
  ];

  const tags = [
    `<title>${escapeHtml(meta.title)}</title>`,
    `<meta name="description" content="${escapeHtml(meta.description)}" />`,
    `<meta name="bc-prerender-route" content="${escapeHtml(meta.path)}" />`,
    `<meta name="robots" content="${robots}" />`,
    `<meta property="og:title" content="${escapeHtml(meta.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(meta.description)}" />`,
    `<meta property="og:type" content="${meta.ogType ?? "website"}" />`,
    `<meta property="og:image" content="${escapeHtml(ogImageUrl)}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(meta.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(meta.description)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(ogImageUrl)}" />`,
  ];

  if (canonicalUrl) {
    tags.push(`<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`);
    tags.push(`<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`);
  }

  tags.push(
    `<script type="application/ld+json">${JSON.stringify(structuredData)}</script>`,
  );

  return tags.join("\n    ");
}
