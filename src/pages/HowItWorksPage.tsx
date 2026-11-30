import { type KeyboardEvent, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { HeroBackdrop } from "@/components/HeroBackdrop";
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
      "Operations managers build shift rosters, approve guard onboarding, and assign guards to specific gates or patrol sectors.",
    details: [
      "Supervisor accounts are protected by two-factor sign-in (verified in internal testing).",
      "Guards see clear shift hours, patrol areas, and gate handover duties.",
    ],
  },
  {
    key: "operate",
    number: "03",
    title: "Operate",
    summary:
      "Guards follow guided patrol checks and capture private in-app site photos — built for night lighting and personal safety.",
    details: [
      "One-tap no-flash and unsafe-to-capture options keep guard safety ahead of photo rules.",
      "Offline syncing during weak signal and emergency escalation routing are in active development.",
    ],
  },
  {
    key: "review",
    number: "04",
    title: "Review",
    summary:
      "Completed check-ins, safety overrides, and shift timelines come together for supervisor review and estate record retention.",
    details: [
      "Signal outages and delayed syncs (offline syncing in development) are separated from missed checks for fair review.",
      "Shift records and edit context stay in the estate workspace even when security providers change.",
    ],
  },
];

export function HowItWorksPage() {
  const [activeStage, setActiveStage] = useState<StageKey>("configure");
  const activeIndex = WORKFLOW_STAGES.findIndex((s) => s.key === activeStage);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, idx: number) {
    let nextIdx: number | null = null;
    if (event.key === "ArrowRight") nextIdx = (idx + 1) % WORKFLOW_STAGES.length;
    else if (event.key === "ArrowLeft")
      nextIdx = (idx - 1 + WORKFLOW_STAGES.length) % WORKFLOW_STAGES.length;
    else if (event.key === "Home") nextIdx = 0;
    else if (event.key === "End") nextIdx = WORKFLOW_STAGES.length - 1;

    if (nextIdx !== null) {
      event.preventDefault();
      setActiveStage(WORKFLOW_STAGES[nextIdx].key);
      tabRefs.current[nextIdx]?.focus();
    }
  }

  return (
    <>
      <section className="relative overflow-hidden bg-[#09090B] text-[#F5F5EF] pt-28 pb-16 sm:pt-36 sm:pb-20 border-b border-white/[0.08]">
        <HeroBackdrop />
        <div className="relative z-10 bc-container max-w-4xl space-y-5">
          <h1 className="text-[2.1rem] sm:text-[3.25rem] font-semibold leading-[1.06] tracking-[-0.035em] text-[#F5F5EF]">
            From shift setup to lasting estate records.
          </h1>
          <p className="max-w-[58ch] text-[1rem] sm:text-[1.125rem] leading-relaxed text-[#B8BEB5] m-0">
            Four practical stages so field guards, supervisors, and estate committees work from the
            same clear timeline.
          </p>
        </div>
      </section>

      {/* Clear Bright White Workflow Stage Section */}
      <section className="surface-light bg-[#FFFFFF] text-[#09090B] py-16 sm:py-24">
        <div className="bc-container space-y-10">
          {/* Interactive Stage Tab Bar + Progress Hairline */}
          <div className="space-y-3">
            <div
              role="tablist"
              aria-label="Black Carapace shift workflow stages"
              className="grid grid-cols-1 min-[360px]:grid-cols-2 lg:grid-cols-4 gap-2"
            >
              {WORKFLOW_STAGES.map((stage, idx) => {
                const isSelected = stage.key === activeStage;
                return (
                  <button
                    key={stage.key}
                    ref={(el) => {
                      tabRefs.current[idx] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`stage-tab-${stage.key}`}
                    tabIndex={isSelected ? 0 : -1}
                    aria-selected={isSelected}
                    aria-controls={`stage-panel-${stage.key}`}
                    onClick={() => setActiveStage(stage.key)}
                    onKeyDown={(e) => handleTabKeyDown(e, idx)}
                    className={[
                      "min-h-[48px] w-full rounded-[10px] border px-4 py-2.5 text-left transition-colors duration-150",
                      "flex items-center gap-3",
                      isSelected
                        ? "border-[#09090B] bg-[#09090B] text-[#F5F5EF] shadow-[0_8px_20px_-8px_rgba(9,9,11,0.35)]"
                        : "border-[#E4E7E2] bg-[#F7F8F5] text-[#3D453D] hover:border-[#09090B]/35 hover:text-[#09090B]",
                    ].join(" ")}
                  >
                    <span
                      className={[
                        "bc-tabular text-[0.8125rem] font-semibold shrink-0",
                        isSelected ? "text-[#B5CF84]" : "text-[#565F56]",
                      ].join(" ")}
                    >
                      {stage.number}
                    </span>
                    <span className="text-[0.9375rem] font-semibold">{stage.title}</span>
                  </button>
                );
              })}
            </div>

            <div className="h-[2px] w-full bg-[#E4E7E2] overflow-hidden rounded-full" aria-hidden="true">
              <div
                className="h-full bg-[#09090B] transition-[width] duration-250 ease-[cubic-bezier(0.16,1,0.3,1)]"
                style={{ width: `${((activeIndex + 1) / WORKFLOW_STAGES.length) * 100}%` }}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-6 divide-y divide-[#E4E7E2] border-y border-[#E4E7E2]">
              {WORKFLOW_STAGES.map((stage) => {
                const isActive = stage.key === activeStage;
                return (
                  <article
                    key={stage.key}
                    className={[
                      "py-6 pl-4 border-l-2 transition-colors duration-150",
                      isActive ? "border-l-[#09090B]" : "border-l-transparent",
                    ].join(" ")}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveStage(stage.key)}
                      className="w-full min-h-[44px] text-left flex items-baseline gap-3.5 group"
                    >
                      <span className="bc-tabular text-[0.875rem] font-semibold text-[#565F56]">
                        {stage.number}
                      </span>
                      <h2 className="text-[1.4rem] font-semibold text-[#09090B] group-hover:underline underline-offset-4">
                        {stage.title}
                      </h2>
                    </button>

                    <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-[#3D453D] m-0">
                      {stage.summary}
                    </p>
                    <ul className="mt-3 space-y-2 text-[0.875rem] text-[#565F56] list-none p-0 m-0">
                      {stage.details.map((line) => (
                        <li key={line} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 rounded-full bg-[#2C4020] shrink-0"
                          />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Mobile / Tablet Inline Dark Console (< lg) */}
                    <div className="lg:hidden mt-5 rounded-[18px] p-1.5 bg-[#09090B]">
                      <div className="rounded-[12px] border border-white/[0.08] bg-[#111312] p-4 text-[#F5F5EF]">
                        <WorkflowStageSchematic stage={stage.key} />
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="hidden lg:block lg:col-span-6 lg:sticky lg:top-[104px]">
              <div
                role="tabpanel"
                id={`stage-panel-${activeStage}`}
                aria-labelledby={`stage-tab-${activeStage}`}
                className="rounded-[20px] p-2 bg-[#09090B] shadow-[0_24px_60px_-24px_rgba(9,9,11,0.35)]"
              >
                <div className="rounded-[14px] border border-white/[0.08] bg-[#111312] p-6 sm:p-7 text-[#F5F5EF]">
                  <WorkflowStageSchematic stage={activeStage} />
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4 flex flex-wrap items-center gap-3.5">
            <Link
              to="/contact"
              className="group bc-btn bc-btn-dark bc-btn-primary-chip w-full sm:w-auto"
            >
              <span>Request early access</span>
              <span className="bc-btn-icon-chip" aria-hidden="true">
                <ArrowUpRight
                  size={14}
                  strokeWidth={2.2}
                  className="transition-transform duration-200 group-hover:translate-x-[0.5px] group-hover:-translate-y-[0.5px]"
                />
              </span>
            </Link>
            <Link to="/platform#development-status" className="bc-btn bc-btn-secondary-light w-full sm:w-auto">
              See build status
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
