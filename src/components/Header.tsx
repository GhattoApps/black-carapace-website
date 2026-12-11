import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { siteConfig } from "@/lib/config";
import { BrandMark } from "./BrandMark";

const items = [
  ["/about", "About Us"],
  ["/personal-safety", "Personal Safety"],
  ["/professional-security", "Professional Security"],
  ["/how-it-works", "How it works"],
  ["/pricing", "Pricing"],
  ["/blog", "Blog"],
] as const;

export function Header() {
  const { pathname } = useLocation();
  const menu = useRef<HTMLDetailsElement>(null);
  const summary = useRef<HTMLElement>(null);
  const [floating, setFloating] = useState(false);
  const [showcaseExpanded, setShowcaseExpanded] = useState(false);
  const [focused, setFocused] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const update = () => setFloating(window.scrollY > 24);
    const syncShowcase = (event: Event) => {
      if (event instanceof CustomEvent && typeof event.detail === "boolean") {
        setShowcaseExpanded(event.detail);
      }
    };
    const wide = window.matchMedia("(min-width: 1051px)");
    const closeOnResize = () => {
      if (wide.matches && menu.current) menu.current.open = false;
    };
    const closeOnOutsideClick = (event: PointerEvent) => {
      const details = menu.current;
      if (details?.open && event.target instanceof Node && !details.contains(event.target)) {
        details.open = false;
      }
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("bc:header-hidden", syncShowcase);
    document.addEventListener("pointerdown", closeOnOutsideClick);
    wide.addEventListener("change", closeOnResize);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("bc:header-hidden", syncShowcase);
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      wide.removeEventListener("change", closeOnResize);
    };
  }, []);

  const hidden = showcaseExpanded && !focused && !menuOpen;
  const links = items.map(([href, label]) => <a key={href} href={href} aria-current={pathname === href ? "page" : undefined}>{label}</a>);

  return <header className="site-header" data-floating={floating} data-hidden={hidden} data-menu-open={menuOpen}
    inert={hidden} onFocus={() => setFocused(true)}
    onBlur={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
    }}>
    <div className="site-wrap site-header-inner">
      <a className="header-brand" href="/" aria-label="Black Carapace home"><BrandMark /></a>
      <nav className="site-nav" aria-label="Primary">{links}</nav>
      <a href="/contact" className="nav-action">Request early access <span className="action-icon"><ArrowUpRight size={14} aria-hidden="true" /></span></a>
      <details className="mobile-menu" ref={menu}
        onToggle={(event) => setMenuOpen(event.currentTarget.open)}
        onKeyDown={(event) => {
          if (event.key === "Escape" && menu.current?.open) {
            menu.current.open = false;
            summary.current?.focus();
          }
        }}>
        <summary ref={summary} aria-label="Navigation menu"><Menu size={21} className="menu-open-icon" aria-hidden="true" /><X size={21} className="menu-close-icon" aria-hidden="true" /></summary>
        <nav aria-label="Mobile navigation">
          {links}<a href="/solutions">Solutions</a><a href="/contact">Request early access</a>
          {siteConfig.appSignInUrl && <a href={siteConfig.appSignInUrl} rel="noopener noreferrer">Web Command sign-in</a>}
        </nav>
      </details>
    </div>
  </header>;
}
