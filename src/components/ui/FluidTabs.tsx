"use client";

/**
 * Adapted from Watermelon UI FluidTabs (MIT license)
 * Upgraded with WAI-ARIA tablist keyboard navigation, lucide-react icons, and dark/light architectural themes.
 */

import { motion, MotionConfig } from "motion/react";
import { type KeyboardEvent, type ReactNode, useRef } from "react";
import { cn } from "@/lib/utils";

export interface FluidTabItem<T extends string = string> {
  id: T;
  label: string;
  tag?: string;
  icon?: ReactNode;
}

interface FluidTabsProps<T extends string = string> {
  tabs: FluidTabItem<T>[];
  activeId: T;
  onChange: (id: T) => void;
  ariaLabel: string;
  layoutId?: string;
  theme?: "dark" | "light";
  className?: string;
}

export function FluidTabs<T extends string = string>({
  tabs,
  activeId,
  onChange,
  ariaLabel,
  layoutId = "bc-fluid-tab-pill",
  theme = "dark",
  className,
}: FluidTabsProps<T>) {
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, idx: number) {
    let nextIdx: number | null = null;
    if (event.key === "ArrowRight") nextIdx = (idx + 1) % tabs.length;
    else if (event.key === "ArrowLeft") nextIdx = (idx - 1 + tabs.length) % tabs.length;
    else if (event.key === "Home") nextIdx = 0;
    else if (event.key === "End") nextIdx = tabs.length - 1;

    if (nextIdx !== null) {
      event.preventDefault();
      onChange(tabs[nextIdx].id);
      tabRefs.current[nextIdx]?.focus();
    }
  }

  const isDark = theme === "dark";

  return (
    <MotionConfig reducedMotion="user">
      <div
        role="tablist"
        aria-label={ariaLabel}
        className={cn(
          "relative grid grid-cols-1 sm:grid-flow-col sm:auto-cols-fr gap-1.5 rounded-[10px] border p-1.5",
          isDark
            ? "border-[#262B30] bg-[#0E1113]"
            : "border-[#D9DDD4] bg-[#EBECE6]",
          className
        )}
      >
        {tabs.map((tab, idx) => {
          const isActive = tab.id === activeId;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              type="button"
              role="tab"
              id={`tab-${tab.id}`}
              tabIndex={isActive ? 0 : -1}
              aria-selected={isActive}
              aria-controls={`panel-${tab.id}`}
              onClick={() => onChange(tab.id)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              className={cn(
                "group relative min-h-[52px] rounded-[7px] px-4 py-2.5 text-left outline-none transition-colors duration-150",
                "focus-visible:ring-2 focus-visible:ring-[#B5CF84] focus-visible:ring-offset-1",
                isDark
                  ? "focus-visible:ring-offset-[#0E1113]"
                  : "focus-visible:ring-offset-[#EBECE6]"
              )}
            >
              {isActive && (
                <motion.div
                  layoutId={layoutId}
                  transition={{
                    type: "spring",
                    stiffness: 320,
                    damping: 28,
                    mass: 0.75,
                  }}
                  className={cn(
                    "absolute inset-0 rounded-[7px] border",
                    isDark
                      ? "border-[rgba(181,207,132,0.45)] bg-[#171C19] shadow-[0_4px_16px_rgba(0,0,0,0.35)]"
                      : "border-[#101311]/15 bg-[#101311] shadow-[0_6px_18px_rgba(16,19,17,0.14)]"
                  )}
                />
              )}

              <div className="relative z-10 flex items-center gap-3">
                {tab.icon && (
                  <span
                    className={cn(
                      "flex h-8 w-8 shrink-0 items-center justify-center rounded-[6px] border transition-colors duration-150",
                      isDark
                        ? isActive
                          ? "border-[rgba(181,207,132,0.35)] bg-[rgba(181,207,132,0.12)] text-[#B5CF84]"
                          : "border-[#262B30] bg-[#14171A] text-[#9CA3AF] group-hover:text-[#F5F5EF]"
                        : isActive
                          ? "border-[rgba(181,207,132,0.35)] bg-[rgba(181,207,132,0.14)] text-[#B5CF84]"
                          : "border-[#D9DDD4] bg-[#FFFFFF] text-[#3D453D]"
                    )}
                    aria-hidden="true"
                  >
                    {tab.icon}
                  </span>
                )}
                <div className="min-w-0">
                  {tab.tag && (
                    <span
                      className={cn(
                        "block text-[0.6875rem] font-semibold uppercase tracking-[0.1em]",
                        isDark
                          ? isActive
                            ? "text-[#B5CF84]"
                            : "text-[#9CA3AF]"
                          : isActive
                            ? "text-[#B5CF84]"
                            : "text-[#555F55]"
                      )}
                    >
                      {tab.tag}
                    </span>
                  )}
                  <span
                    className={cn(
                      "block text-[0.9375rem] font-semibold truncate",
                      isDark
                        ? isActive
                          ? "text-[#F5F5EF]"
                          : "text-[#C2C8BC] group-hover:text-[#F5F5EF]"
                        : isActive
                          ? "text-[#F5F5EF]"
                          : "text-[#101311]"
                    )}
                  >
                    {tab.label}
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </MotionConfig>
  );
}
