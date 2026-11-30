import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/lib/config";
import { BrandMark } from "./BrandMark";

const NAV_ITEMS = [
  { label: "Platform", to: "/platform" },
  { label: "Solutions", to: "/solutions" },
  { label: "How it works", to: "/how-it-works" },
  { label: "Pricing", to: "/#pricing" },
  { label: "About", to: "/about" },
];

const MOBILE_NAV_ITEMS = [
  ...NAV_ITEMS,
  { label: "Request early access", to: "/contact" },
];

interface HeaderProps {
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
  hidden?: boolean;
}

export function Header({ menuOpen, setMenuOpen, hidden = false }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [drawerState, setDrawerState] = useState<"open" | "closing">("open");
  const location = useLocation();
  const currentPath = location.pathname.replace(/\/+$/, "") || "/";
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }

    if (menuOpen) {
      setMounted(true);
      setDrawerState("open");
    } else if (mounted) {
      setDrawerState("closing");
      closeTimerRef.current = window.setTimeout(() => {
        setMounted(false);
        closeTimerRef.current = null;
      }, 135);
    }

    return () => {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
      }
    };
  }, [menuOpen, mounted]);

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
  }, [menuOpen, setMenuOpen]);

  const closeMenu = (restoreFocus = false) => {
    setMenuOpen(false);
    if (restoreFocus) {
      menuButtonRef.current?.focus();
    }
  };

  const isHidden = hidden && !menuOpen;

  useEffect(() => {
    if (isHidden && headerRef.current && document.activeElement instanceof HTMLElement) {
      if (headerRef.current.contains(document.activeElement)) {
        document.activeElement.blur();
      }
    }
  }, [isHidden]);

  return (
    <header
      ref={headerRef}
      data-scrolled={scrolled ? "true" : "false"}
      data-hidden={isHidden ? "true" : "false"}
      inert={isHidden}
      className="fixed top-0 inset-x-0 z-50 pointer-events-none"
      style={{
        paddingInline: "env(safe-area-inset-left, 0px) env(safe-area-inset-right, 0px)",
      }}
    >
      <div
        className={[
          "flex items-center justify-between gap-4",
          "transition-[max-width,height,transform,opacity,background-color,border-color,box-shadow,border-radius,padding,margin] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
          isHidden
            ? "pointer-events-none -translate-y-24 opacity-0 mx-auto max-w-[920px] h-[58px] px-5"
            : "pointer-events-auto opacity-100",
          !isHidden && scrolled && !menuOpen
            ? "mx-3 sm:mx-6 lg:mx-auto max-w-[980px] h-[58px] translate-y-3 rounded-full bg-[#111312]/90 backdrop-blur-xl border border-white/[0.12] ring-1 ring-black/15 px-4 sm:px-5 shadow-[0_16px_40px_-12px_rgba(9,9,11,0.38),inset_0_1px_0_rgba(255,255,255,0.1)]"
            : !isHidden
              ? "mx-auto max-w-[1200px] h-[76px] translate-y-0 rounded-none bg-transparent border border-transparent px-5 sm:px-8 lg:px-10"
              : "",
        ].join(" ")}
      >
        <Link
          to="/"
          onClick={() => closeMenu(false)}
          className="inline-flex min-h-[44px] items-center rounded-full pr-2 shrink-0 focus-visible:outline-offset-4"
          aria-label="Black Carapace homepage"
        >
          <BrandMark tone="dark" />
        </Link>

        <nav aria-label="Primary" className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = currentPath === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                aria-current={isActive ? "page" : undefined}
                className={[
                  "relative inline-flex min-h-[44px] items-center px-3 rounded-full text-[0.875rem] font-medium whitespace-nowrap transition-colors duration-150",
                  isActive
                    ? "text-[#F5F5EF] bg-white/[0.06]"
                    : "text-[#B8BEB5] hover:text-[#F5F5EF] hover:bg-white/[0.04]",
                ].join(" ")}
              >
                <span>{item.label}</span>
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="ml-2 h-1.5 w-1.5 rounded-full bg-[#B5CF84]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          {siteConfig.appSignInUrl && (
            <a
              href={siteConfig.appSignInUrl}
              className="inline-flex min-h-[44px] items-center px-3 text-[0.875rem] font-medium whitespace-nowrap text-[#B8BEB5] hover:text-[#F5F5EF] transition-colors duration-150"
            >
              Sign in
            </a>
          )}
          <Link
            to="/contact"
            className="group bc-btn bc-btn-primary bc-btn-primary-chip bc-btn-sm whitespace-nowrap"
          >
            <span>Request early access</span>
            <span className="bc-btn-icon-chip" aria-hidden="true">
              <ArrowUpRight
                size={13}
                strokeWidth={2.2}
                className="transition-transform duration-200 group-hover:translate-x-[0.5px] group-hover:-translate-y-[0.5px]"
              />
            </span>
          </Link>
        </div>

        {/* Hamburger Morph Button (< lg) */}
        <button
          ref={menuButtonRef}
          type="button"
          className="lg:hidden relative inline-flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full border border-white/[0.16] bg-white/[0.04] text-[#F5F5EF] hover:border-white/[0.3] active:scale-[0.95] transition-[border-color,background-color,transform] duration-150"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className="relative flex h-3.5 w-4 flex-col justify-center" aria-hidden="true">
            <span
              className={[
                "absolute left-0 h-[1.5px] w-4 rounded-full bg-[#F5F5EF] transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]",
                menuOpen ? "translate-y-0 rotate-45" : "-translate-y-[4px]",
              ].join(" ")}
            />
            <span
              className={[
                "absolute left-0 h-[1.5px] w-4 rounded-full bg-[#F5F5EF] transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]",
                menuOpen ? "translate-y-0 -rotate-45" : "translate-y-[4px]",
              ].join(" ")}
            />
          </span>
        </button>
      </div>

      {mounted && (
        <>
          <div
            aria-hidden="true"
            data-state={drawerState}
            onClick={() => closeMenu(true)}
            className="bc-drawer-backdrop pointer-events-auto lg:hidden fixed inset-0 z-40 bg-[#09090B]/70"
          />
          <div
            id="mobile-navigation"
            data-state={drawerState}
            style={{ overscrollBehavior: "contain" }}
            className="bc-drawer-panel pointer-events-auto lg:hidden fixed inset-0 z-40 overflow-y-auto bg-[#09090B]/95 backdrop-blur-2xl pt-24 pb-10"
          >
            <nav aria-label="Mobile navigation" className="bc-container flex flex-col gap-1">
              {MOBILE_NAV_ITEMS.map((item) => {
                const isActive = currentPath === item.to;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => closeMenu(false)}
                    className={[
                      "flex min-h-[52px] items-center justify-between border-b border-white/[0.08] text-[1.125rem] font-medium transition-colors duration-150",
                      isActive ? "text-[#B5CF84]" : "text-[#F5F5EF] hover:text-[#B5CF84]",
                    ].join(" ")}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#B5CF84]" />
                    )}
                  </Link>
                );
              })}

              <div className="pt-6 flex flex-col gap-3">
                <Link
                  to="/contact"
                  onClick={() => closeMenu(false)}
                  className="group bc-btn bc-btn-primary bc-btn-primary-chip w-full justify-between px-5"
                >
                  <span>Request early access</span>
                  <span className="bc-btn-icon-chip" aria-hidden="true">
                    <ArrowUpRight size={14} strokeWidth={2.2} />
                  </span>
                </Link>
                {siteConfig.appSignInUrl && (
                  <a
                    href={siteConfig.appSignInUrl}
                    className="bc-btn bc-btn-secondary w-full justify-center"
                  >
                    Sign in to Web Command
                  </a>
                )}
              </div>
            </nav>
          </div>
        </>
      )}
    </header>
  );
}
