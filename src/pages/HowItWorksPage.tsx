import { type KeyboardEvent, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { WorkflowStageSchematic } from "@/components/WorkflowDiagrams";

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

export function HowItWorksPage() {
  const [activeStage, setActiveStage] = useState<StageKey>("configure");
  const stepRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const activeIndex = WORKFLOW_STAGES.findIndex((s) => s.key === activeStage);

  function handleStepKeyDown(event: KeyboardEvent<HTMLButtonElement>, idx: number) {
    let nextIdx: number | null = null;
    if (event.key === "ArrowRight") nextIdx = (idx + 1) % WORKFLOW_STAGES.length;
    else if (event.key === "ArrowLeft") {
      nextIdx = (idx - 1 + WORKFLOW_STAGES.length) % WORKFLOW_STAGES.length;
    } else if (event.key === "Home") nextIdx = 0;
    else if (event.key === "End") nextIdx = WORKFLOW_STAGES.length - 1;

    if (nextIdx !== null) {
      event.preventDefault();
      setActiveStage(WORKFLOW_STAGES[nextIdx].key);
      stepRefs.current[nextIdx]?.focus();
    }
  }

  return (
    <>
      <section className="bg-[#101311] text-[#F5F5EF] py-16 md:py-22 border-b border-[rgba(245,245,239,0.12)]">
        <div className="bc-container max-w-4xl">
          <p className="bc-eyebrow text-[#B5CF84] m-0">HOW IT WORKS</p>
          <h1 className="mt-4 text-[2.15rem] sm:text-[3rem] font-semibold leading-[1.09] text-[#F5F5EF]">
            From planning to accountability.
          </h1>
          <p className="mt-5 max-w-2xl text-[1.0625rem] leading-relaxed text-[#D9DDD4]">
            Four practical stages so field guards and management work from the same clear record.
          </p>
        </div>
      </section>

      <section className="surface-light bg-[#F5F5EF] text-[#101311] py-14 md:py-22">
        <div className="bc-container space-y-10">
          {/* Interactive Stage Progress Stepper */}
          <div className="space-y-3">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {WORKFLOW_STAGES.map((stage, idx) => {
                const isActive = stage.key === activeStage;
                return (
                  <button
                    key={stage.key}
                    ref={(el) => {
                      stepRefs.current[idx] = el;
                    }}
                    type="button"
                    aria-current={isActive ? "step" : undefined}
                    onClick={() => setActiveStage(stage.key)}
                    onKeyDown={(e) => handleStepKeyDown(e, idx)}
                    className={[
                      "min-h-[52px] rounded-[6px] border px-4 py-2.5 text-left transition-colors duration-150",
                      isActive
                        ? "border-[#101311] bg-[#101311] text-[#F5F5EF]"
                        : "border-[#858E80] bg-[#FFFFFF] text-[#101311] hover:border-[#101311]",
                    ].join(" ")}
                  >
                    <span
                      className={[
                        "bc-tabular block text-[0.75rem] font-semibold",
                        isActive ? "text-[#B5CF84]" : "text-[#555F55]",
                      ].join(" ")}
                    >
                      {stage.number}
                    </span>
                    <span className="block text-[0.9375rem] font-semibold">{stage.title}</span>
                  </button>
                );
              })}
            </div>
            <div className="h-[2px] w-full bg-[#D9DDD4] overflow-hidden rounded-full" aria-hidden="true">
              <div
                className="h-full bg-[#101311] transition-[width] duration-250 ease-[cubic-bezier(0.16,1,0.3,1)]"
                style={{ width: `${((activeIndex + 1) / WORKFLOW_STAGES.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Split Progression: All 4 stages remain visible in DOM + Sticky Desktop Schematic */}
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
                className="rounded-[10px] border border-[#262B30] bg-[#0B0D0E] p-7 text-[#F3F4F6] shadow-[0_20px_50px_rgba(16,19,17,0.14)]"
              >
                <div key={activeStage} className="bc-panel-enter">
                  <WorkflowStageSchematic stage={activeStage} />
                </div>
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
