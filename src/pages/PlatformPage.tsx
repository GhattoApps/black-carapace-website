import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { HeroBackdrop } from "@/components/HeroBackdrop";
import { Reveal } from "@/components/Reveal";
import { GuardCommandFlowDiagram } from "@/components/WorkflowDiagrams";
import { ShiftCoverageChart } from "@/components/ShiftCoverageChart";

const WORKSPACE_BOUNDARIES = [
  {
    title: "Estate workspace",
    body: "Retains perimeter boundaries, fixed gate posts, checkpoints, and incident history for the estate even when contracted security companies rotate.",
  },
  {
    title: "Security provider scope",
    body: "Keeps staff rosters and guard appraisal records strictly private to the employing security firm.",
  },
  {
    title: "Resident updates (planned)",
    body: "Planned after initial estate pilots to share 15-minute delayed zone summaries rather than live guard routes or gatehouse headcounts.",
  },
];

const ROADMAP_STAGES = [
  {
    stage: "Core foundation · Internal testing",
    tone: "tested" as const,
    items: [
      {
        title: "Estate & security company separation",
        detail:
          "Separate workspaces for estate committees and contracted security firms, plus multi-estate switching for supervisors, verified in internal testing.",
      },
      {
        title: "Supervisor web portal & two-factor sign-in",
        detail:
          "Authenticated web command portal and two-factor protection for supervisor accounts verified in internal testing.",
      },
      {
        title: "Guard onboarding & private photo storage",
        detail:
          "Approval-based guard onboarding and private in-app photo storage tested internally ahead of live site activation.",
      },
    ],
  },
  {
    stage: "In development",
    tone: "active" as const,
    items: [
      {
        title: "Shift check-ins & offline syncing",
        detail:
          "Core security checks work internally; live shift clock-in, offline syncing during signal drops, and supervisor reconciliation are in active development.",
      },
      {
        title: "Emergency escalation & guard safety controls",
        detail:
          "Core alert safeguards are tested internally; live emergency escalation tiers, no-flash overrides, and field device testing are in development.",
      },
    ],
  },
  {
    stage: "Planned next",
    tone: "planned" as const,
    items: [
      {
        title: "Resident safety updates",
        detail:
          "15-minute delayed zone patrol summaries and house-or-unit issue reporting follow initial estate pilot validation.",
      },
      {
        title: "Day/night visual comparison",
        detail:
          "Baseline day/night checkpoint comparison and discreet audio notes are scheduled after core pilot operations.",
      },
    ],
  },
];

export function PlatformPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-[#09090B] text-[#F5F5EF] pt-28 pb-16 sm:pt-36 sm:pb-20 border-b border-white/[0.08]">
        <HeroBackdrop />
        <div className="relative z-10 bc-container max-w-4xl space-y-5">
          <h1 className="text-[2.1rem] sm:text-[3.25rem] font-semibold leading-[1.06] tracking-[-0.035em] text-[#F5F5EF]">
            Platform architecture and build status.
          </h1>
          <p className="max-w-[58ch] text-[1rem] sm:text-[1.125rem] leading-relaxed text-[#B8BEB5] m-0">
            How the guard mobile app, supervisor web portal, and estate workspace connect — and an
            honest breakdown of what is tested internally versus in active development.
          </p>
        </div>
      </section>

      {/* Clear Bright White System Architecture Section */}
      <section className="surface-light bg-[#FFFFFF] text-[#09090B] py-16 sm:py-24 border-b border-[#E4E7E2]">
        <div className="bc-container space-y-10">
          <Reveal className="max-w-2xl space-y-2.5">
            <h2 className="text-[1.75rem] sm:text-[2.2rem] font-semibold text-[#09090B]">
              Built to keep field duty and oversight in sync
            </h2>
            <p className="text-[1rem] leading-relaxed text-[#3D453D] m-0">
              Patrol checkpoints, safety overrides, and shift timelines flow from field devices into
              supervisor review while keeping estate, provider, and resident boundaries separate.
            </p>
          </Reveal>

          <Reveal delay={0.05}>
            <GuardCommandFlowDiagram />
          </Reveal>

          {/* Dark Obsidian Console Framed Cleanly Over White Canvas */}
          <Reveal delay={0.08}>
            <div className="rounded-[20px] p-2 bg-[#09090B] shadow-[0_24px_60px_-24px_rgba(9,9,11,0.3)]">
              <ShiftCoverageChart />
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-6 border-t border-[#E4E7E2]">
            {WORKSPACE_BOUNDARIES.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.06} className="space-y-2">
                <h3 className="text-[1.0625rem] font-semibold text-[#09090B]">{item.title}</h3>
                <p className="text-[0.9375rem] leading-relaxed text-[#3D453D] m-0">
                  {item.body}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Soft Off-White Build Transparency */}
      <section
        id="development-status"
        className="surface-light bg-[#F7F8F5] text-[#09090B] py-16 sm:py-24"
      >
        <div className="bc-container space-y-10">
          <Reveal className="max-w-2xl space-y-2.5">
            <h2 className="text-[1.75rem] sm:text-[2.2rem] font-semibold text-[#09090B]">
              Where development stands
            </h2>
            <p className="text-[1rem] leading-relaxed text-[#3D453D] m-0">
              Black Carapace is in active development ahead of initial estate pilots. Nothing below
              claims a commercial deployment or third-party certification.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {ROADMAP_STAGES.map((col, idx) => (
              <Reveal key={col.stage} delay={idx * 0.06} className="flex">
                <div className="bc-bezel-outer-light w-full">
                  <div className="bc-bezel-inner-light h-full p-6 space-y-5">
                    <div className="pb-3.5 border-b border-[#E4E7E2]">
                      {col.tone === "tested" ? (
                        <h3 className="inline-block rounded-full bg-[#EEF4E1] border border-[#C9DB9F] px-3 py-1 text-[0.8125rem] font-semibold text-[#2C4020]">
                          {col.stage}
                        </h3>
                      ) : col.tone === "active" ? (
                        <h3 className="text-[0.9375rem] font-semibold text-[#09090B]">{col.stage}</h3>
                      ) : (
                        <h3 className="text-[0.9375rem] font-semibold text-[#565F56]">{col.stage}</h3>
                      )}
                    </div>

                    <div className="space-y-5">
                      {col.items.map((item) => (
                        <div key={item.title} className="space-y-1.5">
                          <h4 className="text-[1rem] font-semibold text-[#09090B]">{item.title}</h4>
                          <p className="text-[0.875rem] leading-relaxed text-[#3D453D] m-0">
                            {item.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.08} className="pt-4 flex flex-wrap items-center gap-3.5">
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
            <Link to="/how-it-works" className="bc-btn bc-btn-secondary-light w-full sm:w-auto">
              See how it works
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
