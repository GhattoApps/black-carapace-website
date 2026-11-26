"use client";

/**
 * Adapted from React Bits BlurText (MIT license)
 * SSR renders crisp readable typography at opacity: 1 immediately, then runs calm word reveal on intersection.
 */

import { motion, MotionConfig, type Transition } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";

export interface BlurTextProps {
  text: string;
  id?: string;
  as?: "h2" | "h3" | "p";
  delay?: number;
  className?: string;
  stepDuration?: number;
  threshold?: number;
}

export default function BlurText({
  text,
  id,
  as = "h2",
  delay = 45,
  className = "",
  stepDuration = 0.28,
  threshold = 0.15,
}: BlurTextProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.95) {
      setInView(true);
      return;
    }
    setInView(false);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin: "0px 0px -32px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  const words = useMemo(() => text.split(" "), [text]);
  const Tag = as;

  return (
    <MotionConfig reducedMotion="user">
      <div ref={ref}>
        <Tag id={id} className={className}>
          {words.map((word, idx) => {
            const transition: Transition = {
              duration: stepDuration,
              delay: mounted ? Math.min(idx, 6) * (delay / 1000) : 0,
              ease: [0.22, 1, 0.36, 1],
            };
            return (
              <motion.span
                key={`${word}-${idx}`}
                className="inline-block will-change-[transform,opacity]"
                initial={false}
                animate={
                  inView
                    ? { opacity: 1, y: 0, filter: "blur(0px)" }
                    : { opacity: 0.88, y: 7, filter: "blur(3px)" }
                }
                transition={transition}
              >
                {idx < words.length - 1 ? `${word}\u00A0` : word}
              </motion.span>
            );
          })}
        </Tag>
      </div>
    </MotionConfig>
  );
}
