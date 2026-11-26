import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const PRINCIPLES = [
  {
    number: "01",
    title: "People first",
    body: "Software should support guards' judgment, dignity and safety — never trap them in rigid rules or put them at risk.",
  },
  {
    number: "02",
    title: "Accountability with fairness",
    body: "Accurate shift records protect honest guards from unfair blame while giving managers clear visibility.",
  },
  {
    number: "03",
    title: "Practical innovation",
    body: "Every screen is built for real conditions: night patrols, patchy cellular signal, everyday phones and fast escalation.",
  },
  {
    number: "04",
    title: "Privacy by design",
    body: "Access stays strictly scoped to each role and estate. Operational logs, staff HR files and resident views stay separate.",
  },
  {
    number: "05",
    title: "Continuous improvement",
    body: "We build carefully through phased testing and open milestones rather than rushing or overpromising.",
  },
];

export function AboutPage() {
  return (
    <>
      <section className="bg-[#101311] text-[#F5F5EF] py-18 md:py-26 border-b border-[rgba(245,245,239,0.12)]">
        <div className="bc-container max-w-4xl">
          <p className="bc-eyebrow text-[#B5CF84] m-0">ABOUT BLACK CARAPACE</p>
          <h1 className="mt-4 text-[2.2rem] sm:text-[3.1rem] font-semibold leading-[1.08] text-[#F5F5EF]">
            Built for the people who keep communities safe.
          </h1>
        </div>
      </section>

      {/* Editorial Manifesto + Guard Dusk Photography */}
      <section className="surface-light bg-[#F5F5EF] text-[#101311] py-16 md:py-22">
        <div className="bc-container grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-6 space-y-6">
            <p className="pb-6 border-b border-[#D9DDD4] text-[1.3125rem] sm:text-[1.5rem] font-medium leading-[1.35] text-[#101311] m-0">
              Black Carapace started with a simple observation: the people responsible for
              protecting residential communities deserve better tools.
            </p>
            <div className="max-w-[65ch] space-y-4 text-[1rem] leading-relaxed text-[#3D453D]">
              <p className="m-0">
                Private security is essential to daily life, yet most teams still work with paper
                logbooks, manual reports and fragmented tools.
              </p>
              <p className="m-0">
                We are building software that brings structure and clarity to everyday operations —
                supporting field guards, empowering supervisors and giving communities greater
                assurance.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <figure className="m-0 overflow-hidden rounded-[8px] border border-[#D9DDD4] bg-[#FFFFFF]">
              <img
                src="/images/field-guard-dusk.webp"
                srcSet="/images/field-guard-dusk-800.webp 800w, /images/field-guard-dusk.webp 1200w"
                sizes="(min-width: 1024px) 48vw, calc(100vw - 40px)"
                alt="Uniformed Nigerian security guard standing watch before an illuminated modern residential estate gate at dusk"
                width={1200}
                height={800}
                loading="eager"
                decoding="async"
                className="w-full h-auto aspect-[3/2] object-cover object-top block"
              />
              <figcaption className="border-t border-[#D9DDD4] px-5 py-3 text-[0.8125rem] text-[#3D453D]">
                Designed around real operational conditions: night shifts, intermittent signal and
                human accountability.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Balanced Asymmetric Mission & Vision */}
      <section className="surface-light bg-[#FFFFFF] text-[#101311] py-16 md:py-22 border-t border-[#D9DDD4]">
        <div className="bc-container grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
          <Reveal className="md:col-span-5 h-full">
            <div className="h-full rounded-[8px] bg-[#101311] p-7 sm:p-9 text-[#F5F5EF] flex flex-col justify-between space-y-4">
              <p className="bc-eyebrow text-[#B5CF84] m-0">OUR MISSION</p>
              <h2 className="text-[1.5rem] sm:text-[1.75rem] font-semibold leading-snug text-[#F5F5EF]">
                To make private security operations more connected, accountable and dependable.
              </h2>
            </div>
          </Reveal>

          <Reveal delay={0.04} className="md:col-span-7 h-full">
            <div className="h-full rounded-[8px] border border-[#D9DDD4] bg-[#F5F5EF] p-7 sm:p-9 flex flex-col justify-between space-y-4">
              <p className="bc-eyebrow text-[#3D453D] m-0">OUR VISION</p>
              <h2 className="text-[1.5rem] sm:text-[1.75rem] font-semibold leading-snug text-[#101311]">
                Communities protected by well-coordinated teams, reliable records and technology
                that respects people.
              </h2>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4/8 Principles Split */}
      <section className="surface-light bg-[#F5F5EF] text-[#101311] py-16 md:py-22 border-t border-[#D9DDD4]">
        <div className="bc-container grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-[104px] space-y-5">
            <div>
              <p className="bc-eyebrow text-[#3D453D] m-0">OUR PRINCIPLES</p>
              <h2 className="mt-3 text-[1.9rem] sm:text-[2.2rem] font-semibold text-[#101311]">
                How we build Black Carapace
              </h2>
            </div>
            <Link to="/contact" className="bc-btn bc-btn-dark inline-flex">
              <span>Request early access</span>
              <ArrowRight size={16} className="bc-btn-arrow" aria-hidden="true" />
            </Link>
          </div>

          <div className="lg:col-span-8 divide-y divide-[#D9DDD4] border-y border-[#D9DDD4]">
            {PRINCIPLES.map((item) => (
              <Reveal key={item.title}>
                <div className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline">
                  <div className="sm:col-span-5 flex items-baseline gap-3">
                    <span className="bc-tabular text-[0.8125rem] font-semibold text-[#555F55]">
                      {item.number}
                    </span>
                    <h3 className="text-[1.125rem] font-semibold text-[#101311]">{item.title}</h3>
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
