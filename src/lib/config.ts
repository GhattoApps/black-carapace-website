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

function parseStoreListing(raw: string, platform: "ios" | "android") {
  const safeUrl = parseSafeHttpsUrl(raw.trim());
  if (!safeUrl) return null;
  const url = new URL(safeUrl);
  if (url.username || url.password || url.port) return null;

  if (platform === "ios") {
    return url.hostname === "apps.apple.com" &&
      /^\/(?:[a-z]{2}\/)?app\/(?:[^/]+\/)?id[0-9]+\/?$/i.test(url.pathname) ? url.href : null;
  }

  return url.hostname === "play.google.com" && url.pathname === "/store/apps/details" &&
    /^[A-Za-z][A-Za-z0-9_]*(?:\.[A-Za-z][A-Za-z0-9_]*)+$/.test(url.searchParams.get("id") ?? "")
    ? url.href : null;
}

export const siteConfig = {
  storeListings: {
    personal: {
      ios: parseStoreListing(import.meta.env.VITE_PERSONAL_APP_STORE_URL ?? "", "ios"),
      android: parseStoreListing(import.meta.env.VITE_PERSONAL_GOOGLE_PLAY_URL ?? "", "android"),
    },
    pro: {
      ios: parseStoreListing(import.meta.env.VITE_PRO_APP_STORE_URL ?? "", "ios"),
      android: parseStoreListing(import.meta.env.VITE_PRO_GOOGLE_PLAY_URL ?? "", "android"),
    },
  },
  appSignInUrl: parseSafeHttpsUrl(import.meta.env.VITE_APP_SIGNIN_URL?.trim() ?? ""),
  contactEndpoint: import.meta.env.VITE_CONTACT_ENDPOINT?.trim() ?? "",
  socialLinks: parseSocialLinks(import.meta.env.VITE_SOCIAL_LINKS_JSON?.trim() ?? ""),
};
