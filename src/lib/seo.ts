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
      "Connect field guards, supervisors and estate managers in one system — bringing clearer visibility, patrol accountability and calmer coordination to private security.",
    ogType: "website",
  },
  "/platform": {
    path: "/platform",
    title: "Platform — Black Carapace",
    description:
      "See how the Guard mobile app, Supervisor web portal, estate setup and planned resident updates connect in one security operations platform.",
    ogType: "website",
  },
  "/solutions": {
    path: "/solutions",
    title: "Solutions — Black Carapace",
    description:
      "Built for residential estates, private security companies and property managers seeking calmer coordination and verifiable daily records.",
    ogType: "website",
  },
  "/how-it-works": {
    path: "/how-it-works",
    title: "How It Works — Black Carapace",
    description:
      "Four practical stages — configure, assign, operate and review — connecting field patrols with authorized oversight.",
    ogType: "website",
  },
  "/about": {
    path: "/about",
    title: "About — Black Carapace",
    description:
      "Our mission, vision and principles for building practical technology that supports the people who protect communities.",
    ogType: "website",
  },
  "/contact": {
    path: "/contact",
    title: "Get in Touch — Black Carapace",
    description:
      "Start a conversation about piloting Black Carapace for your residential estate, security company or property management team.",
    ogType: "website",
  },
  "/privacy": {
    path: "/privacy",
    title: "Privacy Information — Black Carapace",
    description:
      "How the Black Carapace pre-release public website handles visitor information.",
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
        "Security operations platform connecting field guard workflows, supervisor oversight, estate setup and verifiable patrol records.",
    },
  ];

  const tags = [
    `<title>${escapeHtml(meta.title)}</title>`,
    `<meta name="description" content="${escapeHtml(meta.description)}" />`,
    `<meta name="bc-prerender-route" content="${escapeHtml(meta.path)}" />`,
    `<meta name="robots" content="${robots}" />`,
    ...(meta.path === "/"
      ? [
          `<link rel="preload" as="image" href="/images/hero-estate-dusk-800.webp" imagesrcset="/images/hero-estate-dusk-480.webp 480w, /images/hero-estate-dusk-800.webp 800w, /images/hero-estate-dusk.webp 1600w" imagesizes="(min-width: 1024px) 48vw, calc(100vw - 40px)" fetchpriority="high" />`,
        ]
      : []),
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
