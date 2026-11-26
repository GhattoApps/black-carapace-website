import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const PRINCIPLES = [
  {
    title: "People first",
    body: "Software should support the judgment, dignity and safety of security personnel — never trap them behind rigid rules or expose them to unnecessary risk.",
  },
  {
    title: "Accountability with fairness",
    body: "Reliable operational records protect honest Guards from unfair blame just as much as they give estate management clarity on shift execution.",
  },
  {
    title: "Practical innovation",
    body: "Every workflow is shaped around real working conditions: night shifts, intermittent cellular data, everyday smartphones and clear escalation.",
  },
  {
    title: "Privacy by design",
    body: "Access is scoped to each role and estate. Sensitive operational records, personal details and resident views are strictly separated.",
  },
  {
    title: "Continuous improvement",
    body: "Black Carapace is being built carefully through phased engineering milestones, hardware testing and transparent iteration rather than rushed claims.",
  },
];

export function AboutPage() {
  return (
    <>
      <section className="bg-[#101311] text-[#F5F5EF] py-16 md:py-24 border-b border-[rgba(245,245,239,0.12)]">
        <div className="bc-container max-w-4xl">
          <p className="bc-eyebrow text-[#B5CF84] m-0">ABOUT BLACK CARAPACE</p>
          <h1 className="mt-4 text-[2.25rem] sm:text-[3.1rem] font-semibold leading-[1.1] text-[#F5F5EF]">
            Building a better standard for everyday security.
          </h1>
        </div>
      </section>

      <section className="surface-light bg-[#F5F5EF] text-[#101311] py-16 md:py-24">
        <div className="bc-container grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6 space-y-5 text-[1.0625rem] leading-relaxed text-[#232923]">
            <p className="m-0">
              Black Carapace was conceived around a simple observation: the people responsible for
              protecting our communities deserve better tools.
            </p>
            <p className="m-0">
              Private security operations are essential to everyday life, yet the systems
              supporting them often remain fragmented, manual and difficult to coordinate.
            </p>
            <p className="m-0">
              We believe security can be more organized, transparent and accountable without losing
              sight of the people who make it possible.
            </p>
            <p className="m-0">
              Our goal is to build technology that supports security personnel, empowers management
              teams and contributes to more confidently managed communities.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-[8px] border border-[#D9DDD4] bg-[#FFFFFF]">
              <img
                src="/images/field-guard-dusk.webp"
                alt="Nigerian security guard walking along a quiet, warmly lit residential estate pathway at dusk"
                width={1400}
                height={933}
                loading="lazy"
                decoding="async"
                className="w-full h-auto aspect-[3/2] object-cover block"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="surface-light bg-[#FFFFFF] text-[#101311] py-16 md:py-24 border-t border-[#D9DDD4]">
        <div className="bc-container grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14">
          <Reveal>
            <div className="border-t-2 border-[#101311] pt-6 space-y-3">
              <p className="bc-eyebrow text-[#3D453D] m-0">OUR MISSION</p>
              <h2 className="text-[1.625rem] font-semibold leading-snug text-[#101311]">
                To make private security operations more connected, accountable and dependable.
              </h2>
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <div className="border-t-2 border-[#232923] pt-6 space-y-3">
              <p className="bc-eyebrow text-[#3D453D] m-0">OUR VISION</p>
              <h2 className="text-[1.625rem] font-semibold leading-snug text-[#101311]">
                A future where the places people live and work are protected by better-coordinated
                teams, clearer information and responsible technology.
              </h2>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="surface-light bg-[#F5F5EF] text-[#101311] py-16 md:py-24 border-t border-[#D9DDD4]">
        <div className="bc-container space-y-10">
          <Reveal>
            <div className="max-w-2xl">
              <p className="bc-eyebrow text-[#3D453D] m-0">OUR PRINCIPLES</p>
              <h2 className="mt-3 text-[2rem] font-semibold text-[#101311]">
                How we build Black Carapace
              </h2>
            </div>
          </Reveal>

          <div className="divide-y divide-[#D9DDD4] border-y border-[#D9DDD4]">
            {PRINCIPLES.map((item) => (
              <Reveal key={item.title}>
                <div className="py-6 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-baseline">
                  <h3 className="md:col-span-4 text-[1.125rem] font-semibold text-[#101311]">
                    {item.title}
                  </h3>
                  <p className="md:col-span-8 text-[0.9375rem] leading-relaxed text-[#3D453D] m-0">
                    {item.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="pt-4">
            <Link to="/contact" className="bc-btn bc-btn-dark">
              <span>Get in touch</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
