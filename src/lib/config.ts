/// <reference types="vite/client" />

export interface SocialLink {
  label: string;
  href: string;
}

function parseSafeHttpsUrl(raw: string): string | null {
  if (!raw) return null;
  try {
    const parsed = new URL(raw);
    if (parsed.protocol === "https:") {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

function parseSocialLinks(raw: string): SocialLink[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is SocialLink =>
        typeof item === "object" &&
        item !== null &&
        typeof (item as SocialLink).label === "string" &&
        typeof (item as SocialLink).href === "string" &&
        parseSafeHttpsUrl((item as SocialLink).href) !== null,
    );
  } catch {
    return [];
  }
}

export const siteConfig = {
  siteUrl: parseSafeHttpsUrl(import.meta.env.VITE_SITE_URL?.trim() ?? ""),
  appSignInUrl: parseSafeHttpsUrl(import.meta.env.VITE_APP_SIGNIN_URL?.trim() ?? ""),
  contactEndpoint: import.meta.env.VITE_CONTACT_ENDPOINT?.trim() ?? "",
  allowIndexing: import.meta.env.VITE_ALLOW_INDEXING?.trim() === "true",
  socialLinks: parseSocialLinks(import.meta.env.VITE_SOCIAL_LINKS_JSON?.trim() ?? ""),
};
