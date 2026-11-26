import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const WORKFLOW_STAGES = [
  {
    number: "01",
    title: "Configure",
    summary:
      "Authorized Supervisors define estate boundaries, designate Gate Anchor posts and roving waypoints, and capture Day and Night reference baselines.",
    details: [
      "Immutable configuration snapshots protect active shifts if a boundary changes mid-shift.",
      "Single-guard and multi-guard shift rules prevent impossible gate-hold requirements.",
    ],
  },
  {
    number: "02",
    title: "Assign",
    summary:
      "Operations teams organize shift rosters, verify Guard credentials through two-stage onboarding and assign sector responsibilities.",
    details: [
      "Privileged Supervisor actions require two-factor authentication.",
      "Guards see clear shift windows, sector scope and gate handover responsibilities.",
    ],
  },
  {
    number: "03",
    title: "Operate",
    summary:
      "Field personnel work through structured patrol prompts, encrypted local evidence capture and practical safety controls designed for low-light and intermittent-network shifts.",
    details: [
      "One-tap Stealth / No-Flash and Unsafe-to-Capture overrides protect Guard safety first.",
      "Independent emergency access remains reachable without unlocking tactical records.",
    ],
  },
  {
    number: "04",
    title: "Review",
    summary:
      "Completed check-ins, safety overrides and shift timelines come together for authorized Supervisor review and transparent record-keeping.",
    details: [
      "Connectivity gaps and late uploads are reported honestly rather than blamed on personnel.",
      "Revision logs preserve context and support fair human review.",
    ],
  },
];

export function HowItWorksPage() {
  return (
    <>
      <section className="bg-[#101311] text-[#F5F5EF] py-16 md:py-24 border-b border-[rgba(245,245,239,0.12)]">
        <div className="bc-container max-w-4xl">
          <p className="bc-eyebrow text-[#B5CF84] m-0">HOW IT WORKS</p>
          <h1 className="mt-4 text-[2.25rem] sm:text-[3.1rem] font-semibold leading-[1.1] text-[#F5F5EF]">
            From planning to accountability.
          </h1>
          <p className="mt-6 max-w-2xl text-[1.0625rem] leading-relaxed text-[#D9DDD4]">
            A practical, four-stage operational rhythm designed so field personnel and management
            work from the same clear picture.
          </p>
        </div>
      </section>

      <section className="surface-light bg-[#F5F5EF] text-[#101311] py-16 md:py-24">
        <div className="bc-container divide-y divide-[#D9DDD4] border-y border-[#D9DDD4]">
          {WORKFLOW_STAGES.map((stage) => (
            <Reveal key={stage.number}>
              <div className="py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-4 flex items-baseline gap-4">
                  <span className="bc-tabular text-[0.9375rem] font-semibold tracking-[0.08em] text-[#3D453D]">
                    {stage.number}
                  </span>
                  <h2 className="text-[1.75rem] font-semibold text-[#101311]">{stage.title}</h2>
                </div>
                <div className="lg:col-span-8 space-y-4">
                  <p className="text-[1.0625rem] leading-relaxed text-[#101311] m-0">
                    {stage.summary}
                  </p>
                  <ul className="space-y-2 text-[0.9375rem] text-[#3D453D]">
                    {stage.details.map((line) => (
                      <li key={line} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 rounded-full bg-[#232923] shrink-0"
                        />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="bc-container mt-14 flex flex-wrap items-center gap-4">
          <Link to="/contact" className="bc-btn bc-btn-dark">
            <span>Request early access</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <Link to="/platform" className="bc-btn bc-btn-outline-dark">
            View platform status
          </Link>
        </div>
      </section>
    </>
  );
}
