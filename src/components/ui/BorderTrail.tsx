"use client";

/**
 * Adapted from Motion Primitives BorderTrail (MIT license)
 * Uses MotionConfig reducedMotion="user" for automatic accessibility compliance.
 */

import { motion, MotionConfig, type Transition } from "motion/react";
import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

export type BorderTrailProps = {
  className?: string;
  size?: number;
  transition?: Transition;
  onAnimationComplete?: () => void;
  style?: CSSProperties;
};

export function BorderTrail({
  className,
  size = 84,
  transition,
  onAnimationComplete,
  style,
}: BorderTrailProps) {
  const defaultTransition: Transition = {
    repeat: Infinity,
    duration: 9,
    ease: "linear",
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] border border-transparent [mask-clip:padding-box,border-box] [mask-composite:intersect] [mask-image:linear-gradient(transparent,transparent),linear-gradient(#000,#000)]"
      >
        <motion.div
          className={cn(
            "absolute aspect-square bg-[radial-gradient(circle,#B5CF84_0%,rgba(181,207,132,0.35)_45%,transparent_72%)] opacity-55",
            className
          )}
          style={{
            width: size,
            offsetPath: `rect(0 auto auto 0 round ${size}px)`,
            ...style,
          }}
          animate={{
            offsetDistance: ["0%", "100%"],
          }}
          transition={transition || defaultTransition}
          onAnimationComplete={onAnimationComplete}
        />
      </div>
    </MotionConfig>
  );
}
