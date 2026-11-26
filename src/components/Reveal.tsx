import { type ReactNode, useEffect, useRef, useState } from "react";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Restrained scroll reveal that keeps SSR and initial hydration 100% deterministic
 * and never leaves scrolled-past sections hidden.
 */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const rect = el.getBoundingClientRect();
    // Elements already in or above the viewport stay immediately visible.
    if (rect.top <= window.innerHeight * 0.95) {
      return;
    }

    setHidden(true);

    const reveal = () => setHidden(false);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
            reveal();
            observer.disconnect();
            break;
          }
        }
      },
      { rootMargin: "0px 0px 80px 0px", threshold: 0.01 },
    );

    observer.observe(el);

    const onScroll = () => {
      const currentRect = el.getBoundingClientRect();
      if (currentRect.top <= window.innerHeight * 1.05) {
        reveal();
        observer.disconnect();
        window.removeEventListener("scroll", onScroll);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={
        hidden
          ? {
              opacity: 0,
              transform: "translate3d(0, 12px, 0)",
              transition: `opacity 300ms cubic-bezier(0.16, 1, 0.3, 1) ${Math.min(delay, 0.2)}s, transform 300ms cubic-bezier(0.16, 1, 0.3, 1) ${Math.min(delay, 0.2)}s`,
            }
          : {
              opacity: 1,
              transform: "translate3d(0, 0, 0)",
              transition: `opacity 300ms cubic-bezier(0.16, 1, 0.3, 1) ${Math.min(delay, 0.2)}s, transform 300ms cubic-bezier(0.16, 1, 0.3, 1) ${Math.min(delay, 0.2)}s`,
            }
      }
    >
      {children}
    </div>
  );
}
