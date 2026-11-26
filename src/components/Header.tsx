import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/lib/config";
import { BrandMark } from "./BrandMark";

const NAV_ITEMS = [
  { label: "Platform", to: "/platform" },
  { label: "Solutions", to: "/solutions" },
  { label: "How it works", to: "/how-it-works" },
  { label: "About", to: "/about" },
  { label: "Get in touch", to: "/contact" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [prefersReduced, setPrefersReduced] = useState(false);
  const location = useLocation();
  const currentPath = location.pathname.replace(/\/+$/, "") || "/";
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setPrefersReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header
      className="sticky top-0 z-50 border-b transition-[background-color,border-color] duration-150"
      style={{
        height: "var(--header-height)",
        backgroundColor: scrolled ? "rgba(16, 19, 17, 0.96)" : "var(--bc-black)",
        borderColor: scrolled ? "rgba(245, 245, 239, 0.14)" : "rgba(245, 245, 239, 0.08)",
        backdropFilter: scrolled ? "blur(10px)" : undefined,
      }}
    >
      <div className="bc-container flex h-full items-center justify-between gap-6">
        <Link
          to="/"
          className="inline-flex min-h-[44px] items-center rounded-sm pr-2 focus-visible:outline-offset-4"
          aria-label="Black Carapace homepage"
        >
          <BrandMark tone="dark" />
        </Link>

        <nav aria-label="Primary" className="hidden lg:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = currentPath === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                aria-current={isActive ? "page" : undefined}
                className={[
                  "relative inline-flex min-h-[44px] items-center text-[0.9375rem] font-medium transition-colors duration-150",
                  isActive
                    ? "text-[#F5F5EF]"
                    : "text-[#C2C8BC] hover:text-[#F5F5EF]",
                ].join(" ")}
              >
                <span>{item.label}</span>
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-[10px] h-[1.5px] bg-[#B5CF84]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          {siteConfig.appSignInUrl && (
            <a
              href={siteConfig.appSignInUrl}
              className="inline-flex min-h-[44px] items-center px-3 text-[0.875rem] font-medium text-[#C2C8BC] hover:text-[#F5F5EF] transition-colors duration-150"
            >
              Sign in
            </a>
          )}
          <Link
            to="/contact"
            className="bc-btn bc-btn-signal !min-h-[44px] !px-4 !py-2 !text-[0.875rem]"
          >
            Request early access
          </Link>
        </div>

        <button
          ref={menuButtonRef}
          type="button"
          className="lg:hidden inline-flex h-[44px] w-[44px] items-center justify-center rounded-sm border border-[rgba(245,245,239,0.2)] text-[#F5F5EF] hover:border-[rgba(245,245,239,0.45)] transition-colors duration-150"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation"
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
            animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={
              prefersReduced
                ? { opacity: 0, transition: { duration: 0.08 } }
                : { opacity: 0, y: -6, transition: { duration: 0.13, ease: [0.7, 0, 0.84, 0] } }
            }
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            style={{
              transformOrigin: "top right",
              backgroundColor: "var(--bc-black)",
              borderColor: "rgba(245, 245, 239, 0.14)",
              overscrollBehavior: "contain",
            }}
            className="lg:hidden absolute inset-x-0 top-[var(--header-height)] border-b shadow-2xl"
          >
            <nav aria-label="Mobile navigation" className="bc-container py-5 flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = currentPath === item.to;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    aria-current={isActive ? "page" : undefined}
                    className={[
                      "flex min-h-[48px] items-center justify-between border-b border-[rgba(245,245,239,0.08)] text-[1rem] font-medium transition-colors duration-150",
                      isActive ? "text-[#B5CF84]" : "text-[#F5F5EF] hover:text-[#B5CF84]",
                    ].join(" ")}
                  >
                    <span>{item.label}</span>
                  </Link>
                );
              })}

              <div className="pt-4 flex flex-col gap-3">
                <Link
                  to="/contact"
                  className="bc-btn bc-btn-signal w-full justify-center"
                >
                  Request early access
                </Link>
                {siteConfig.appSignInUrl && (
                  <a
                    href={siteConfig.appSignInUrl}
                    className="bc-btn bc-btn-outline-light w-full justify-center"
                  >
                    Sign in to Web Command
                  </a>
                )}
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
