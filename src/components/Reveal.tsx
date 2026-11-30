import { type ReactNode, useEffect, useRef, useState } from "react";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

type RevealCallback = () => void;

const observerCallbacks = new WeakMap<Element, RevealCallback>();
let sharedObserver: IntersectionObserver | null = null;

function getSharedObserver(): IntersectionObserver {
  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
            const cb = observerCallbacks.get(entry.target);
            if (cb) {
              cb();
              observerCallbacks.delete(entry.target);
            }
            sharedObserver?.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -36px 0px", threshold: 0.05 },
    );
  }
  return sharedObserver;
}

/**
 * Shared-observer scroll reveal with zero hydration mismatch and zero layout thrash.
 */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let rafId = 0;
    let observed = false;

    rafId = window.requestAnimationFrame(() => {
      const rect = el.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 0.94) {
        return;
      }

      setHidden(true);
      const observer = getSharedObserver();
      observerCallbacks.set(el, () => setHidden(false));
      observer.observe(el);
      observed = true;
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      if (observed) {
        observerCallbacks.delete(el);
        sharedObserver?.unobserve(el);
      }
    };
  }, []);

  const clampedDelay = Math.min(delay, 0.18);

  return (
    <div
      ref={ref}
      className={className}
      style={
        hidden
          ? {
              opacity: 0,
              transform: "translate3d(0, 16px, 0)",
              transition: `opacity 380ms cubic-bezier(0.16, 1, 0.3, 1) ${clampedDelay}s, transform 380ms cubic-bezier(0.16, 1, 0.3, 1) ${clampedDelay}s`,
            }
          : {
              opacity: 1,
              transform: "translate3d(0, 0, 0)",
              transition: `opacity 380ms cubic-bezier(0.16, 1, 0.3, 1) ${clampedDelay}s, transform 380ms cubic-bezier(0.16, 1, 0.3, 1) ${clampedDelay}s`,
            }
      }
    >
      {children}
    </div>
  );
}
