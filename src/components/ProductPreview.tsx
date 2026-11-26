"use client";

import { useState } from "react";
import {
  Battery,
  Check,
  Eye,
  EyeOff,
  Lock,
  MapPin,
  Shield,
  Signal,
  Users,
  WifiOff,
} from "lucide-react";
import {
  CommandMapChart,
  PATROL_CHECKPOINTS,
  type CheckpointId,
} from "@/components/CommandMapChart";
import { FluidTabs, type FluidTabItem } from "@/components/ui/FluidTabs";
import { TransitionPanel } from "@/components/ui/TransitionPanel";
import { BorderTrail } from "@/components/ui/BorderTrail";
import SlideToConfirm from "@/components/ui/SlideToConfirm";

type SurfaceKey = "operations" | "admin" | "resident";

interface SurfaceItem {
  id: SurfaceKey;
  label: string;
  tag: string;
  stage: string;
  title: string;
  summary: string;
  highlights: string[];
}

const SURFACES: SurfaceItem[] = [
  {
    id: "operations",
    label: "Connected Operations",
    tag: "Guard + Command",
    stage: "In active development",
    title: "Field patrols and supervisor oversight in sync",
    summary:
      "Connect the low-glare Guard mobile app directly with the Supervisor web portal — so shifts, checkpoints, safety overrides and incident escalation share one clear timeline.",
    highlights: [
      "Assigned patrol routes with tamper-evident offline check-ins",
      "Low-glare night mode with one-tap no-flash and safety exit controls",
      "Emergency help rail stays unlocked even when the patrol app is locked",
    ],
  },
  {
    id: "admin",
    label: "Estate & Vendor Setup",
    tag: "Administration",
    stage: "Core foundation built",
    title: "Keep estate records even when vendors change",
    summary:
      "Separate your estate's permanent perimeter map, gatehouse standards and safety history from each contracted security company's private staff and HR files.",
    highlights: [
      "Durable estate workspaces owned by estate committees or managers",
      "Two-step guard verification before active site assignment",
      "Single sign-in across multiple estates for supervisors and security leads",
    ],
  },
  {
    id: "resident",
    label: "Resident Updates",
    tag: "Planned Next",
    stage: "Planned next",
    title: "Reassurance without exposing live guard locations",
    summary:
      "Give residents calm, 15-minute delayed zone patrol summaries and straightforward issue reporting — engineered never to reveal live guard routes or gatehouse staffing.",
    highlights: [
      "15-minute delayed zone summaries (never live guard GPS dots)",
      "Report issues by saved house address or unit number",
      "Verified estate gatehouse and duty supervisor speed-dials",
    ],
  },
];

const WORKSPACE_TABS: FluidTabItem<SurfaceKey>[] = [
  {
    id: "operations",
    label: "Connected Operations",
    tag: "Guard + Command",
    icon: <Shield size={16} />,
  },
  {
    id: "admin",
    label: "Estate & Vendor Setup",
    tag: "Administration",
    icon: <Users size={16} />,
  },
  {
    id: "resident",
    label: "Resident Updates",
    tag: "Planned Next",
    icon: <Eye size={16} />,
  },
];

export function ProductPreview() {
  const [active, setActive] = useState<SurfaceKey>("operations");
  const [mobileSplit, setMobileSplit] = useState<"guard" | "command">("command");
  const [selectedCheckpoint, setSelectedCheckpoint] = useState<CheckpointId>("central");
  const [noFlashEnabled, setNoFlashEnabled] = useState(true);
  const [safetyExitLogged, setSafetyExitLogged] = useState(false);

  const activeIndex = SURFACES.findIndex((item) => item.id === active);
  const current = SURFACES[activeIndex] ?? SURFACES[0];
  const activeCheckpoint =
    PATROL_CHECKPOINTS.find((cp) => cp.id === selectedCheckpoint) ?? PATROL_CHECKPOINTS[0];

  return (
    <div
      style={{ colorScheme: "dark" }}
      className="relative rounded-[12px] border border-[#262B30] bg-[#0B0D0E] text-[#F3F4F6] overflow-hidden shadow-[0_24px_60px_rgba(16,19,17,0.18)]"
    >
      <BorderTrail size={110} transition={{ repeat: Infinity, duration: 11, ease: "linear" }} />

      {/* Top Preview Chrome */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#262B30] bg-[#14171A] px-5 py-3.5">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center rounded-sm border border-[rgba(181,207,132,0.38)] bg-[rgba(181,207,132,0.12)] px-2.5 py-1 text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-[#B5CF84]">
            Product preview
          </span>
          <span className="text-[0.8125rem] text-[#C2C8BC]">
            Interactive preview · Illustrative sample estate
          </span>
        </div>
        <span className="text-[0.75rem] font-medium text-[#B5CF84] shrink-0">
          {current.stage}
        </span>
      </div>

      {/* Watermelon UI Fluid Tabs Navigation */}
      <div className="border-b border-[#262B30] bg-[#101311] p-3 sm:p-4">
        <FluidTabs
          tabs={WORKSPACE_TABS}
          activeId={active}
          onChange={setActive}
          ariaLabel="Black Carapace platform workspaces"
          layoutId="bc-platform-workspace-pill"
          theme="dark"
        />
      </div>

      {/* Preview Body */}
      <div className="p-5 sm:p-7 lg:p-8">
        <TransitionPanel
          activeIndex={activeIndex}
          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          variants={{
            enter: { opacity: 0, y: 6 },
            center: { opacity: 1, y: 0 },
            exit: { opacity: 0, y: -4 },
          }}
        >
          {SURFACES.map((surface) => (
            <div
              key={surface.id}
              role="tabpanel"
              id={`panel-${surface.id}`}
              tabIndex={0}
              aria-labelledby={`tab-${surface.id}`}
              className="space-y-6 outline-none"
            >
              {/* Context Strip */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start border-b border-[#262B30] pb-6">
                <div className="lg:col-span-6 space-y-2">
                  <h3 className="text-[1.25rem] sm:text-[1.45rem] font-semibold text-[#F5F5EF] leading-snug">
                    {surface.title}
                  </h3>
                  <p className="text-[0.9375rem] leading-relaxed text-[#C2C8BC] m-0">
                    {surface.summary}
                  </p>
                </div>
                <ul className="lg:col-span-6 grid grid-cols-1 gap-2 text-[0.875rem] text-[#D9DDD4] m-0 p-0 list-none">
                  {surface.highlights.map((line) => (
                    <li key={line} className="flex items-start gap-2.5">
                      <Check
                        size={16}
                        className="mt-1 shrink-0 text-[#B5CF84]"
                        aria-hidden="true"
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {surface.id === "operations" && (
                <div className="space-y-4">
                  {/* Mobile View Switcher (< lg) */}
                  <div className="flex lg:hidden items-center gap-2 rounded-[8px] border border-[#262B30] bg-[#14171A] p-1">
                    <button
                      type="button"
                      onClick={() => setMobileSplit("command")}
                      className={[
                        "flex-1 min-h-[44px] rounded-[6px] px-3 text-[0.8125rem] font-medium transition-colors duration-150",
                        mobileSplit === "command"
                          ? "bg-[#B5CF84] text-[#101311] font-semibold"
                          : "text-[#C2C8BC] hover:text-[#F5F5EF]",
                      ].join(" ")}
                    >
                      Supervisor Map
                    </button>
                    <button
                      type="button"
                      onClick={() => setMobileSplit("guard")}
                      className={[
                        "flex-1 min-h-[44px] rounded-[6px] px-3 text-[0.8125rem] font-medium transition-colors duration-150",
                        mobileSplit === "guard"
                          ? "bg-[#B5CF84] text-[#101311] font-semibold"
                          : "text-[#C2C8BC] hover:text-[#F5F5EF]",
                      ].join(" ")}
                    >
                      Guard Mobile App
                    </button>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                    {/* Left: Studio-Grade Obsidian Titanium Smartphone Hardware Mockup */}
                    <div
                      className={[
                        "lg:col-span-4 flex flex-col items-center justify-center",
                        mobileSplit === "guard" ? "flex" : "hidden lg:flex",
                      ].join(" ")}
                    >
                      <div className="relative w-full max-w-[310px] rounded-[42px] bg-gradient-to-b from-[#495249] via-[#242A26] to-[#1A1F1B] p-[2px] shadow-[0_26px_60px_rgba(0,0,0,0.65)]">
                        {/* Side Hardware Buttons (decorative) */}
                        <span
                          aria-hidden="true"
                          className="absolute -left-[3px] top-24 h-8 w-[2px] rounded-l bg-[#3D453D]"
                        />
                        <span
                          aria-hidden="true"
                          className="absolute -left-[3px] top-36 h-12 w-[2px] rounded-l bg-[#3D453D]"
                        />
                        <span
                          aria-hidden="true"
                          className="absolute -right-[3px] top-28 h-14 w-[2px] rounded-r bg-[#3D453D]"
                        />

                        {/* Inner Obsidian Bezel */}
                        <div className="relative rounded-[40px] bg-[#050607] p-2.5">
                          {/* OLED Display Surface */}
                          <div className="relative overflow-hidden rounded-[31px] border border-[#1E2326] bg-[#0B0D0E] px-4 pt-3 pb-2.5 space-y-3.5">
                            {/* Subtle top glass reflection */}
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-[linear-gradient(180deg,rgba(245,245,239,0.045)_0%,transparent_100%)]"
                            />

                            {/* Realistic Status Bar + Dynamic Island */}
                            <div className="relative flex items-center justify-between text-[0.6875rem] font-medium text-[#D9DDD4]">
                              <span className="bc-tabular font-semibold">22:14</span>
                              <div
                                aria-hidden="true"
                                className="mx-auto flex h-[22px] w-[90px] items-center justify-end rounded-full bg-[#020303] px-2.5 ring-1 ring-white/10"
                              >
                                <span className="h-2 w-2 rounded-full bg-[#1C2A3A] ring-1 ring-[#38BDF8]/25" />
                              </div>
                              <div className="flex items-center gap-1.5 text-[#9CA3AF]">
                                <Signal size={11} aria-hidden="true" />
                                <Battery size={13} aria-hidden="true" />
                              </div>
                            </div>

                            {/* App Header */}
                            <div className="flex items-center justify-between gap-2 border-b border-[#1E2428] pb-2.5">
                              <div className="flex items-center gap-2 min-w-0">
                                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-[6px] bg-[rgba(181,207,132,0.12)] text-[#B5CF84]">
                                  <Shield size={13} aria-hidden="true" />
                                </span>
                                <div className="min-w-0">
                                  <div className="text-[0.75rem] font-semibold text-[#F5F5EF] truncate">
                                    Black Carapace Guard
                                  </div>
                                  <div className="text-[0.625rem] text-[#9CA3AF]">
                                    Oakridge · Night Shift
                                  </div>
                                </div>
                              </div>
                              <span className="inline-flex items-center gap-1 rounded-full border border-[rgba(96,165,250,0.35)] bg-[rgba(96,165,250,0.1)] px-2 py-0.5 text-[0.625rem] font-medium text-[#93C5FD] shrink-0">
                                <WifiOff size={10} aria-hidden="true" />
                                <span className="bc-tabular">2 offline</span>
                              </span>
                            </div>

                            {/* Active Checkpoint Synced Card */}
                            <div className="rounded-[12px] border border-[#262B30] bg-[#14171A] p-3.5 space-y-2">
                              <div className="flex items-center justify-between gap-2 text-[0.6875rem]">
                                <span className="uppercase tracking-[0.09em] text-[#9CA3AF]">
                                  Selected Checkpoint
                                </span>
                                <span className="bc-tabular font-semibold text-[#B5CF84]">
                                  {activeCheckpoint.time}
                                </span>
                              </div>
                              <div className="text-[0.9375rem] font-semibold text-[#F5F5EF]">
                                {activeCheckpoint.label}
                              </div>
                              <p className="text-[0.75rem] leading-snug text-[#C2C8BC] m-0">
                                {activeCheckpoint.detail}
                              </p>
                            </div>

                            {/* Interactive Field Safety Controls */}
                            <div className="grid grid-cols-2 gap-2 text-[0.75rem]">
                              <button
                                type="button"
                                onClick={() => setNoFlashEnabled((v) => !v)}
                                className={[
                                  "rounded-[10px] border px-3 py-2.5 text-left transition-colors min-h-[58px]",
                                  noFlashEnabled
                                    ? "border-[rgba(181,207,132,0.42)] bg-[rgba(181,207,132,0.1)]"
                                    : "border-[#262B30] bg-[#14171A]",
                                ].join(" ")}
                              >
                                <div className="flex items-center justify-between gap-1 font-semibold text-[#F5F5EF]">
                                  <span>No-Flash</span>
                                  {noFlashEnabled ? (
                                    <EyeOff size={13} className="text-[#B5CF84]" aria-hidden="true" />
                                  ) : (
                                    <Eye size={13} className="text-[#9CA3AF]" aria-hidden="true" />
                                  )}
                                </div>
                                <div className="mt-0.5 text-[0.6875rem] text-[#B5CF84]">
                                  {noFlashEnabled ? "Low-glare on" : "Standby"}
                                </div>
                              </button>

                              <button
                                type="button"
                                onClick={() => setSafetyExitLogged((v) => !v)}
                                className={[
                                  "rounded-[10px] border px-3 py-2.5 text-left transition-colors min-h-[58px]",
                                  safetyExitLogged
                                    ? "border-[rgba(245,158,11,0.45)] bg-[rgba(245,158,11,0.1)]"
                                    : "border-[#262B30] bg-[#14171A]",
                                ].join(" ")}
                              >
                                <div className="font-semibold text-[#F5F5EF]">Safety Exit</div>
                                <div className="mt-0.5 text-[0.6875rem] text-[#C2C8BC]">
                                  {safetyExitLogged ? "Logged · Zero penalty" : "Tap to test override"}
                                </div>
                              </button>
                            </div>

                            {/* Real Kokonut UI Slide-to-Confirm Emergency Rail */}
                            <SlideToConfirm
                              label="Slide for Emergency Help"
                              confirmingLabel="Escalating alert"
                              doneLabel="Preview alert logged"
                              resetAfter={2400}
                            />

                            {/* Realistic Bottom Home Bar */}
                            <div className="pt-1 flex justify-center" aria-hidden="true">
                              <span className="h-1 w-24 rounded-full bg-[#3A4148]" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Right: Framed Desktop Command Window with Real Apache ECharts Patrol Map */}
                    <div
                      className={[
                        "lg:col-span-8",
                        mobileSplit === "command" ? "block" : "hidden lg:block",
                      ].join(" ")}
                    >
                      <div className="h-full rounded-[10px] border border-[#262B30] bg-[#14171A] overflow-hidden flex flex-col">
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#262B30] bg-[#101311] px-4 py-2.5 text-[0.75rem]">
                          <div className="flex items-center gap-2 text-[#F5F5EF] font-medium">
                            <MapPin size={14} className="text-[#B5CF84]" aria-hidden="true" />
                            <span>Supervisor Command · Oakridge Estate (Sample)</span>
                          </div>
                          <span className="text-[#B5CF84]">2-Step Login Protected</span>
                        </div>

                        <div className="p-4 sm:p-5 grid grid-cols-1 md:grid-cols-12 gap-4 flex-1 items-stretch">
                          <div className="md:col-span-7 flex flex-col justify-between gap-3">
                            <CommandMapChart
                              selectedId={selectedCheckpoint}
                              onSelect={setSelectedCheckpoint}
                            />

                            {/* Keyboard-accessible checkpoint selector pills */}
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                              {PATROL_CHECKPOINTS.map((cp) => {
                                const isSelected = cp.id === selectedCheckpoint;
                                return (
                                  <button
                                    key={cp.id}
                                    type="button"
                                    onClick={() => setSelectedCheckpoint(cp.id)}
                                    className={[
                                      "min-h-[36px] rounded-[5px] px-2 py-1 text-[0.6875rem] font-medium border transition-colors duration-150 truncate",
                                      isSelected
                                        ? "border-[#B5CF84] bg-[rgba(181,207,132,0.14)] text-[#B5CF84]"
                                        : "border-[#262B30] bg-[#0B0D0E] text-[#C2C8BC] hover:text-[#F5F5EF]",
                                    ].join(" ")}
                                  >
                                    {cp.shortLabel}
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          {/* Right Evidence Timeline Feed */}
                          <div className="md:col-span-5 flex flex-col justify-between gap-2">
                            {PATROL_CHECKPOINTS.map((cp) => {
                              const isSelected = cp.id === selectedCheckpoint;
                              return (
                                <button
                                  key={cp.id}
                                  type="button"
                                  onClick={() => setSelectedCheckpoint(cp.id)}
                                  className={[
                                    "w-full text-left rounded-[6px] border p-3 transition-colors duration-150",
                                    isSelected
                                      ? "border-[#B5CF84] bg-[#1C2126]"
                                      : "border-[#262B30] bg-[#0B0D0E] hover:border-[#3D453D]",
                                  ].join(" ")}
                                >
                                  <div className="flex flex-wrap items-center justify-between gap-2 text-[0.75rem]">
                                    <span className="bc-tabular font-semibold text-[#B5CF84]">
                                      {cp.time}
                                    </span>
                                    <span
                                      className={
                                        cp.statusTone === "offline"
                                          ? "text-[#93C5FD]"
                                          : cp.statusTone === "next"
                                            ? "text-[#FCD34D]"
                                            : "text-[#C2C8BC]"
                                      }
                                    >
                                      {cp.status}
                                    </span>
                                  </div>
                                  <div className="mt-0.5 text-[0.875rem] font-semibold text-[#F5F5EF]">
                                    {cp.label}
                                  </div>
                                  <p className="mt-0.5 text-[0.75rem] text-[#9CA3AF] m-0">
                                    {cp.detail}
                                  </p>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {surface.id === "admin" && (
                <div className="rounded-[8px] border border-[#262B30] bg-[#14171A] p-5 sm:p-6 space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#262B30] pb-3.5 text-[0.8125rem]">
                    <span className="inline-flex items-center gap-2 font-semibold text-[#F5F5EF]">
                      <Users size={15} className="text-[#B5CF84]" aria-hidden="true" />
                      Estate &amp; Security Provider Separation
                    </span>
                    <span className="text-[#B5CF84]">Core foundation built</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-11 gap-4 items-center">
                    <div className="md:col-span-5 rounded-[6px] border border-[#262B30] bg-[#0B0D0E] p-4 space-y-2">
                      <div className="text-[0.6875rem] uppercase tracking-[0.1em] text-[#B5CF84]">
                        Owned by Estate
                      </div>
                      <div className="text-[1rem] font-semibold text-[#F5F5EF]">
                        Estate Workspace
                      </div>
                      <p className="text-[0.8125rem] text-[#C2C8BC] m-0">
                        Perimeter boundaries, fixed gate posts, patrol checkpoints and historical
                        safety records stay with the estate across vendor changes.
                      </p>
                    </div>

                    <div className="md:col-span-1 flex flex-col items-center justify-center py-2 text-[#9CA3AF]">
                      <Lock size={16} className="text-[#B5CF84]" aria-hidden="true" />
                      <span className="mt-1 text-[0.6875rem] uppercase tracking-[0.08em] text-center">
                        Isolated
                      </span>
                    </div>

                    <div className="md:col-span-5 rounded-[6px] border border-[#262B30] bg-[#0B0D0E] p-4 space-y-2">
                      <div className="text-[0.6875rem] uppercase tracking-[0.1em] text-[#9CA3AF]">
                        Owned by Vendor
                      </div>
                      <div className="text-[1rem] font-semibold text-[#F5F5EF]">
                        Security Provider Scope
                      </div>
                      <p className="text-[0.8125rem] text-[#C2C8BC] m-0">
                        Each security company manages its own staff roster and employee review
                        records privately — never exposed to incoming or outgoing firms.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {surface.id === "resident" && (
                <div className="rounded-[8px] border border-[#262B30] bg-[#14171A] p-5 sm:p-6 space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#262B30] pb-3.5 text-[0.8125rem]">
                    <span className="inline-flex items-center gap-2 font-semibold text-[#F5F5EF]">
                      <Eye size={15} className="text-[#B5CF84]" aria-hidden="true" />
                      Resident Safety Updates · Privacy Filter
                    </span>
                    <span className="text-[#9CA3AF]">Planned next</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="rounded-[6px] border border-[#262B30] bg-[#0B0D0E] p-4 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-[0.875rem] font-semibold text-[#F5F5EF]">
                          North Sector Summary
                        </span>
                        <span className="bc-tabular text-[0.75rem] text-[#B5CF84]">
                          15-minute delay
                        </span>
                      </div>
                      <div className="rounded-[4px] border border-[#262B30] bg-[#14171A] p-3 text-[0.8125rem] space-y-1.5">
                        <div className="flex items-center justify-between text-[#9CA3AF]">
                          <span>Live guard GPS positions</span>
                          <span className="text-[#FCA5A5]">Hidden</span>
                        </div>
                        <div className="flex items-center justify-between text-[#D9DDD4]">
                          <span>Delayed zone patrol summary</span>
                          <span className="text-[#B5CF84]">Shown</span>
                        </div>
                      </div>
                      <p className="text-[0.8125rem] text-[#9CA3AF] m-0">
                        Gives residents assurance without creating an insider security risk.
                      </p>
                    </div>

                    <div className="rounded-[6px] border border-[#262B30] bg-[#0B0D0E] p-4 space-y-2.5">
                      <div className="text-[0.875rem] font-semibold text-[#F5F5EF]">
                        Honest Incident Updates
                      </div>
                      <p className="text-[0.8125rem] text-[#C2C8BC] m-0">
                        Residents can report an issue by saved house address or unit number and
                        follow clear status updates from received to supervisor confirmation.
                      </p>
                      <div className="pt-2 border-t border-[#262B30] text-[0.75rem] text-[#9CA3AF]">
                        Includes verified gatehouse and duty supervisor speed-dials.
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </TransitionPanel>
      </div>
    </div>
  );
}
