import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, ClipboardCheck, Map, ShieldCheck } from "lucide-react";
import { WorkflowStageSchematic } from "@/components/WorkflowDiagrams";
import { FluidTabs, type FluidTabItem } from "@/components/ui/FluidTabs";
import { TransitionPanel } from "@/components/ui/TransitionPanel";

type StageKey = "configure" | "assign" | "operate" | "review";

const WORKFLOW_STAGES: Array<{
  key: StageKey;
  number: string;
  title: string;
  summary: string;
  details: string[];
}> = [
  {
    key: "configure",
    number: "01",
    title: "Configure",
    summary:
      "Supervisors map estate boundaries, set fixed gate posts and patrol checkpoints, and record day and night site references.",
    details: [
      "Active shifts stay locked to their starting rules, even if boundaries are edited mid-shift.",
      "Roster rules keep required gate posts staffed across single- and multi-guard shifts.",
    ],
  },
  {
    key: "assign",
    number: "02",
    title: "Assign",
    summary:
      "Operations managers build shift rosters, approve guard onboarding and assign guards to specific gates or patrol sectors.",
    details: [
      "Supervisor accounts are protected by two-factor authentication.",
      "Guards see clear shift hours, patrol areas and gate handover duties.",
    ],
  },
  {
    key: "operate",
    number: "03",
    title: "Operate",
    summary:
      "Guards follow guided patrol checks and capture protected site photos — built for night lighting, weak mobile signal and personal safety.",
    details: [
      "One-tap no-flash and unsafe-to-capture options protect guard safety first.",
      "Emergency alerts stay accessible without unlocking patrol records.",
    ],
  },
  {
    key: "review",
    number: "04",
    title: "Review",
    summary:
      "Completed check-ins, safety overrides and shift timelines come together for supervisor review and clear reporting.",
    details: [
      "Signal outages and delayed syncs are labeled clearly rather than blamed on guards.",
      "Edit logs preserve full context for fair human reviews.",
    ],
  },
];

const WORKFLOW_TABS: FluidTabItem<StageKey>[] = [
  { id: "configure", label: "Configure", tag: "Stage 01", icon: <Map size={16} /> },
  { id: "assign", label: "Assign", tag: "Stage 02", icon: <ClipboardCheck size={16} /> },
  { id: "operate", label: "Operate", tag: "Stage 03", icon: <ShieldCheck size={16} /> },
  { id: "review", label: "Review", tag: "Stage 04", icon: <CheckCircle2 size={16} /> },
];

export function HowItWorksPage() {
  const [activeStage, setActiveStage] = useState<StageKey>("configure");
  const activeIndex = WORKFLOW_STAGES.findIndex((s) => s.key === activeStage);

  return (
    <>
      <section className="bg-[#101311] text-[#F5F5EF] py-18 md:py-26 border-b border-[rgba(245,245,239,0.12)]">
        <div className="bc-container max-w-4xl">
          <p className="bc-eyebrow text-[#B5CF84] m-0">HOW IT WORKS</p>
          <h1 className="mt-4 text-[2.2rem] sm:text-[3.1rem] font-semibold leading-[1.08] text-[#F5F5EF]">
            From planning to accountability.
          </h1>
          <p className="mt-5 max-w-2xl text-[1.0625rem] leading-relaxed text-[#D9DDD4]">
            Four practical stages so field guards and management work from the same clear record.
          </p>
        </div>
      </section>

      <section className="surface-light bg-[#F5F5EF] text-[#101311] py-16 md:py-24">
        <div className="bc-container space-y-10">
          {/* Interactive Watermelon UI Fluid Stepper */}
          <div className="space-y-3">
            <FluidTabs
              tabs={WORKFLOW_TABS}
              activeId={activeStage}
              onChange={setActiveStage}
              ariaLabel="Black Carapace shift workflow stages"
              layoutId="bc-workflow-stage-pill"
              theme="light"
            />
            <div
              className="h-[2px] w-full bg-[#D9DDD4] overflow-hidden rounded-full"
              aria-hidden="true"
            >
              <div
                className="h-full bg-[#101311] transition-[width] duration-250 ease-[cubic-bezier(0.16,1,0.3,1)]"
                style={{ width: `${((activeIndex + 1) / WORKFLOW_STAGES.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Split Progression: All 4 stages remain visible in DOM + Sticky Desktop TransitionPanel Schematic */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-6 divide-y divide-[#D9DDD4] border-y border-[#D9DDD4]">
              {WORKFLOW_STAGES.map((stage) => {
                const isActive = stage.key === activeStage;
                return (
                  <article
                    key={stage.key}
                    className={[
                      "py-7 pl-4 border-l-[3px] transition-colors duration-150",
                      isActive ? "border-l-[#101311]" : "border-l-transparent",
                    ].join(" ")}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveStage(stage.key)}
                      className="w-full text-left flex items-baseline gap-3.5 group"
                    >
                      <span className="bc-tabular text-[0.875rem] font-semibold tracking-[0.08em] text-[#3D453D]">
                        {stage.number}
                      </span>
                      <h2 className="text-[1.5rem] font-semibold text-[#101311] group-hover:underline underline-offset-4">
                        {stage.title}
                      </h2>
                    </button>

                    <p className="mt-3 text-[1rem] leading-relaxed text-[#232923] m-0">
                      {stage.summary}
                    </p>
                    <ul className="mt-3.5 space-y-2 text-[0.9375rem] text-[#3D453D] list-none p-0 m-0">
                      {stage.details.map((line) => (
                        <li key={line} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2.5 h-1.5 w-1.5 rounded-full bg-[#232923] shrink-0"
                          />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Mobile / Tablet Inline Schematic (< lg) */}
                    <div className="lg:hidden mt-5 rounded-[8px] border border-[#262B30] bg-[#0B0D0E] p-4 text-[#F3F4F6]">
                      <WorkflowStageSchematic stage={stage.key} />
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="hidden lg:block lg:col-span-6 lg:sticky lg:top-[104px]">
              <div
                style={{ colorScheme: "dark" }}
                className="rounded-[12px] border border-[#262B30] bg-[#0B0D0E] p-7 text-[#F3F4F6] shadow-[0_20px_50px_rgba(16,19,17,0.16)]"
              >
                <TransitionPanel
                  activeIndex={activeIndex}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  variants={{
                    enter: { opacity: 0, y: 8 },
                    center: { opacity: 1, y: 0 },
                    exit: { opacity: 0, y: -6 },
                  }}
                >
                  {WORKFLOW_STAGES.map((stage) => (
                    <div key={stage.key}>
                      <WorkflowStageSchematic stage={stage.key} />
                    </div>
                  ))}
                </TransitionPanel>
              </div>
            </div>
          </div>

          <div className="pt-4 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5">
            <Link to="/contact" className="bc-btn bc-btn-dark w-full sm:w-auto">
              <span>Request early access</span>
              <ArrowRight size={16} className="bc-btn-arrow" aria-hidden="true" />
            </Link>
            <Link to="/platform" className="bc-btn bc-btn-outline-dark w-full sm:w-auto">
              See build status
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
