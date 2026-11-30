"use client";

import { type PointerEvent, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  Battery,
  Check,
  Clock,
  Eye,
  EyeOff,
  MapPin,
  Shield,
  Signal,
  WifiOff,
} from "lucide-react";

type PhoneCheckpointId = "gate" | "north" | "central";
type PhoneTabId = "patrol" | "map" | "logs";

const PHONE_CHECKPOINTS: Array<{
  id: PhoneCheckpointId;
  short: string;
  title: string;
  sector: string;
  time: string;
  status: string;
  note: string;
  x: number;
  y: number;
}> = [
  {
    id: "gate",
    short: "Main Gate",
    title: "Main Gate Post",
    sector: "Gatehouse A",
    time: "21:50",
    status: "Verified handover",
    note: "Handover verified. Boom barrier and visitor log checked at dusk.",
    x: 42,
    y: 122,
  },
  {
    id: "north",
    short: "North Ridge",
    title: "North Ridge",
    sector: "North Sector",
    time: "22:08",
    status: "Private photo saved",
    note: "Perimeter intact. Private in-app photo saved for morning review.",
    x: 146,
    y: 44,
  },
  {
    id: "central",
    short: "Central Jct",
    title: "Central Junction",
    sector: "Sector B",
    time: "22:14",
    status: "Offline sync in dev",
    note: "Weak signal zone — check-in queued locally (offline syncing in dev).",
    x: 242,
    y: 108,
  },
];

export function MobileAppExpandSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const shellRef = useRef<HTMLDivElement>(null);
  const lastHiddenRef = useRef(false);

  const [activeTab, setActiveTab] = useState<PhoneTabId>("patrol");
  const [selectedCp, setSelectedCp] = useState<PhoneCheckpointId>("north");
  const [noFlash, setNoFlash] = useState(true);
  const [loggedMap, setLoggedMap] = useState<Record<PhoneCheckpointId, boolean>>({
    gate: true,
    north: false,
    central: false,
  });
  const [tilt, setTilt] = useState<{ rx: number; ry: number }>({ rx: 0, ry: 0 });

  useEffect(() => {
    const section = sectionRef.current;
    const shell = shellRef.current;
    if (!section || !shell) return;

    const reduceMotion =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const vw = window.innerWidth || 1200;

      if (reduceMotion) {
        shell.style.clipPath = "inset(0px 0px 0px 0px round 0px)";
      } else {
        const startY = vh * 0.92;
        const endY = vh * 0.18;
        const raw = (startY - rect.top) / Math.max(1, startY - endY);
        const progress = Math.min(1, Math.max(0, raw));
        const eased = 1 - Math.pow(1 - progress, 3);
        const maxInset = Math.min(56, vw * 0.06);
        const insetX = (1 - eased) * maxInset;
        const radius = (1 - eased) * 32;
        shell.style.clipPath = `inset(0px ${insetX.toFixed(1)}px 0px ${insetX.toFixed(1)}px round ${radius.toFixed(1)}px)`;
      }

      const shouldHide = rect.top <= 90 && rect.bottom >= 160;
      if (shouldHide !== lastHiddenRef.current) {
        lastHiddenRef.current = shouldHide;
        window.dispatchEvent(new CustomEvent("bc:header-hidden", { detail: shouldHide }));
      }
    };

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (lastHiddenRef.current) {
        lastHiddenRef.current = false;
        window.dispatchEvent(new CustomEvent("bc:header-hidden", { detail: false }));
      }
    };
  }, []);

  const handlePhonePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-ny * 8).toFixed(2)),
      ry: Number((nx * 10).toFixed(2)),
    });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  const activeCp =
    PHONE_CHECKPOINTS.find((cp) => cp.id === selectedCp) ?? PHONE_CHECKPOINTS[0];
  const isLogged = loggedMap[activeCp.id];

  return (
    <section
      ref={sectionRef}
      id="mobile-app"
      aria-labelledby="mobile-app-heading"
      className="relative bg-[#FFFFFF] text-[#F5F5EF]"
    >
      {/* Scroll-expanding track: overflow-x: clip preserves position: sticky */}
      <div
        ref={shellRef}
        className="relative bg-[#050607] lg:min-h-[155svh]"
        style={{ overflowX: "clip" }}
      >
        <div
          className="lg:sticky lg:top-0 min-h-[100svh] flex items-center py-20 sm:py-24"
          style={{
            backgroundImage:
              "radial-gradient(circle at 68% 48%, rgba(181, 207, 132, 0.12), transparent 55%)",
          }}
        >
          <div className="bc-container relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left: App Copy & iPhone / Android Download Buttons */}
            <div className="lg:col-span-6 space-y-6">
              <div className="text-[0.875rem] font-medium text-[#B5CF84]">
                Black Carapace Guard · Mobile application
              </div>

              <h2
                id="mobile-app-heading"
                className="text-[2.15rem] sm:text-[3.1rem] lg:text-[3.5rem] font-semibold leading-[1.06] tracking-[-0.035em] text-[#F5F5EF]"
              >
                Carry the entire shift in your hand.
              </h2>

              <p className="max-w-[52ch] text-[1rem] sm:text-[1.125rem] leading-relaxed text-[#B8BEB5] m-0">
                Guards clock into assigned posts, review patrol routes on a low-glare map, and
                keep site photos private inside the app — with offline syncing and emergency
                escalation in active development.
              </p>

              {/* Download for iPhone & Android */}
              <div className="pt-2 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3.5">
                <Link
                  to="/contact?platform=ios"
                  className="inline-flex min-h-[54px] items-center justify-center sm:justify-start gap-3.5 rounded-full bg-[#F5F5EF] px-6 py-2.5 text-[#09090B] hover:bg-[#FFFFFF] transition-colors duration-150 shadow-[0_12px_32px_-12px_rgba(245,245,239,0.45)]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    width="20"
                    height="20"
                    fill="currentColor"
                    aria-hidden="true"
                    className="shrink-0"
                  >
                    <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z" />
                  </svg>
                  <span className="text-left leading-tight">
                    <span className="block text-[0.6875rem] font-medium text-[#3D453D]">
                      Download for
                    </span>
                    <span className="block text-[0.9375rem] font-semibold">iPhone (iOS)</span>
                  </span>
                </Link>

                <Link
                  to="/contact?platform=android"
                  className="inline-flex min-h-[54px] items-center justify-center sm:justify-start gap-3.5 rounded-full border border-white/[0.2] bg-white/[0.06] px-6 py-2.5 text-[#F5F5EF] hover:bg-white/[0.11] hover:border-white/[0.34] transition-colors duration-150"
                >
                  <svg
                    viewBox="0 0 24 24"
                    width="20"
                    height="20"
                    fill="currentColor"
                    aria-hidden="true"
                    className="shrink-0 text-[#B5CF84]"
                  >
                    <path d="M17.523 15.341a.999.999 0 1 1 0-1.998.999.999 0 0 1 0 1.998m-11.046 0a.999.999 0 1 1 0-1.998.999.999 0 0 1 0 1.998m11.405-6.02l1.997-3.46a.416.416 0 0 0-.152-.567.416.416 0 0 0-.568.152L17.136 8.95c-1.565-.714-3.298-1.113-5.136-1.113-1.838 0-3.571.399-5.136 1.113L4.841 5.446a.416.416 0 0 0-.568-.152.416.416 0 0 0-.152.567l1.997 3.46C2.688 11.186.343 14.658 0 18.761h24c-.343-4.103-2.688-7.575-6.118-9.44z" />
                  </svg>
                  <span className="text-left leading-tight">
                    <span className="block text-[0.6875rem] font-medium text-[#B8BEB5]">
                      Download for
                    </span>
                    <span className="block text-[0.9375rem] font-semibold">Android</span>
                  </span>
                </Link>
              </div>

              <p className="text-[0.8125rem] text-[#8D948B] m-0">
                Early-access pilot builds for iOS and Android are distributed through pilot
                onboarding.
              </p>
            </div>

            {/* Right: Enlarged Life-Size Interactive 3D Titanium Smartphone */}
            <div className="lg:col-span-6 flex flex-col items-center justify-center">
              <div
                onPointerMove={handlePhonePointerMove}
                onPointerLeave={resetTilt}
                className="w-full max-w-[340px] sm:max-w-[390px] mx-auto"
                style={{ perspective: "1200px" }}
              >
                <div
                  className="relative rounded-[52px] bg-gradient-to-b from-[#4F584F] via-[#222723] to-[#111412] p-[3.5px] shadow-[0_40px_100px_-16px_rgba(0,0,0,0.94)] transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  style={{
                    transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                    transformStyle: "preserve-3d",
                  }}
                >
                  {/* Machined Side Hardware Buttons */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-[4px] top-28 h-9 w-[2.5px] rounded-l bg-[#3D453D]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute -left-[4px] top-42 h-14 w-[2.5px] rounded-l bg-[#3D453D]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute -right-[4px] top-32 h-16 w-[2.5px] rounded-r bg-[#3D453D]"
                  />

                  <div className="relative rounded-[48px] bg-[#040505] p-3">
                    <div className="relative overflow-hidden rounded-[37px] border border-[#1E2326] bg-[#0B0D0E] px-4 sm:px-5 pt-3.5 pb-3 min-h-[590px] sm:min-h-[630px] flex flex-col justify-between gap-3">
                      <div className="space-y-3.5">
                        {/* Status Bar + Dynamic Island */}
                        <div className="flex items-center justify-between text-[0.75rem] font-medium text-[#D9DDD4]">
                          <span className="bc-tabular font-semibold">22:14</span>
                          <div
                            aria-hidden="true"
                            className="mx-auto flex h-[24px] w-[98px] items-center justify-end rounded-full bg-[#020303] px-3 ring-1 ring-white/10"
                          >
                            <span className="h-2.5 w-2.5 rounded-full bg-[#1C2A3A]" />
                          </div>
                          <div className="flex items-center gap-1.5 text-[#9CA3AF]">
                            <Signal size={12} aria-hidden="true" />
                            <Battery size={14} aria-hidden="true" />
                          </div>
                        </div>

                        {/* Guard App Header */}
                        <div className="flex items-center justify-between gap-2 border-b border-white/[0.08] pb-3">
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[7px] bg-[#B5CF84]/15 text-[#B5CF84]">
                              <Shield size={14} aria-hidden="true" />
                            </span>
                            <div className="min-w-0">
                              <div className="text-[0.8125rem] font-semibold text-[#F5F5EF] leading-tight">
                                Guard App
                              </div>
                              <div className="text-[0.6875rem] text-[#8D948B] truncate">
                                Oakridge · Night shift
                              </div>
                            </div>
                          </div>
                          <span className="inline-flex items-center gap-1 rounded-full border border-white/[0.12] bg-white/[0.04] px-2.5 py-0.5 text-[0.6875rem] font-medium text-[#93C5FD] shrink-0">
                            <WifiOff size={10} aria-hidden="true" />
                            <span>Sync in dev</span>
                          </span>
                        </div>

                        {/* TAB 1: PATROL SCREEN */}
                        {activeTab === "patrol" && (
                          <div className="space-y-3.5">
                            <div
                              role="group"
                              aria-label="Interactive phone checkpoint selector"
                              className="grid grid-cols-3 gap-1.5"
                            >
                              {PHONE_CHECKPOINTS.map((cp) => {
                                const active = cp.id === selectedCp;
                                return (
                                  <button
                                    key={cp.id}
                                    type="button"
                                    aria-pressed={active}
                                    onClick={() => setSelectedCp(cp.id)}
                                    className={[
                                      "min-h-[44px] rounded-[10px] border px-2 py-1.5 text-center text-[0.75rem] font-medium transition-colors duration-150",
                                      active
                                        ? "border-[#B5CF84] bg-[#1A201B] text-[#B5CF84]"
                                        : "border-white/[0.08] bg-[#111312] text-[#B8BEB5] hover:text-[#F5F5EF]",
                                    ].join(" ")}
                                  >
                                    {cp.short}
                                  </button>
                                );
                              })}
                            </div>

                            <div className="rounded-[14px] border border-white/[0.08] bg-[#111312] p-4 space-y-2">
                              <div className="flex items-center justify-between text-[0.75rem]">
                                <span className="text-[#8D948B]">{activeCp.sector}</span>
                                <span className="bc-tabular font-semibold text-[#B5CF84]">
                                  {activeCp.time}
                                </span>
                              </div>
                              <div className="text-[1.0625rem] font-semibold text-[#F5F5EF]">
                                {activeCp.title}
                              </div>
                              <p className="text-[0.8125rem] leading-relaxed text-[#B8BEB5] m-0">
                                {activeCp.note}
                              </p>
                            </div>

                            <button
                              type="button"
                              aria-pressed={noFlash}
                              onClick={() => setNoFlash((v) => !v)}
                              className={[
                                "w-full min-h-[46px] rounded-[12px] border px-3.5 py-2.5 flex items-center justify-between text-[0.8125rem] transition-colors duration-150",
                                noFlash
                                  ? "border-[#B5CF84]/45 bg-[#B5CF84]/10 text-[#F5F5EF]"
                                  : "border-white/[0.1] bg-[#111312] text-[#B8BEB5]",
                              ].join(" ")}
                            >
                              <span className="font-medium">
                                {noFlash ? "No-flash night mode on" : "Standard camera mode"}
                              </span>
                              {noFlash ? (
                                <EyeOff size={15} className="text-[#B5CF84]" aria-hidden="true" />
                              ) : (
                                <Eye size={15} className="text-[#8D948B]" aria-hidden="true" />
                              )}
                            </button>

                            <button
                              type="button"
                              onClick={() =>
                                setLoggedMap((prev) => ({
                                  ...prev,
                                  [activeCp.id]: !prev[activeCp.id],
                                }))
                              }
                              className={[
                                "w-full min-h-[50px] rounded-full px-4 text-[0.875rem] font-semibold flex items-center justify-center gap-2 transition-colors duration-150",
                                isLogged
                                  ? "bg-[#1A201B] border border-[#B5CF84] text-[#B5CF84]"
                                  : "bg-[#B5CF84] text-[#09090B] hover:bg-[#C6DE99]",
                              ].join(" ")}
                            >
                              {isLogged && <Check size={16} aria-hidden="true" />}
                              <span>
                                {isLogged ? "Check-in logged (sample)" : "Log patrol check"}
                              </span>
                            </button>
                          </div>
                        )}

                        {/* TAB 2: INTERACTIVE DARK-MODE MAP REVIEW INSIDE PHONE */}
                        {activeTab === "map" && (
                          <div className="space-y-3">
                            <div className="rounded-[14px] border border-white/[0.08] bg-[#09090B] overflow-hidden">
                              <svg
                                viewBox="0 0 284 166"
                                className="w-full h-auto block"
                                role="img"
                                aria-label="Oakridge estate route map inside mobile app"
                              >
                                <rect width="284" height="166" fill="#09090B" />
                                {/* Estate road grid */}
                                <g stroke="rgba(255,255,255,0.07)" strokeWidth="1" fill="none">
                                  <path d="M18,32 H266 M18,84 H266 M18,136 H266" />
                                  <path d="M44,18 V152 M146,18 V152 M242,18 V152" />
                                  <rect x="26" y="24" width="232" height="122" rx="12" />
                                </g>

                                {/* Patrol Route Loop */}
                                <path
                                  d="M42,122 L42,60 L146,44 L242,60 L242,108 L146,122 Z"
                                  fill="none"
                                  stroke="rgba(181,207,132,0.45)"
                                  strokeWidth="2.2"
                                  strokeDasharray="4 4"
                                />

                                {/* Interactive Waypoint Nodes */}
                                {PHONE_CHECKPOINTS.map((cp) => {
                                  const selected = cp.id === selectedCp;
                                  return (
                                    <g key={cp.id}>
                                      {selected && (
                                        <circle
                                          cx={cp.x}
                                          cy={cp.y}
                                          r="13"
                                          fill="rgba(181,207,132,0.18)"
                                        />
                                      )}
                                      <circle
                                        cx={cp.x}
                                        cy={cp.y}
                                        r={selected ? 6.5 : 4.5}
                                        fill={selected ? "#B5CF84" : "#60A5FA"}
                                        stroke="#09090B"
                                        strokeWidth="2"
                                      />
                                      <text
                                        x={cp.x}
                                        y={cp.y - 12}
                                        textAnchor="middle"
                                        fill={selected ? "#F5F5EF" : "#8D948B"}
                                        fontSize="9"
                                        fontWeight={selected ? "600" : "500"}
                                      >
                                        {cp.short}
                                      </text>
                                    </g>
                                  );
                                })}
                              </svg>
                            </div>

                            <div
                              role="group"
                              aria-label="Map waypoint selector"
                              className="grid grid-cols-3 gap-1.5"
                            >
                              {PHONE_CHECKPOINTS.map((cp) => {
                                const active = cp.id === selectedCp;
                                return (
                                  <button
                                    key={cp.id}
                                    type="button"
                                    aria-pressed={active}
                                    onClick={() => setSelectedCp(cp.id)}
                                    className={[
                                      "min-h-[44px] rounded-[10px] border px-2 py-1.5 text-center text-[0.75rem] font-medium transition-colors duration-150",
                                      active
                                        ? "border-[#B5CF84] bg-[#1A201B] text-[#B5CF84]"
                                        : "border-white/[0.08] bg-[#111312] text-[#B8BEB5] hover:text-[#F5F5EF]",
                                    ].join(" ")}
                                  >
                                    {cp.short}
                                  </button>
                                );
                              })}
                            </div>

                            <div className="rounded-[12px] border border-white/[0.08] bg-[#111312] p-3.5 space-y-1">
                              <div className="flex items-center justify-between text-[0.75rem]">
                                <span className="font-semibold text-[#F5F5EF]">
                                  {activeCp.title}
                                </span>
                                <span className="text-[#B5CF84]">{activeCp.status}</span>
                              </div>
                              <p className="text-[0.75rem] text-[#8D948B] m-0">
                                {activeCp.sector} · Scheduled {activeCp.time}
                              </p>
                            </div>
                          </div>
                        )}

                        {/* TAB 3: SHIFT LOGS SCREEN */}
                        {activeTab === "logs" && (
                          <div className="space-y-2.5">
                            {PHONE_CHECKPOINTS.map((cp) => {
                              const done = loggedMap[cp.id];
                              return (
                                <div
                                  key={cp.id}
                                  className="rounded-[12px] border border-white/[0.08] bg-[#111312] p-3 flex items-center justify-between gap-2"
                                >
                                  <div className="min-w-0">
                                    <div className="text-[0.8125rem] font-semibold text-[#F5F5EF] truncate">
                                      {cp.title}
                                    </div>
                                    <div className="bc-tabular text-[0.6875rem] text-[#8D948B]">
                                      {cp.time} · {cp.sector}
                                    </div>
                                  </div>
                                  <span
                                    className={[
                                      "text-[0.6875rem] font-medium shrink-0",
                                      done ? "text-[#B5CF84]" : "text-[#8D948B]",
                                    ].join(" ")}
                                  >
                                    {done
                                      ? "Logged (sample)"
                                      : cp.id === "central"
                                        ? "Offline (in dev)"
                                        : "Pending"}
                                  </span>
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>

                      {/* Phone Bottom Navigation + Home Bar */}
                      <div className="space-y-2.5 pt-2 border-t border-white/[0.08]">
                        <div
                          role="tablist"
                          aria-label="Guard app screens"
                          className="grid grid-cols-3 gap-1.5"
                        >
                          {[
                            { id: "patrol" as const, label: "Patrol", Icon: Shield },
                            { id: "map" as const, label: "Map", Icon: MapPin },
                            { id: "logs" as const, label: "Logs", Icon: Clock },
                          ].map(({ id, label, Icon }) => {
                            const selected = activeTab === id;
                            return (
                              <button
                                key={id}
                                type="button"
                                role="tab"
                                aria-selected={selected}
                                onClick={() => setActiveTab(id)}
                                className={[
                                  "min-h-[44px] rounded-[10px] flex items-center justify-center gap-1.5 text-[0.75rem] font-medium transition-colors duration-150",
                                  selected
                                    ? "bg-white/[0.08] text-[#B5CF84]"
                                    : "text-[#8D948B] hover:text-[#F5F5EF]",
                                ].join(" ")}
                              >
                                <Icon size={14} aria-hidden="true" />
                                <span>{label}</span>
                              </button>
                            );
                          })}
                        </div>

                        <p className="text-center text-[0.6875rem] text-[#8D948B] m-0">
                          Illustrative app preview · Offline sync &amp; escalation in dev
                        </p>

                        <div className="flex justify-center" aria-hidden="true">
                          <span className="h-1 w-24 rounded-full bg-[#3A4148]" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
