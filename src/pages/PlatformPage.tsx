import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { ProductPreview } from "@/components/ProductPreview";
import { GuardCommandFlowDiagram } from "@/components/WorkflowDiagrams";
import { ShiftCoverageChart } from "@/components/ShiftCoverageChart";
import { Reveal } from "@/components/Reveal";
import SpotlightCard from "@/components/ui/SpotlightCard";

const ROADMAP_STAGES = [
  {
    stage: "Stage 1 · Core foundation built",
    tone: "verified",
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
          "Approval-based guard onboarding and encrypted private media storage tested internally ahead of live site activation.",
      },
    ],
  },
  {
    stage: "Stage 2 · In active development",
    tone: "active",
    items: [
      {
        title: "Shift check-ins, offline mode & patrol workflows",
        detail:
          "Core security checks are working internally; live shift clock-in, offline patrol syncing and supervisor reconciliation are being completed.",
      },
      {
        title: "Emergency alerts & guard safety controls",
        detail:
          "Core alert safeguards are tested internally; live escalation tiers, no-flash overrides and field device testing are up next.",
      },
    ],
  },
  {
    stage: "Stage 3 · Planned next",
    tone: "planned",
    items: [
      {
        title: "Resident safety updates",
        detail:
          "15-minute delayed zone patrol summaries and house-or-unit issue reporting follow initial estate pilot validation.",
      },
      {
        title: "Assistive visual comparison & silent audio",
        detail:
          "Day/night baseline comparison support and discreet earpiece voice clips are scheduled after core pilot operations.",
      },
    ],
  },
];

export function PlatformPage() {
  return (
    <>
      <section className="bg-[#101311] text-[#F5F5EF] py-18 md:py-26 border-b border-[rgba(245,245,239,0.12)]">
        <div className="bc-container max-w-4xl">
          <p className="bc-eyebrow text-[#B5CF84] m-0">THE PLATFORM</p>
          <h1 className="mt-4 text-[2.2rem] sm:text-[3.1rem] font-semibold leading-[1.08] text-[#F5F5EF]">
            One connected platform for guards, supervisors and estate committees.
          </h1>
          <p className="mt-5 max-w-2xl text-[1.0625rem] leading-relaxed text-[#D9DDD4]">
            Bring mobile patrol workflows, supervisor oversight, estate setup and future resident
            updates together in one system built for real working conditions.
          </p>
        </div>
      </section>

      {/* Architecture Bridge + Bklit-Inspired Overnight Shift Telemetry Preview */}
      <section className="surface-light bg-[#F5F5EF] text-[#101311] py-18 md:py-24 border-b border-[#D9DDD4]">
        <div className="bc-container space-y-10">
          <Reveal>
            <div className="max-w-3xl space-y-2.5">
              <p className="bc-eyebrow text-[#3D453D] m-0">SYSTEM OVERVIEW</p>
              <h2 className="text-[1.75rem] sm:text-[2.2rem] font-semibold text-[#101311]">
                Built to keep field duty and oversight in sync
              </h2>
              <p className="max-w-[65ch] text-[1rem] text-[#3D453D] m-0">
                Patrol checkpoints, safety overrides and shift timelines flow cleanly from field
                devices into supervisor review while preserving strict privacy boundaries.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.04}>
            <GuardCommandFlowDiagram />
          </Reveal>

          <Reveal delay={0.06}>
            <ShiftCoverageChart />
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-2 border-t border-[#D9DDD4]">
            <div className="pt-4 space-y-1.5">
              <h3 className="text-[1.0625rem] font-semibold text-[#101311]">Estate Workspace</h3>
              <p className="text-[0.9375rem] text-[#3D453D] m-0">
                Retains perimeter boundaries, fixed gate posts and incident history for the estate
                even when contracted security companies rotate.
              </p>
            </div>
            <div className="pt-4 space-y-1.5">
              <h3 className="text-[1.0625rem] font-semibold text-[#101311]">Security Provider</h3>
              <p className="text-[0.9375rem] text-[#3D453D] m-0">
                Keeps staff rosters and guard appraisal records strictly private to the employing
                security firm.
              </p>
            </div>
            <div className="pt-4 space-y-1.5">
              <h3 className="text-[1.0625rem] font-semibold text-[#101311]">Resident Privacy</h3>
              <p className="text-[0.9375rem] text-[#3D453D] m-0">
                Planned resident updates share delayed zone summaries rather than live guard routes
                or gatehouse headcounts.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Signature Preview */}
      <section className="surface-light bg-[#FFFFFF] text-[#101311] py-18 md:py-24">
        <div className="bc-container space-y-10">
          <Reveal>
            <div className="max-w-2xl space-y-2.5">
              <h2 className="text-[1.75rem] sm:text-[2.2rem] font-semibold text-[#101311]">
                Explore the connected workspaces
              </h2>
              <p className="text-[1rem] text-[#3D453D] m-0">
                Explore how each workspace connects. The previews below illustrate the system
                currently in active development.
              </p>
            </div>
          </Reveal>

          <ProductPreview />
        </div>
      </section>

      {/* Customer-Friendly Build Roadmap */}
      <section
        id="development-status"
        className="surface-light bg-[#F5F5EF] text-[#101311] py-18 md:py-24 border-t border-[#D9DDD4]"
      >
        <div className="bc-container space-y-10">
          <Reveal>
            <div className="max-w-3xl space-y-2.5">
              <p className="bc-eyebrow text-[#3D453D] m-0">BUILD TRANSPARENCY</p>
              <h2 className="text-[1.75rem] sm:text-[2.2rem] font-semibold text-[#101311]">
                Where development stands
              </h2>
              <p className="max-w-[65ch] text-[1rem] text-[#3D453D] m-0">
                Black Carapace is in active development ahead of our first pilot deployments. Here
                is an honest view of what works in internal testing, what is currently being built
                and what follows next.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {ROADMAP_STAGES.map((col) => (
              <Reveal key={col.stage} className="h-full">
                <SpotlightCard
                  theme="light"
                  spotlightColor="#B5CF84"
                  intensity={0.22}
                  className="h-full space-y-5"
                >
                  <div className="pb-3.5 border-b border-[#D9DDD4]">
                    <span className="inline-block rounded-sm border border-[#D9DDD4] bg-[#F5F5EF] px-2.5 py-1 text-[0.75rem] font-semibold text-[#101311]">
                      {col.stage}
                    </span>
                  </div>
                  <div className="space-y-5">
                    {col.items.map((item) => (
                      <div key={item.title} className="space-y-1.5">
                        <h3 className="text-[1rem] font-semibold text-[#101311]">{item.title}</h3>
                        <p className="text-[0.875rem] leading-relaxed text-[#3D453D] m-0">
                          {item.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>

          <div className="pt-2 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5">
            <Link to="/contact" className="bc-btn bc-btn-dark w-full sm:w-auto">
              <span>Request early access</span>
              <ArrowRight size={16} className="bc-btn-arrow" aria-hidden="true" />
            </Link>
            <Link to="/how-it-works" className="bc-btn bc-btn-outline-dark w-full sm:w-auto">
              See how a shift works
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
