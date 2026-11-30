import { type ReactNode, useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { getRouteMeta } from "@/lib/seo";
import { Header } from "./Header";
import { Footer } from "./Footer";

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const { pathname, hash } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [headerHidden, setHeaderHidden] = useState(false);
  const [announcement, setAnnouncement] = useState("");

  useEffect(() => {
    const meta = getRouteMeta(pathname);
    document.title = meta.title;
    setAnnouncement(meta.title);
  }, [pathname]);

  useEffect(() => {
    setMenuOpen(false);
    setHeaderHidden(false);
  }, [pathname]);

  useEffect(() => {
    const onHeaderHidden = (event: Event) => {
      const custom = event as CustomEvent<boolean>;
      setHeaderHidden(Boolean(custom.detail));
    };
    window.addEventListener("bc:header-hidden", onHeaderHidden);
    return () => window.removeEventListener("bc:header-hidden", onHeaderHidden);
  }, []);

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView();
        return;
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname, hash]);

  useEffect(() => {
    const docEl = document.documentElement;
    if (menuOpen) {
      docEl.style.overflow = "hidden";
    } else {
      docEl.style.overflow = "";
    }
    return () => {
      docEl.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <div className="min-h-screen flex flex-col bg-[#09090B] text-[#F5F5EF]">
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {announcement}
      </div>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Header menuOpen={menuOpen} setMenuOpen={setMenuOpen} hidden={headerHidden} />
      <main id="main-content" tabIndex={-1} inert={menuOpen} className="flex-1 outline-none">
        {children}
      </main>
      <div inert={menuOpen}>
        <Footer />
      </div>
    </div>
  );
}
