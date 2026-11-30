import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { HeroBackdrop } from "@/components/HeroBackdrop";
import { Reveal } from "@/components/Reveal";

const PRINCIPLES = [
  {
    number: "01",
    title: "People first",
    body: "Software should support guards' judgment, dignity, and safety — never trap them in rigid rules or put them at risk.",
  },
  {
    number: "02",
    title: "Accountability with fairness",
    body: "Accurate shift records protect honest guards from unfair blame while giving supervisors clear visibility.",
  },
  {
    number: "03",
    title: "Built for real field conditions",
    body: "Designed around night patrols, everyday phones, and weak coverage — with offline syncing and emergency escalation currently in active development.",
  },
  {
    number: "04",
    title: "Privacy by design",
    body: "Access stays scoped to each role and estate. Operational logs, staff HR files, and planned resident views remain separate.",
  },
  {
    number: "05",
    title: "Measured progress",
    body: "We build through internal testing and controlled pilots rather than overpromising unverified capabilities.",
  },
];

export function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-[#09090B] text-[#F5F5EF] pt-28 pb-16 sm:pt-36 sm:pb-20 border-b border-white/[0.08]">
        <HeroBackdrop />
        <div className="relative z-10 bc-container max-w-4xl space-y-5">
          <h1 className="text-[2.1rem] sm:text-[3.25rem] font-semibold leading-[1.06] tracking-[-0.035em] text-[#F5F5EF]">
            Built for the people who keep communities safe.
          </h1>
          <p className="max-w-[58ch] text-[1rem] sm:text-[1.125rem] leading-relaxed text-[#B8BEB5] m-0">
            Black Carapace brings clear shift records and calmer coordination to residential
            estates and private security teams.
          </p>
        </div>
      </section>

      {/* Clear Bright White Manifesto */}
      <section className="surface-light bg-[#FFFFFF] text-[#09090B] py-16 sm:py-22 border-b border-[#E4E7E2]">
        <div className="bc-container grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <Reveal className="lg:col-span-6 space-y-6">
            <p className="pb-6 border-b border-[#E4E7E2] text-[1.25rem] sm:text-[1.45rem] font-medium leading-[1.35] text-[#09090B] m-0">
              Black Carapace started with a simple observation: the people responsible for
              protecting residential communities deserve clearer tools.
            </p>
            <div className="max-w-[60ch] space-y-4 text-[1rem] leading-relaxed text-[#3D453D]">
              <p className="m-0">
                Private security is essential to daily life, yet most teams still work with paper
                logbooks, manual reports, and fragmented chat threads.
              </p>
              <p className="m-0">
                We are building software that brings structure to everyday shift operations —
                supporting field guards, giving supervisors reliable context, and keeping site
                records in the estate&apos;s hands.
              </p>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-6" delay={0.08}>
            <figure className="m-0 bc-bezel-outer-light">
              <div className="bc-bezel-inner-light overflow-hidden">
                <img
                  src="/images/field-guard-dusk.webp"
                  srcSet="/images/field-guard-dusk-800.webp 800w, /images/field-guard-dusk.webp 1200w"
                  sizes="(min-width: 1024px) 46vw, calc(100vw - 40px)"
                  alt="Uniformed Nigerian security guard standing watch before an illuminated residential estate gate at dusk"
                  width={1200}
                  height={800}
                  loading="eager"
                  decoding="async"
                  className="w-full h-auto aspect-[3/2] object-cover object-top block"
                />
                <figcaption className="border-t border-[#E4E7E2] bg-[#F7F8F5] px-5 py-3 text-[0.8125rem] text-[#565F56]">
                  Conceptual illustration — not a live deployment. Designed around night shifts and
                  clear human accountability.
                </figcaption>
              </div>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* Soft Off-White Mission & Vision Asymmetric Split */}
      <section className="surface-light bg-[#F7F8F5] text-[#09090B] py-16 sm:py-22 border-b border-[#E4E7E2]">
        <div className="bc-container grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
          <Reveal className="md:col-span-5 flex" delay={0.04}>
            <div className="bc-bezel-outer w-full">
              <div className="bc-bezel-inner h-full p-7 sm:p-9 flex flex-col justify-between space-y-4 text-[#F5F5EF]">
                <div className="text-[0.8125rem] font-medium text-[#B5CF84]">Our mission</div>
                <h2 className="text-[1.45rem] sm:text-[1.7rem] font-semibold leading-snug text-[#F5F5EF]">
                  To make private security operations more connected, accountable, and dependable.
                </h2>
              </div>
            </div>
          </Reveal>

          <Reveal className="md:col-span-7 flex" delay={0.1}>
            <div className="bc-bezel-outer-light w-full">
              <div className="bc-bezel-inner-light h-full p-7 sm:p-9 flex flex-col justify-between space-y-4">
                <div className="text-[0.8125rem] font-semibold text-[#2C4020]">Our vision</div>
                <h2 className="text-[1.45rem] sm:text-[1.7rem] font-semibold leading-snug text-[#09090B]">
                  Communities protected by coordinated teams, durable records, and technology that
                  respects people.
                </h2>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Clear Bright White Principles */}
      <section className="surface-light bg-[#FFFFFF] text-[#09090B] py-16 sm:py-22">
        <div className="bc-container grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <Reveal className="lg:col-span-4 lg:sticky lg:top-[104px] space-y-5">
            <h2 className="text-[1.75rem] sm:text-[2.15rem] font-semibold text-[#09090B]">
              How we build Black Carapace
            </h2>
            <div className="flex flex-wrap items-center gap-3.5">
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
            </div>
          </Reveal>

          <div className="lg:col-span-8 divide-y divide-[#E4E7E2] border-y border-[#E4E7E2]">
            {PRINCIPLES.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.05}>
                <div className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline">
                  <div className="sm:col-span-5 flex items-baseline gap-3">
                    <span className="bc-tabular text-[0.8125rem] font-semibold text-[#2C4020]">
                      {item.number}
                    </span>
                    <h3 className="text-[1.0625rem] font-semibold text-[#09090B]">{item.title}</h3>
                  </div>
                  <p className="sm:col-span-7 text-[0.9375rem] leading-relaxed text-[#3D453D] m-0">
                    {item.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
