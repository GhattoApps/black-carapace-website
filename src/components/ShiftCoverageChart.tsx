"use client";

/**
 * Inspired by Bklit UI interactive bar chart architecture (ui.bklit.com)
 * Renders an illustrative 12-hour night shift telemetry chart with keyboard & hover inspection.
 */

import { motion, MotionConfig } from "motion/react";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface ShiftHourDatum {
  hour: string;
  verified: number;
  offlineSynced: number;
  signalNote?: string;
}

const SHIFT_HOURS: ShiftHourDatum[] = [
  { hour: "19:00", verified: 6, offlineSynced: 0 },
  { hour: "20:00", verified: 6, offlineSynced: 0 },
  { hour: "21:00", verified: 5, offlineSynced: 1, signalNote: "Brief mast dip near South Gate" },
  { hour: "22:00", verified: 4, offlineSynced: 2, signalNote: "Queued locally, synced at 22:19" },
  { hour: "23:00", verified: 6, offlineSynced: 0 },
  { hour: "00:00", verified: 5, offlineSynced: 1, signalNote: "North Ridge rain attenuation" },
  { hour: "01:00", verified: 6, offlineSynced: 0 },
  { hour: "02:00", verified: 3, offlineSynced: 3, signalNote: "3G outage — offline checks preserved" },
  { hour: "03:00", verified: 6, offlineSynced: 0 },
  { hour: "04:00", verified: 6, offlineSynced: 0 },
  { hour: "05:00", verified: 6, offlineSynced: 0 },
  { hour: "06:00", verified: 5, offlineSynced: 0, signalNote: "Morning shift handover" },
];

export function ShiftCoverageChart({
  compact = false,
  className,
}: {
  compact?: boolean;
  className?: string;
}) {
  const [hoveredIdx, setHoveredIdx] = useState<number>(3);
  const active = SHIFT_HOURS[hoveredIdx] ?? SHIFT_HOURS[0];
  const maxCheckpoints = 6;
  const trackPx = compact ? 114 : 156;

  return (
    <MotionConfig reducedMotion="user">
      <div
        style={{ colorScheme: "dark" }}
        className={cn(
          "rounded-[10px] border border-[#262B30] bg-[#0B0D0E] text-[#F3F4F6] overflow-hidden",
          compact ? "p-4 space-y-3" : "p-5 sm:p-6 space-y-4",
          className
        )}
      >
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#262B30] pb-3.5">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center rounded-sm border border-[rgba(181,207,132,0.38)] bg-[rgba(181,207,132,0.12)] px-2 py-0.5 text-[0.6875rem] font-semibold uppercase tracking-[0.1em] text-[#B5CF84]">
                Product preview
              </span>
              <span className="text-[0.75rem] text-[#9CA3AF]">
                Sample overnight shift log · Fictional data
              </span>
            </div>
            <h3
              className={cn(
                "mt-2 font-semibold text-[#F5F5EF]",
                compact ? "text-[0.95rem]" : "text-[1.125rem]"
              )}
            >
              Shift patrol checks &amp; offline sync reconciliation
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-[0.75rem] text-[#C2C8BC]">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-[2px] bg-[#B5CF84]" /> Synced live
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-[2px] bg-[#60A5FA]" /> Queued offline
            </span>
          </div>
        </div>

        {/* Active Hour Telemetry Strip */}
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-[6px] border border-[#262B30] bg-[#14171A] px-3.5 py-2.5 text-[0.8125rem]">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="bc-tabular font-semibold text-[#F5F5EF]">{active.hour} window</span>
            <span className="text-[#555F55]">·</span>
            <span className="bc-tabular text-[#B5CF84] font-medium">
              {active.verified} live
            </span>
            <span className="bc-tabular text-[#60A5FA] font-medium">
              {active.offlineSynced} offline-synced
            </span>
          </div>
          <span className="text-[0.75rem] text-[#C2C8BC]">
            {active.signalNote ?? "Continuous signal · Zero missing intervals"}
          </span>
        </div>

        {/* Bklit-style Interactive Stacked Bar Telemetry Chart */}
        <div className="relative pt-2">
          <div
            aria-hidden="true"
            style={{ height: trackPx }}
            className="pointer-events-none absolute inset-x-0 top-2 flex flex-col justify-between"
          >
            {[6, 4, 2, 0].map((tick) => (
              <div key={tick} className="flex items-center gap-2">
                <span className="w-4 text-right bc-tabular text-[0.625rem] text-[#6B7280]">
                  {tick}
                </span>
                <div className="h-px flex-1 border-t border-dashed border-[#262B30]" />
              </div>
            ))}
          </div>

          <div
            role="list"
            aria-label="Hourly night shift patrol checkpoints"
            className="relative z-10 grid grid-cols-12 items-end gap-1.5 sm:gap-2.5 pl-6"
          >
            {SHIFT_HOURS.map((datum, idx) => {
              const isActive = idx === hoveredIdx;
              const verifiedPx = Math.max(6, Math.round((datum.verified / maxCheckpoints) * trackPx));
              const offlinePx =
                datum.offlineSynced > 0
                  ? Math.max(6, Math.round((datum.offlineSynced / maxCheckpoints) * trackPx))
                  : 0;

              return (
                <div
                  key={datum.hour}
                  role="listitem"
                  className="flex flex-col items-center gap-1.5"
                >
                  <button
                    type="button"
                    onMouseEnter={() => setHoveredIdx(idx)}
                    onFocus={() => setHoveredIdx(idx)}
                    onClick={() => setHoveredIdx(idx)}
                    aria-label={`${datum.hour}: ${datum.verified} live check-ins, ${datum.offlineSynced} offline synced`}
                    style={{ height: trackPx }}
                    className={cn(
                      "group relative w-full rounded-t-[4px] px-1 sm:px-1.5 transition-colors outline-none flex flex-col justify-end",
                      "focus-visible:ring-1 focus-visible:ring-[#B5CF84]",
                      isActive ? "bg-white/[0.06]" : "hover:bg-white/[0.03]"
                    )}
                  >
                    <div className="w-full flex flex-col justify-end gap-[2px]">
                      {offlinePx > 0 && (
                        <motion.div
                          initial={{ scaleY: 0.2, opacity: 0.6 }}
                          animate={{ scaleY: 1, opacity: 1 }}
                          transition={{
                            duration: 0.35,
                            delay: idx * 0.015,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          style={{ height: offlinePx, transformOrigin: "bottom" }}
                          className={cn(
                            "bc-shift-bar w-full rounded-t-[3px] transition-colors",
                            isActive ? "bg-[#60A5FA]" : "bg-[#3B82F6]/80"
                          )}
                        />
                      )}
                      <motion.div
                        initial={{ scaleY: 0.2, opacity: 0.6 }}
                        animate={{ scaleY: 1, opacity: 1 }}
                        transition={{
                          duration: 0.38,
                          delay: idx * 0.015,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        style={{ height: verifiedPx, transformOrigin: "bottom" }}
                        className={cn(
                          "bc-shift-bar w-full rounded-[2px] transition-colors",
                          offlinePx === 0 && "rounded-t-[3px]",
                          isActive ? "bg-[#C5DC98]" : "bg-[#B5CF84]/85"
                        )}
                      />
                    </div>
                  </button>
                  <span
                    className={cn(
                      "bc-tabular text-[0.625rem] transition-colors",
                      idx % 2 === 0 || isActive ? "opacity-100" : "hidden sm:block opacity-75",
                      isActive ? "text-[#B5CF84] font-semibold" : "text-[#9CA3AF]"
                    )}
                  >
                    {datum.hour.slice(0, 2)}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </MotionConfig>
  );
}
