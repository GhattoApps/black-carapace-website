import { useRef } from "react";
import { useLocation } from "react-router-dom";
import { ArrowUpRight, Menu } from "lucide-react";
import { siteConfig } from "@/lib/config";
import { BrandMark } from "./BrandMark";

const items = [
  ["/personal-safety", "Personal Safety"],
  ["/professional-security", "Professional Security"],
  ["/solutions", "Solutions"],
  ["/pricing", "Pricing"],
  ["/blog", "Blog"],
] as const;

export function Header() {
  const { pathname } = useLocation();
  const menu = useRef<HTMLDetailsElement>(null);
  const summary = useRef<HTMLElement>(null);
  const links = items.map(([href, label]) => <a key={href} href={href} aria-current={pathname === href ? "page" : undefined}>{label}</a>);

  return <header className="site-header">
    <div className="site-wrap site-header-inner">
      <a href="/" aria-label="Black Carapace home"><BrandMark /></a>
      <nav className="site-nav" aria-label="Primary">{links}</nav>
      <a href="/contact" className="nav-action">Early access <ArrowUpRight size={15} aria-hidden="true" /></a>
      <details className="mobile-menu" ref={menu} onKeyDown={(event) => {
        if (event.key === "Escape" && menu.current?.open) {
          menu.current.open = false;
          summary.current?.focus();
        }
      }}>
        <summary ref={summary} aria-label="Navigation menu"><Menu size={22} aria-hidden="true" /></summary>
        <nav aria-label="Mobile navigation">{links}<a href="/contact">Request early access</a>{siteConfig.appSignInUrl && <a href={siteConfig.appSignInUrl}>Web Command sign-in</a>}</nav>
      </details>
    </div>
  </header>;
}
