import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";

export function SolutionsPage() {
  return (
    <>
      <section className="bg-[#101311] text-[#F5F5EF] py-18 md:py-26 border-b border-[rgba(245,245,239,0.12)]">
        <div className="bc-container space-y-8">
          <div className="max-w-4xl">
            <p className="bc-eyebrow text-[#B5CF84] m-0">SOLUTIONS</p>
            <h1 className="mt-4 text-[2.2rem] sm:text-[3.1rem] font-semibold leading-[1.08] text-[#F5F5EF]">
              Different responsibilities. One shared purpose.
            </h1>
            <p className="mt-5 max-w-2xl text-[1.0625rem] leading-relaxed text-[#D9DDD4]">
              Support estate committees, private security companies and property managers around one
              shared operational record.
            </p>
          </div>

          <nav aria-label="Customer groups" className="flex flex-wrap gap-3 pt-2">
            {[
              { href: "#residential-estates", label: "01 · Residential estates" },
              { href: "#security-companies", label: "02 · Private security companies" },
              { href: "#property-managers", label: "03 · Property managers" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="inline-flex min-h-[44px] items-center rounded-sm border border-[rgba(245,245,239,0.28)] px-4 py-2 text-[0.875rem] font-medium text-[#F5F5EF] hover:border-[#B5CF84] hover:text-[#B5CF84] transition-colors duration-150"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* 01: RESIDENTIAL ESTATES — Asymmetric Split + Continuity Bar (Warm Ivory) */}
      <section
        id="residential-estates"
        className="surface-light bg-[#F5F5EF] text-[#101311] py-18 md:py-26 border-b border-[#D9DDD4]"
      >
        <div className="bc-container grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-5">
            <Reveal>
              <p className="bc-eyebrow text-[#3D453D] m-0">01 · RESIDENTIAL ESTATES</p>
              <h2 className="mt-3 text-[1.8rem] sm:text-[2.25rem] font-semibold leading-[1.12] text-[#101311]">
                Keep your estate&apos;s security standards, even when vendors change
              </h2>
              <p className="mt-4 text-[1rem] leading-relaxed text-[#3D453D]">
                Estates often lose vital knowledge whenever guards rotate or contracts end. Black
                Carapace keeps your perimeter map, gatehouse rules, checkpoints and incident history
                in your estate&apos;s own workspace.
              </p>
              <ul className="mt-5 space-y-2.5 text-[0.9375rem] text-[#101311] list-none p-0 m-0">
                {[
                  "Estate-owned perimeters, checkpoints and safety history",
                  "Clear separation between estate records and vendor staff files",
                  "Planned resident updates with 15-minute delayed zone summaries",
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-1.5 w-1.5 rounded-full bg-[#232923] shrink-0"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={0.04}>
              <figure className="m-0 overflow-hidden rounded-[8px] border border-[#D9DDD4] bg-[#FFFFFF]">
                <img
                  src="/images/who-residential-estate.webp"
                  srcSet="/images/who-residential-estate-800.webp 800w, /images/who-residential-estate.webp 1200w"
                  sizes="(min-width: 1024px) 55vw, calc(100vw - 40px)"
                  alt="Aerial golden-hour view of a gated Nigerian residential estate community with white modern residences and palm-lined streets"
                  width={1200}
                  height={800}
                  loading="eager"
                  decoding="async"
                  className="w-full h-auto aspect-[3/2] object-cover block"
                />
                <figcaption className="border-t border-[#D9DDD4] px-5 py-3.5 text-[0.8125rem] text-[#3D453D]">
                  <strong className="font-semibold text-[#101311]">Estate continuity:</strong>{" "}
                  boundaries, gate posts and historical logs remain intact across security provider
                  transitions.
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 02: PRIVATE SECURITY COMPANIES — Editorial Lead + 3-Column Pillars (Editorial White) */}
      <section
        id="security-companies"
        className="surface-light bg-[#FFFFFF] text-[#101311] py-18 md:py-26 border-b border-[#D9DDD4]"
      >
        <div className="bc-container space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <Reveal>
                <p className="bc-eyebrow text-[#3D453D] m-0">02 · PRIVATE SECURITY COMPANIES</p>
                <h2 className="mt-3 text-[1.8rem] sm:text-[2.25rem] font-semibold leading-[1.12] text-[#101311]">
                  Manage multiple client sites with fair, verifiable oversight
                </h2>
                <p className="mt-4 max-w-[60ch] text-[1rem] leading-relaxed text-[#3D453D]">
                  Coordinate shifts, verify post coverage and support guards across client sites —
                  without unfair micromanagement or lost logs in weak-signal areas.
                </p>
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <Reveal delay={0.04}>
                <div className="overflow-hidden rounded-[8px] border border-[#D9DDD4] bg-[#F5F5EF]">
                  <img
                    src="/images/who-security-officer.webp"
                    srcSet="/images/who-security-officer-800.webp 800w, /images/who-security-officer.webp 1200w"
                    sizes="(min-width: 1024px) 40vw, calc(100vw - 40px)"
                    alt="Smiling uniformed Nigerian security officer holding a patrol notepad outside a residential estate property"
                    width={1200}
                    height={800}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-auto aspect-[3/2] object-cover object-top block"
                  />
                </div>
              </Reveal>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-[#D9DDD4] pt-9">
            {[
              {
                title: "Multi-site supervisor view",
                body: "Oversee every assigned estate from one authenticated login without mixing site records.",
              },
              {
                title: "Fair review history",
                body: "Protect honest guards with clear shift timelines, edit logs and a 7-day dispute window.",
              },
              {
                title: "Private staff records",
                body: "Keep employee appraisals and internal HR files strictly isolated between competing providers.",
              },
            ].map((pillar) => (
              <div key={pillar.title} className="space-y-2">
                <h3 className="text-[1.125rem] font-semibold text-[#101311]">{pillar.title}</h3>
                <p className="text-[0.9375rem] leading-relaxed text-[#3D453D] m-0">
                  {pillar.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 03: PROPERTY & FACILITY MANAGERS — Dark Graphite Contrast Section */}
      <section
        id="property-managers"
        className="bg-[#232923] text-[#F5F5EF] py-18 md:py-26 border-b border-[rgba(245,245,239,0.14)]"
      >
        <div className="bc-container grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6">
            <Reveal>
              <div className="overflow-hidden rounded-[8px] border border-[rgba(245,245,239,0.16)] bg-[#101311]">
                <img
                  src="/images/who-facility-gatehouse.webp"
                  srcSet="/images/who-facility-gatehouse-800.webp 800w, /images/who-facility-gatehouse.webp 1200w"
                  sizes="(min-width: 1024px) 48vw, calc(100vw - 40px)"
                  alt="Architectural estate gatehouse and entry canopy at golden hour"
                  width={1200}
                  height={800}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto aspect-[3/2] object-cover block"
                />
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <Reveal delay={0.04}>
              <p className="bc-eyebrow text-[#B5CF84] m-0">03 · PROPERTY AND FACILITY MANAGERS</p>
              <h2 className="mt-3 text-[1.8rem] sm:text-[2.25rem] font-semibold leading-[1.12] text-[#F5F5EF]">
                Audit gatehouse coverage and incidents without chasing threads
              </h2>
              <p className="mt-4 text-[1rem] leading-relaxed text-[#D9DDD4]">
                Replace weekly word-of-mouth updates and scattered chat messages with a clear,
                verifiable log of gate coverage, patrol completion and incident handling.
              </p>

              <div className="mt-6 divide-y divide-[rgba(245,245,239,0.14)] border-y border-[rgba(245,245,239,0.14)]">
                {[
                  {
                    label: "Honest activity records",
                    detail: "Separates verified patrols from pending offline uploads or signal gaps.",
                  },
                  {
                    label: "Escalation audit trail",
                    detail: "Records incident timestamps and confirmed supervisor acknowledgement.",
                  },
                  {
                    label: "Consistent daily standards",
                    detail: "Keeps documentation uniform across every gatehouse and perimeter sector.",
                  },
                ].map((row) => (
                  <div key={row.label} className="py-3.5 space-y-1">
                    <div className="text-[0.9375rem] font-semibold text-[#F5F5EF]">{row.label}</div>
                    <p className="text-[0.875rem] text-[#C2C8BC] m-0">{row.detail}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="surface-light bg-[#FFFFFF] text-[#101311] py-16 md:py-20">
        <div className="bc-container flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="text-[1.65rem] sm:text-[1.85rem] font-semibold text-[#101311]">
              Evaluating Black Carapace for your estate or security team?
            </h2>
            <p className="mt-2 text-[1rem] text-[#3D453D] m-0">
              Tell us about your sites to join our early-access pilot conversations.
            </p>
          </div>
          <Link to="/contact" className="bc-btn bc-btn-dark self-start md:self-center">
            <span>Request early access</span>
            <ArrowRight size={16} className="bc-btn-arrow" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
