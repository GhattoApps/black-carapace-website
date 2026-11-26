import { type KeyboardEvent, useRef, useState } from "react";
import { Check, Eye, Lock, MapPin, Shield, Users } from "lucide-react";

type SurfaceKey = "operations" | "admin" | "resident";
type CheckpointId = "gate" | "north" | "east";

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

const CHECKPOINTS: Array<{
  id: CheckpointId;
  label: string;
  shortLabel: string;
  time: string;
  status: string;
  detail: string;
  cx: number;
  cy: number;
  labelX: number;
  labelY: number;
  anchor?: "start" | "middle" | "end";
}> = [
  {
    id: "gate",
    label: "Main Gate Post",
    shortLabel: "Main Gate",
    time: "21:50",
    status: "Confirmed on post",
    detail: "No-flash check logged discreetly at dusk",
    cx: 86,
    cy: 186,
    labelX: 100,
    labelY: 190,
    anchor: "start",
  },
  {
    id: "north",
    label: "North Ridge",
    shortLabel: "North Ridge",
    time: "22:08",
    status: "Synced",
    detail: "Patrol photo and timestamp verified",
    cx: 212,
    cy: 72,
    labelX: 212,
    labelY: 54,
    anchor: "middle",
  },
  {
    id: "east",
    label: "East Cul-de-sac",
    shortLabel: "East Cul-de-sac",
    time: "22:14",
    status: "Saved offline",
    detail: "Queued safely on device during weak signal",
    cx: 356,
    cy: 146,
    labelX: 356,
    labelY: 124,
    anchor: "middle",
  },
];

export function ProductPreview() {
  const [active, setActive] = useState<SurfaceKey>("operations");
  const [mobileSplit, setMobileSplit] = useState<"guard" | "command">("command");
  const [selectedCheckpoint, setSelectedCheckpoint] = useState<CheckpointId>("east");
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const current = SURFACES.find((item) => item.id === active) ?? SURFACES[0];

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, idx: number) {
    let nextIdx: number | null = null;
    if (event.key === "ArrowRight") nextIdx = (idx + 1) % SURFACES.length;
    else if (event.key === "ArrowLeft") nextIdx = (idx - 1 + SURFACES.length) % SURFACES.length;
    else if (event.key === "Home") nextIdx = 0;
    else if (event.key === "End") nextIdx = SURFACES.length - 1;

    if (nextIdx !== null) {
      event.preventDefault();
      const target = SURFACES[nextIdx];
      setActive(target.id);
      tabRefs.current[nextIdx]?.focus();
    }
  }

  return (
    <div
      style={{ colorScheme: "dark" }}
      className="rounded-[10px] border border-[#262B30] bg-[#0B0D0E] text-[#F3F4F6] overflow-hidden shadow-[0_24px_60px_rgba(16,19,17,0.16)]"
    >
      {/* Top Preview Chrome */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#262B30] bg-[#14171A] px-5 py-3.5">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center rounded-sm border border-[rgba(181,207,132,0.38)] bg-[rgba(181,207,132,0.12)] px-2.5 py-1 text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-[#B5CF84]">
            Product preview
          </span>
          <span className="text-[0.8125rem] text-[#C2C8BC]">
            Illustrative sample estate · Fictional data
          </span>
        </div>
        <span className="text-[0.75rem] font-medium text-[#B5CF84] shrink-0">
          {current.stage}
        </span>
      </div>

      {/* Accessible Tab Strip */}
      <div
        role="tablist"
        aria-label="Black Carapace platform workspaces"
        className="grid grid-cols-1 sm:grid-cols-3 border-b border-[#262B30] bg-[#101311]"
      >
        {SURFACES.map((item, idx) => {
          const isSelected = item.id === active;
          return (
            <button
              key={item.id}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              role="tab"
              type="button"
              id={`tab-${item.id}`}
              tabIndex={isSelected ? 0 : -1}
              aria-selected={isSelected}
              aria-controls={`panel-${item.id}`}
              onClick={() => setActive(item.id)}
              onKeyDown={(e) => handleTabKeyDown(e, idx)}
              className={[
                "relative min-h-[54px] px-5 py-3 text-left transition-colors duration-150 border-b sm:border-b-0 sm:border-r last:border-b-0 last:sm:border-r-0 border-[#262B30]",
                isSelected
                  ? "bg-[#14171A] text-[#F5F5EF]"
                  : "bg-[#101311] text-[#9CA3AF] hover:bg-[#14171A]/60 hover:text-[#F5F5EF]",
              ].join(" ")}
            >
              <span className="block text-[0.6875rem] uppercase tracking-[0.1em] text-[#9CA3AF]">
                {item.tag}
              </span>
              <span className="mt-0.5 block text-[0.9375rem] font-medium">{item.label}</span>
              {isSelected && (
                <span
                  aria-hidden="true"
                  className="hidden sm:block absolute inset-x-0 bottom-0 h-[2px] bg-[#B5CF84]"
                />
              )}
              {isSelected && (
                <span
                  aria-hidden="true"
                  className="sm:hidden absolute inset-y-0 left-0 w-[3px] bg-[#B5CF84]"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Preview Body with Stable Min Height */}
      <div className="p-5 sm:p-7 lg:p-9 min-h-[460px]">
        <div
          key={current.id}
          role="tabpanel"
          id={`panel-${current.id}`}
          tabIndex={0}
          aria-labelledby={`tab-${current.id}`}
          className="bc-panel-enter space-y-7 outline-none"
        >
          {/* Context Strip */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start border-b border-[#262B30] pb-6">
            <div className="lg:col-span-6 space-y-2">
              <h3 className="text-[1.25rem] sm:text-[1.5rem] font-semibold text-[#F5F5EF] leading-snug">
                {current.title}
              </h3>
              <p className="text-[0.9375rem] leading-relaxed text-[#C2C8BC] m-0">
                {current.summary}
              </p>
            </div>
            <ul className="lg:col-span-6 grid grid-cols-1 gap-2 text-[0.875rem] text-[#D9DDD4] m-0 p-0 list-none">
              {current.highlights.map((line) => (
                <li key={line} className="flex items-start gap-2.5">
                  <Check size={16} className="mt-1 shrink-0 text-[#B5CF84]" aria-hidden="true" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          {current.id === "operations" && (
            <div className="space-y-4">
              {/* Mobile View Switcher (< lg) so neither Guard Phone nor Command Map shrinks */}
              <div className="flex lg:hidden items-center gap-2 rounded-[6px] border border-[#262B30] bg-[#14171A] p-1">
                <button
                  type="button"
                  onClick={() => setMobileSplit("command")}
                  className={[
                    "flex-1 min-h-[44px] rounded-[4px] px-3 text-[0.8125rem] font-medium transition-colors duration-150",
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
                    "flex-1 min-h-[44px] rounded-[4px] px-3 text-[0.8125rem] font-medium transition-colors duration-150",
                    mobileSplit === "guard"
                      ? "bg-[#B5CF84] text-[#101311] font-semibold"
                      : "text-[#C2C8BC] hover:text-[#F5F5EF]",
                  ].join(" ")}
                >
                  Guard Mobile App
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                {/* Left: Framed Mobile Guard Handset */}
                <div
                  className={[
                    "lg:col-span-4 flex flex-col items-center justify-center",
                    mobileSplit === "guard" ? "flex" : "hidden lg:flex",
                  ].join(" ")}
                >
                  <div className="w-full max-w-[300px] rounded-[26px] border-2 border-[#2C333A] bg-[#0B0D0E] p-4 shadow-[0_14px_40px_rgba(0,0,0,0.45)] space-y-3.5">
                    <div className="mx-auto h-1 w-12 rounded-full bg-[#262B30]" aria-hidden="true" />

                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#262B30] pb-3">
                      <div className="flex items-center gap-2">
                        <Shield size={15} className="text-[#B5CF84]" aria-hidden="true" />
                        <span className="text-[0.8125rem] font-semibold text-[#F5F5EF]">
                          Guard App · Sector B
                        </span>
                      </div>
                      <span className="bc-tabular rounded-sm border border-[#262B30] bg-[#14171A] px-2 py-0.5 text-[0.6875rem] text-[#C2C8BC]">
                        Offline · 2 saved
                      </span>
                    </div>

                    <div className="rounded-[8px] border border-[#262B30] bg-[#14171A] p-3.5 space-y-2">
                      <span className="block text-[0.6875rem] uppercase tracking-[0.1em] text-[#9CA3AF]">
                        Next Checkpoint
                      </span>
                      <div className="text-[0.9375rem] font-semibold text-[#F5F5EF]">
                        East Cul-de-sac
                      </div>
                      <div className="bc-tabular text-[0.75rem] text-[#B5CF84]">
                        Window 22:10–22:25 · Night view ready
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5 text-[0.75rem]">
                      <div className="rounded-[6px] border border-[rgba(181,207,132,0.35)] bg-[rgba(181,207,132,0.08)] px-3 py-2.5">
                        <div className="font-semibold text-[#B5CF84]">No-Flash Mode</div>
                        <div className="text-[#C2C8BC]">Active</div>
                      </div>
                      <div className="rounded-[6px] border border-[#262B30] bg-[#14171A] px-3 py-2.5">
                        <div className="font-semibold text-[#F5F5EF]">Safety Exit</div>
                        <div className="text-[#9CA3AF]">No penalty</div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-2 rounded-[8px] border border-[rgba(239,68,68,0.4)] bg-[rgba(239,68,68,0.1)] px-3.5 py-2.5 text-[0.75rem]">
                      <span className="font-semibold text-[#FCA5A5]">
                        Slide for Emergency Help
                      </span>
                      <span className="text-[#D9DDD4] shrink-0">Unlocked</span>
                    </div>
                  </div>
                </div>

                {/* Right: Framed Desktop Command Window */}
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
                      {/* Architectural SVG Estate Map */}
                      <div className="md:col-span-7 rounded-[8px] border border-[#262B30] bg-[#0B0D0E] p-3.5 flex flex-col justify-between">
                        <div className="flex items-center justify-between gap-2 text-[0.75rem] text-[#9CA3AF] mb-2">
                          <span>Estate Perimeter &amp; Patrol Path</span>
                          <span className="text-[#C2C8BC]">Click a checkpoint</span>
                        </div>

                        <svg
                          viewBox="0 0 440 240"
                          className="w-full h-auto"
                          role="img"
                          aria-label="Illustrative estate perimeter diagram showing Main Gate Post, North Ridge, and East Cul-de-sac checkpoints"
                        >
                          {/* Subtle architectural road grid */}
                          <line x1="20" y1="130" x2="420" y2="130" stroke="#1C2126" strokeWidth="1" />
                          <line x1="212" y1="20" x2="212" y2="225" stroke="#1C2126" strokeWidth="1" />
                          <rect x="128" y="100" width="66" height="24" rx="3" fill="#14171A" stroke="#262B30" />
                          <rect x="230" y="96" width="66" height="24" rx="3" fill="#14171A" stroke="#262B30" />

                          {/* Perimeter boundary */}
                          <polygon
                            points="48,194 126,34 388,48 402,178 184,218"
                            fill="rgba(181,207,132,0.04)"
                            stroke="rgba(181,207,132,0.42)"
                            strokeWidth="1.5"
                            strokeDasharray="5 5"
                          />

                          {/* One-shot animated illustrative patrol route */}
                          <polyline
                            points="86,186 212,72 356,146"
                            fill="none"
                            stroke="#B5CF84"
                            strokeWidth="2.25"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            pathLength={100}
                            className="bc-patrol-route"
                          />

                          {/* Scheduled next leg */}
                          <line
                            x1="356"
                            y1="146"
                            x2="206"
                            y2="196"
                            stroke="#3B82F6"
                            strokeWidth="1.5"
                            strokeDasharray="4 4"
                          />

                          <g className="bc-waypoint-node">
                            <circle cx="206" cy="196" r="4.5" fill="#1C2126" stroke="#6B7280" strokeWidth="1.5" />
                            <text
                              x="206"
                              y="182"
                              textAnchor="middle"
                              fill="#9CA3AF"
                              fontSize="11.5"
                              fontFamily="var(--font-sans)"
                            >
                              South Wall (Next)
                            </text>
                          </g>

                          {CHECKPOINTS.map((cp, idx) => {
                            const isSelected = cp.id === selectedCheckpoint;
                            return (
                              <g
                                key={cp.id}
                                className="bc-waypoint-node cursor-pointer"
                                style={{ animationDelay: `${idx * 80}ms` }}
                                onClick={() => setSelectedCheckpoint(cp.id)}
                              >
                                {isSelected && (
                                  <circle
                                    cx={cp.cx}
                                    cy={cp.cy}
                                    r="13"
                                    fill="rgba(181,207,132,0.16)"
                                    stroke="#B5CF84"
                                    strokeWidth="1.25"
                                  />
                                )}
                                <circle
                                  cx={cp.cx}
                                  cy={cp.cy}
                                  r="6.5"
                                  fill={cp.id === "east" ? "#3B82F6" : "#B5CF84"}
                                  stroke="#0B0D0E"
                                  strokeWidth="2"
                                />
                                <text
                                  x={cp.labelX}
                                  y={cp.labelY}
                                  textAnchor={cp.anchor ?? "start"}
                                  fill={isSelected ? "#F5F5EF" : "#C2C8BC"}
                                  fontSize="12"
                                  fontWeight={isSelected ? "600" : "500"}
                                  fontFamily="var(--font-sans)"
                                >
                                  {cp.shortLabel}
                                </text>
                              </g>
                            );
                          })}
                        </svg>

                        {/* Keyboard-accessible checkpoint buttons */}
                        <div className="mt-2 pt-2 border-t border-[#262B30] flex flex-wrap gap-2">
                          {CHECKPOINTS.map((cp) => {
                            const isSelected = cp.id === selectedCheckpoint;
                            return (
                              <button
                                key={cp.id}
                                type="button"
                                onClick={() => setSelectedCheckpoint(cp.id)}
                                className={[
                                  "min-h-[34px] rounded-sm px-2.5 py-1 text-[0.75rem] font-medium border transition-colors duration-150",
                                  isSelected
                                    ? "border-[#B5CF84] bg-[rgba(181,207,132,0.14)] text-[#B5CF84]"
                                    : "border-[#262B30] bg-[#14171A] text-[#C2C8BC] hover:text-[#F5F5EF]",
                                ].join(" ")}
                              >
                                {cp.shortLabel}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Right Evidence Feed */}
                      <div className="md:col-span-5 flex flex-col justify-between space-y-2.5">
                        {CHECKPOINTS.map((cp) => {
                          const isSelected = cp.id === selectedCheckpoint;
                          return (
                            <button
                              key={cp.id}
                              type="button"
                              onClick={() => setSelectedCheckpoint(cp.id)}
                              className={[
                                "w-full text-left rounded-[6px] border p-3.5 transition-colors duration-150",
                                isSelected
                                  ? "border-[#B5CF84] bg-[#1C2126]"
                                  : "border-[#262B30] bg-[#0B0D0E] hover:border-[#3D453D]",
                              ].join(" ")}
                            >
                              <div className="flex flex-wrap items-center justify-between gap-2 text-[0.75rem]">
                                <span className="bc-tabular font-semibold text-[#B5CF84]">
                                  {cp.time}
                                </span>
                                <span className="text-[#C2C8BC]">{cp.status}</span>
                              </div>
                              <div className="mt-1 text-[0.875rem] font-semibold text-[#F5F5EF]">
                                {cp.label}
                              </div>
                              <p className="mt-0.5 text-[0.75rem] text-[#9CA3AF] m-0">
                                {cp.detail}
                              </p>
                            </button>
                          );
                        })}
                        <div className="text-[0.75rem] text-[#9CA3AF] pt-1">
                          Poor mobile signal is labeled clearly rather than blamed on guards.
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {current.id === "admin" && (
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
                    Perimeter boundaries, fixed gate posts, patrol checkpoints and historical safety records stay with the estate across vendor changes.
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
                    Each security company manages its own staff roster and employee review records privately — never exposed to incoming or outgoing firms.
                  </p>
                </div>
              </div>
            </div>
          )}

          {current.id === "resident" && (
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
                    Residents can report an issue by saved house address or unit number and follow clear status updates from received to supervisor confirmation.
                  </p>
                  <div className="pt-2 border-t border-[#262B30] text-[0.75rem] text-[#9CA3AF]">
                    Includes verified gatehouse and duty supervisor speed-dials.
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
