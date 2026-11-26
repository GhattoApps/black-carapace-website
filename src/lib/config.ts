export interface SocialLink {
  label: string;
  href: string;
}

function readEnv(key: string): string {
  const env = (import.meta as unknown as { env?: Record<string, string | undefined> }).env;
  if (env && typeof env[key] === "string") {
    return env[key]!.trim();
  }
  if (typeof process !== "undefined" && process.env && typeof process.env[key] === "string") {
    return process.env[key]!.trim();
  }
  return "";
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
  siteUrl: parseSafeHttpsUrl(readEnv("VITE_SITE_URL")),
  appSignInUrl: parseSafeHttpsUrl(readEnv("VITE_APP_SIGNIN_URL")),
  contactEndpoint: readEnv("VITE_CONTACT_ENDPOINT"),
  allowIndexing: readEnv("VITE_ALLOW_INDEXING") === "true",
  socialLinks: parseSocialLinks(readEnv("VITE_SOCIAL_LINKS_JSON")),
};
