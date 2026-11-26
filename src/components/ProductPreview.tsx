import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, MapPin, Shield, Users, Eye } from "lucide-react";

type SurfaceKey = "guard" | "command" | "admin" | "resident";

interface SurfaceItem {
  id: SurfaceKey;
  label: string;
  surfaceTag: string;
  stageLabel: string;
  stageTone: "verified" | "active" | "planned";
  summary: string;
}

const SURFACES: SurfaceItem[] = [
  {
    id: "guard",
    label: "Black Carapace Guard",
    surfaceTag: "Mobile Field App",
    stageLabel: "Active development",
    stageTone: "active",
    summary:
      "Night-first duty workspace built for real field lighting, offline patrol sequencing, safety overrides and independent emergency access.",
  },
  {
    id: "command",
    label: "Black Carapace Command",
    surfaceTag: "Web Command Center",
    stageLabel: "Shell verified · Live feeds in development",
    stageTone: "active",
    summary:
      "Authorized Supervisor interface bringing estate boundaries, duty states, exception queues and operational history into one calm view.",
  },
  {
    id: "admin",
    label: "Estate & Organization",
    surfaceTag: "Multi-Tenant Workspace",
    stageLabel: "Foundation verified",
    stageTone: "verified",
    summary:
      "Separates durable residential estate records from contracted security service assignments, protecting continuity across provider transitions.",
  },
  {
    id: "resident",
    label: "Resident Visibility",
    surfaceTag: "Future Resident View",
    stageLabel: "Planned (Phase 4)",
    stageTone: "planned",
    summary:
      "Privacy-hardened, time-delayed broad-zone patrol summaries and honest incident tracking designed never to expose live guard positions.",
  },
];

export function ProductPreview() {
  const [active, setActive] = useState<SurfaceKey>("guard");
  const [prefersReduced, setPrefersReduced] = useState(false);

  useEffect(() => {
    setPrefersReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  const current = SURFACES.find((item) => item.id === active) ?? SURFACES[0];

  return (
    <div className="rounded-[10px] border border-[#262B30] bg-[#0B0D0E] text-[#F3F4F6] overflow-hidden shadow-[0_24px_60px_rgba(16,19,17,0.16)]">
      {/* Top Preview Chrome */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#262B30] bg-[#14171A] px-5 py-3.5">
        <div className="flex items-center gap-3">
          <span
            className="inline-flex items-center rounded-sm border border-[rgba(181,207,132,0.35)] bg-[rgba(181,207,132,0.1)] px-2.5 py-1 text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-[#B5CF84]"
          >
            Product preview
          </span>
          <span className="text-[0.8125rem] text-[#9CA3AF]">
            Illustrative interface aligned with MVP v1.1.1 specification
          </span>
        </div>
        <span className="text-[0.75rem] text-[#9CA3AF]">
          {current.stageLabel}
        </span>
      </div>

      {/* Surface Selector Tabs */}
      <div
        role="tablist"
        aria-label="Black Carapace platform surfaces"
        className="grid grid-cols-2 md:grid-cols-4 border-b border-[#262B30] bg-[#101311]"
      >
        {SURFACES.map((item, idx) => {
          const isSelected = item.id === active;
          return (
            <button
              key={item.id}
              role="tab"
              type="button"
              id={`tab-${item.id}`}
              aria-selected={isSelected}
              aria-controls={`panel-${item.id}`}
              onClick={() => setActive(item.id)}
              className={[
                "relative min-h-[54px] px-4 py-3 text-left transition-colors duration-150 border-r last:border-r-0 border-[#262B30]",
                idx < 2 ? "border-b md:border-b-0" : "",
                isSelected
                  ? "bg-[#14171A] text-[#F5F5EF]"
                  : "bg-[#101311] text-[#9CA3AF] hover:bg-[#14171A]/60 hover:text-[#F5F5EF]",
              ].join(" ")}
            >
              <span className="block text-[0.6875rem] uppercase tracking-[0.1em] text-[#9CA3AF]">
                {item.surfaceTag}
              </span>
              <span className="mt-0.5 block text-[0.875rem] font-medium">
                {item.label}
              </span>
              {isSelected && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-[2px] bg-[#B5CF84]"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Preview Body */}
      <div className="p-6 md:p-8 lg:p-10">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={current.id}
            role="tabpanel"
            id={`panel-${current.id}`}
            aria-labelledby={`tab-${current.id}`}
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={
              prefersReduced
                ? { opacity: 1 }
                : { opacity: 0, y: -4, transition: { duration: 0.11, ease: [0.7, 0, 0.84, 0] } }
            }
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
          >
            <div className="lg:col-span-5 space-y-5">
              <div className="inline-flex items-center gap-2 text-[0.75rem] font-medium text-[#B5CF84]">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-[#B5CF84]"
                />
                <span>{current.stageLabel}</span>
              </div>

              <h3 className="text-[1.375rem] md:text-[1.625rem] font-semibold text-[#F5F5EF] leading-snug">
                {current.label}
              </h3>

              <p className="text-[0.9375rem] leading-relaxed text-[#C2C8BC]">
                {current.summary}
              </p>

              <SurfaceHighlights active={current.id} />
            </div>

            <div className="lg:col-span-7">
              <SurfaceMock active={current.id} />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

function SurfaceHighlights({ active }: { active: SurfaceKey }) {
  const bullets: Record<SurfaceKey, string[]> = {
    guard: [
      "Assigned sector routes with local cryptographic event signing",
      "Night-first low-glare interface with one-tap Stealth / No-Flash override",
      "Independent emergency access outside the tactical vault lock",
    ],
    command: [
      "Estate boundary and Gate Anchor visibility in a split workspace",
      "Exception queues for missed drills, safety overrides and media reviews",
      "Immutable shift appraisal audit log with human-in-the-loop review",
    ],
    admin: [
      "Separate durable estate workspaces and security provider contracts",
      "Two-stage Guard onboarding with physical credential verification",
      "Authorized multi-estate switching for Supervisors and Chief Security Officers",
    ],
    resident: [
      "Delayed 15-minute broad-zone patrol summaries (never live GPS coordinates)",
      "Incident reporting with saved home pin or unit-label-only fallback",
      "Validated estate Gatehouse and Supervisor emergency speed-dials",
    ],
  };

  return (
    <ul className="space-y-2.5 pt-2 border-t border-[#262B30]">
      {bullets[active].map((line) => (
        <li key={line} className="flex items-start gap-2.5 text-[0.875rem] text-[#D9DDD4]">
          <Check size={16} className="mt-1 shrink-0 text-[#B5CF84]" aria-hidden="true" />
          <span>{line}</span>
        </li>
      ))}
    </ul>
  );
}

function SurfaceMock({ active }: { active: SurfaceKey }) {
  if (active === "guard") {
    return (
      <div className="rounded-[8px] border border-[#262B30] bg-[#14171A] p-5 md:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#262B30] pb-4">
          <div className="flex items-center gap-2.5">
            <Shield size={16} className="text-[#B5CF84]" aria-hidden="true" />
            <span className="text-[0.8125rem] font-medium text-[#F5F5EF]">
              Sector B Patrol — Illustrative Shift View
            </span>
          </div>
          <span className="bc-tabular rounded-sm border border-[#262B30] bg-[#1C2126] px-2.5 py-1 text-[0.75rem] text-[#C2C8BC]">
            Offline Queue · 2 signed
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-[6px] border border-[#262B30] bg-[#0B0D0E] p-4 space-y-2">
            <span className="text-[0.6875rem] uppercase tracking-[0.1em] text-[#9CA3AF]">
              Next Assigned Waypoint
            </span>
            <p className="text-[1rem] font-medium text-[#F5F5EF] m-0">
              East Perimeter Cul-de-sac
            </p>
            <p className="bc-tabular text-[0.8125rem] text-[#B5CF84] m-0">
              Window open · Night baseline cached
            </p>
          </div>

          <div className="rounded-[6px] border border-[#262B30] bg-[#0B0D0E] p-4 space-y-2">
            <span className="text-[0.6875rem] uppercase tracking-[0.1em] text-[#9CA3AF]">
              Field Safety Controls
            </span>
            <p className="text-[0.875rem] text-[#D9DDD4] m-0">
              Stealth / No-Flash · Safety Exit ready
            </p>
            <p className="text-[0.8125rem] text-[#9CA3AF] m-0">
              Independent SOS access available
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between rounded-[6px] border border-[rgba(239,68,68,0.35)] bg-[rgba(239,68,68,0.08)] px-4 py-3 text-[0.8125rem]">
          <span className="font-medium text-[#FCA5A5]">
            Emergency SOS Slide Track
          </span>
          <span className="text-[#D9DDD4]">Vault-independent</span>
        </div>
      </div>
    );
  }

  if (active === "command") {
    return (
      <div className="rounded-[8px] border border-[#262B30] bg-[#14171A] p-5 md:p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-[#262B30] pb-3.5">
          <span className="text-[0.8125rem] font-medium text-[#F5F5EF]">
            Web Command Split Layout — Illustrative Preview
          </span>
          <span className="text-[0.75rem] text-[#B5CF84]">aal2 MFA Required</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {/* Vector schematic of estate perimeter */}
          <div className="md:col-span-7 rounded-[6px] border border-[#262B30] bg-[#0B0D0E] p-4 flex flex-col justify-between min-h-[200px]">
            <div className="flex items-center justify-between text-[0.75rem] text-[#9CA3AF]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={13} className="text-[#B5CF84]" aria-hidden="true" />
                Estate Boundary Schematic
              </span>
              <span>Config Snapshot v4</span>
            </div>
            <svg
              viewBox="0 0 320 140"
              className="w-full h-32 my-2"
              aria-hidden="true"
            >
              <polygon
                points="32,26 276,18 294,108 54,124"
                fill="rgba(181,207,132,0.06)"
                stroke="#B5CF84"
                strokeWidth="1.25"
                strokeDasharray="4 4"
              />
              <circle cx="56" cy="118" r="5" fill="#B5CF84" />
              <text x="68" y="121" fill="#F5F5EF" fontSize="10" fontFamily="Inter, sans-serif">
                Main Gate Anchor
              </text>
              <circle cx="164" cy="40" r="4" fill="#3B82F6" />
              <text x="174" y="43" fill="#C2C8BC" fontSize="10" fontFamily="Inter, sans-serif">
                North Sector
              </text>
              <circle cx="258" cy="92" r="4" fill="#3B82F6" />
              <text x="192" y="95" fill="#C2C8BC" fontSize="10" fontFamily="Inter, sans-serif">
                East Gate
              </text>
            </svg>
            <div className="text-[0.75rem] text-[#9CA3AF]">
              Neutral status labels distinguish telemetry silence from misconduct.
            </div>
          </div>

          <div className="md:col-span-5 space-y-2.5">
            <div className="rounded-[6px] border border-[#262B30] bg-[#0B0D0E] p-3">
              <div className="text-[0.6875rem] uppercase tracking-[0.08em] text-[#9CA3AF]">
                Duty State
              </div>
              <div className="mt-1 text-[0.875rem] font-medium text-[#F5F5EF]">
                Gate Anchor Hold · Verified
              </div>
            </div>
            <div className="rounded-[6px] border border-[#262B30] bg-[#0B0D0E] p-3">
              <div className="text-[0.6875rem] uppercase tracking-[0.08em] text-[#9CA3AF]">
                Review Queue
              </div>
              <div className="mt-1 text-[0.875rem] font-medium text-[#F5F5EF]">
                1 Safety Override Pending Review
              </div>
            </div>
            <div className="rounded-[6px] border border-[#262B30] bg-[#0B0D0E] p-3">
              <div className="text-[0.6875rem] uppercase tracking-[0.08em] text-[#9CA3AF]">
                Evidence Log
              </div>
              <div className="mt-1 text-[0.875rem] font-medium text-[#F5F5EF]">
                Immutable Day/Night Baselines
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (active === "admin") {
    return (
      <div className="rounded-[8px] border border-[#262B30] bg-[#14171A] p-5 md:p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-[#262B30] pb-3.5">
          <span className="flex items-center gap-2 text-[0.8125rem] font-medium text-[#F5F5EF]">
            <Users size={15} className="text-[#B5CF84]" aria-hidden="true" />
            Estate &amp; Provider Separation — Foundation Preview
          </span>
          <span className="text-[0.75rem] text-[#B5CF84]">Locally Verified</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-[6px] border border-[#262B30] bg-[#0B0D0E] p-4 space-y-2">
            <div className="text-[0.6875rem] uppercase tracking-[0.1em] text-[#9CA3AF]">
              Durable Estate Workspace
            </div>
            <div className="text-[0.9375rem] font-medium text-[#F5F5EF]">
              Boundary, Waypoints &amp; Resident Roster
            </div>
            <p className="text-[0.8125rem] text-[#9CA3AF] m-0">
              Retained continuously by estate management even when security service contracts change.
            </p>
          </div>
          <div className="rounded-[6px] border border-[#262B30] bg-[#0B0D0E] p-4 space-y-2">
            <div className="text-[0.6875rem] uppercase tracking-[0.1em] text-[#9CA3AF]">
              Contracted Security Provider
            </div>
            <div className="text-[0.9375rem] font-medium text-[#F5F5EF]">
              Isolated Staff &amp; HR Appraisal Scope
            </div>
            <p className="text-[0.8125rem] text-[#9CA3AF] m-0">
              Single-active service assignments keep employee HR records strictly isolated between firms.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-[8px] border border-[#262B30] bg-[#14171A] p-5 md:p-6 space-y-4">
      <div className="flex items-center justify-between border-b border-[#262B30] pb-3.5">
        <span className="flex items-center gap-2 text-[0.8125rem] font-medium text-[#F5F5EF]">
          <Eye size={15} className="text-[#B5CF84]" aria-hidden="true" />
          Resident Safety Summary — Planned Phase 4 View
        </span>
        <span className="text-[0.75rem] text-[#9CA3AF]">Planned</span>
      </div>

      <div className="space-y-3">
        <div className="rounded-[6px] border border-[#262B30] bg-[#0B0D0E] p-4">
          <div className="flex items-center justify-between text-[0.8125rem]">
            <span className="font-medium text-[#F5F5EF]">North Sector</span>
            <span className="bc-tabular text-[#B5CF84]">Delayed &ge; 10 min window</span>
          </div>
          <p className="mt-1.5 text-[0.8125rem] text-[#9CA3AF] m-0">
            Coarse 15-minute patrol summary. Never exposes live guard locations, exact checkpoints or shift headcounts.
          </p>
        </div>

        <div className="rounded-[6px] border border-[#262B30] bg-[#0B0D0E] p-4">
          <div className="text-[0.8125rem] font-medium text-[#F5F5EF]">
            Honest Incident Acknowledgement
          </div>
          <p className="mt-1 text-[0.8125rem] text-[#9CA3AF] m-0">
            Supports saved home pin or unit-label-only submission with transparent escalation status to estate Supervisors.
          </p>
        </div>
      </div>
    </div>
  );
}
