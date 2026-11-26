import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { ProductPreview } from "@/components/ProductPreview";
import { Reveal } from "@/components/Reveal";

const STATUS_ROWS = [
  {
    area: "Multi-tenant estate & provider separation",
    stage: "Foundation locally verified",
    notes:
      "Estate boundaries, contracted security firm isolation and authorized Supervisor estate switching verified in local regression suites.",
  },
  {
    area: "Privileged Supervisor TOTP MFA & Web Command shell",
    stage: "Foundation locally verified",
    notes:
      "Same-origin authenticated web shell and two-factor enforcement verified locally against synthetic accounts.",
  },
  {
    area: "Two-stage Guard onboarding & private media foundations",
    stage: "Foundation locally verified (synthetic)",
    notes:
      "Pending-approval Guard onboarding and private immutable media storage pipeline tested locally; hosted Guard activation remains disabled.",
  },
  {
    area: "Shift clock-in, bounded offline leases & deterministic patrols",
    stage: "Active development",
    notes:
      "Cryptographic event primitives are verified; live shift admission, offline patrol execution and server reconciliation are being completed.",
  },
  {
    area: "Emergency SOS escalation & safety overrides",
    stage: "Active development",
    notes:
      "Independent emergency storage primitives are implemented in lab tests; live operational escalation and field device runs are still ahead.",
  },
  {
    area: "Vision AI review, silent earpiece PTT & Resident safety hub",
    stage: "Planned (Phase 4)",
    notes:
      "Delayed broad-zone resident summaries, unit-fallback incident dispatch and assistive baseline reviews are planned after Phase 2–3 validation.",
  },
];

export function PlatformPage() {
  return (
    <>
      <section className="bg-[#101311] text-[#F5F5EF] py-16 md:py-24 border-b border-[rgba(245,245,239,0.12)]">
        <div className="bc-container max-w-4xl">
          <p className="bc-eyebrow text-[#B5CF84] m-0">THE PLATFORM</p>
          <h1 className="mt-4 text-[2.25rem] sm:text-[3.1rem] font-semibold leading-[1.1] text-[#F5F5EF]">
            Connected coordination across field, command and estate oversight.
          </h1>
          <p className="mt-6 max-w-2xl text-[1.0625rem] leading-relaxed text-[#D9DDD4]">
            Black Carapace brings Guard workflows, Supervisor review, estate configuration and
            future privacy-conscious resident visibility into a single coherent architecture — built
            for the realities of private security operations.
          </p>
        </div>
      </section>

      <section className="surface-light bg-[#FFFFFF] text-[#101311] py-16 md:py-24">
        <div className="bc-container space-y-10">
          <Reveal>
            <div className="max-w-2xl space-y-3">
              <h2 className="text-[1.75rem] sm:text-[2.25rem] font-semibold text-[#101311]">
                Four coordinated surfaces
              </h2>
              <p className="text-[1rem] text-[#3D453D] m-0">
                Inspect how each surface fits together. Every interface shown below is an
                illustrative product preview aligned with our engineering specifications.
              </p>
            </div>
          </Reveal>

          <ProductPreview />
        </div>
      </section>

      <section
        id="development-status"
        className="surface-light bg-[#F5F5EF] text-[#101311] py-16 md:py-24 border-t border-[#D9DDD4]"
      >
        <div className="bc-container space-y-10">
          <Reveal>
            <div className="max-w-3xl space-y-3">
              <p className="bc-eyebrow text-[#3D453D] m-0">TRANSPARENCY</p>
              <h2 className="text-[1.75rem] sm:text-[2.25rem] font-semibold text-[#101311]">
                Current engineering status
              </h2>
              <p className="text-[1rem] text-[#3D453D] m-0">
                Black Carapace is under active development. We distinguish clearly between locally
                verified foundation modules, capabilities in active development and planned
                downstream phases.
              </p>
            </div>
          </Reveal>

          <div className="overflow-hidden rounded-[8px] border border-[#D9DDD4] bg-[#FFFFFF]">
            <div className="divide-y divide-[#D9DDD4]">
              {STATUS_ROWS.map((row) => (
                <div
                  key={row.area}
                  className="p-5 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-6 items-start"
                >
                  <div className="lg:col-span-4 font-semibold text-[#101311] text-[0.9375rem]">
                    {row.area}
                  </div>
                  <div className="lg:col-span-3">
                    <span className="inline-block rounded-sm border border-[#D9DDD4] bg-[#F5F5EF] px-2.5 py-1 text-[0.75rem] font-semibold text-[#232923]">
                      {row.stage}
                    </span>
                  </div>
                  <div className="lg:col-span-5 text-[0.9375rem] text-[#3D453D] leading-relaxed">
                    {row.notes}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 flex flex-wrap items-center gap-4">
            <Link to="/contact" className="bc-btn bc-btn-dark">
              <span>Request early access</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link to="/how-it-works" className="bc-btn bc-btn-outline-dark">
              Explore how it works
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
