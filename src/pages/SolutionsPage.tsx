import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { HeroBackdrop } from "@/components/HeroBackdrop";
import { Reveal } from "@/components/Reveal";

export function SolutionsPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-[#09090B] text-[#F5F5EF] pt-28 pb-16 sm:pt-36 sm:pb-20 border-b border-white/[0.08]">
        <HeroBackdrop />
        <div className="relative z-10 bc-container space-y-8">
          <div className="max-w-3xl space-y-5">
            <h1 className="text-[2.1rem] sm:text-[3.25rem] font-semibold leading-[1.06] tracking-[-0.035em] text-[#F5F5EF]">
              Different responsibilities. One shared shift record.
            </h1>
            <p className="max-w-[58ch] text-[1rem] sm:text-[1.125rem] leading-relaxed text-[#B8BEB5] m-0">
              Support estate committees, private security companies, and property managers around
              one clear record without exposing private staff files.
            </p>
          </div>

          <nav aria-label="Customer groups" className="flex flex-wrap gap-2.5">
            {[
              { href: "#residential-estates", label: "01 · Residential estates" },
              { href: "#security-companies", label: "02 · Private security companies" },
              { href: "#property-managers", label: "03 · Property managers" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="bc-btn bc-btn-secondary bc-btn-sm"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* 01: RESIDENTIAL ESTATES — Bright White */}
      <section
        id="residential-estates"
        className="surface-light bg-[#FFFFFF] text-[#09090B] py-16 sm:py-24 border-b border-[#E4E7E2]"
      >
        <div className="bc-container grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <Reveal className="lg:col-span-5 space-y-4">
            <div className="bc-tabular text-[0.8125rem] font-semibold text-[#2C4020]">
              01 · Residential estates
            </div>
            <h2 className="text-[1.75rem] sm:text-[2.15rem] font-semibold leading-[1.12] text-[#09090B]">
              Keep your estate&apos;s security standards when providers change
            </h2>
            <p className="text-[1rem] leading-relaxed text-[#3D453D] m-0">
              Estates often lose vital knowledge whenever guards rotate or contracts end. Black
              Carapace keeps your perimeter map, gatehouse rules, checkpoints, and incident history
              in your estate&apos;s own workspace.
            </p>
            <ul className="pt-2 space-y-2.5 text-[0.9375rem] text-[#09090B] list-none p-0 m-0">
              {[
                "Estate-owned perimeters, checkpoints, and safety history",
                "Clear separation between estate records and vendor staff files",
                "Resident updates with 15-minute delayed zone summaries (planned next)",
              ].map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2.5 h-1.5 w-1.5 rounded-full bg-[#2C4020] shrink-0"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={0.08}>
            <figure className="m-0 bc-bezel-outer-light">
              <div className="bc-bezel-inner-light overflow-hidden">
                <img
                  src="/images/who-residential-estate.webp"
                  srcSet="/images/who-residential-estate-800.webp 800w, /images/who-residential-estate.webp 1200w"
                  sizes="(min-width: 1024px) 52vw, calc(100vw - 40px)"
                  alt="Aerial view of a gated Nigerian residential estate community with modern residences and palm-lined streets"
                  width={1200}
                  height={800}
                  loading="eager"
                  decoding="async"
                  className="w-full h-auto aspect-[3/2] object-cover block"
                />
                <figcaption className="border-t border-[#E4E7E2] bg-[#F7F8F5] px-5 py-3.5 text-[0.8125rem] text-[#3D453D]">
                  <strong className="font-semibold text-[#09090B]">
                    Conceptual illustration — not a live deployment.
                  </strong>{" "}
                  Boundaries, gate posts, and historical logs remain intact across security provider
                  transitions.
                </figcaption>
              </div>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* 02: PRIVATE SECURITY COMPANIES — Soft Off-White */}
      <section
        id="security-companies"
        className="surface-light bg-[#F7F8F5] text-[#09090B] py-16 sm:py-24 border-b border-[#E4E7E2]"
      >
        <div className="bc-container space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <Reveal className="lg:col-span-6 space-y-4">
              <div className="bc-tabular text-[0.8125rem] font-semibold text-[#2C4020]">
                02 · Private security companies
              </div>
              <h2 className="text-[1.75rem] sm:text-[2.15rem] font-semibold leading-[1.12] text-[#09090B]">
                Manage multiple client sites with fair shift oversight
              </h2>
              <p className="text-[1rem] leading-relaxed text-[#3D453D] m-0">
                Coordinate shifts, confirm post coverage, and support guards across client sites —
                without blaming guards for weak cellular signal (offline syncing is in development).
              </p>
            </Reveal>

            <Reveal className="lg:col-span-6" delay={0.08}>
              <figure className="m-0 bc-bezel-outer-light">
                <div className="bc-bezel-inner-light overflow-hidden">
                  <img
                    src="/images/who-security-officer.webp"
                    srcSet="/images/who-security-officer-800.webp 800w, /images/who-security-officer.webp 1200w"
                    sizes="(min-width: 1024px) 44vw, calc(100vw - 40px)"
                    alt="Uniformed Nigerian security officer holding a patrol notepad outside a residential estate property"
                    width={1200}
                    height={800}
                    loading="eager"
                    decoding="async"
                    className="w-full h-auto aspect-[3/2] object-cover object-top block"
                  />
                  <figcaption className="border-t border-[#E4E7E2] bg-[#FFFFFF] px-5 py-3 text-[0.8125rem] text-[#565F56]">
                    Conceptual illustration — not a live deployment.
                  </figcaption>
                </div>
              </figure>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-[#E4E7E2] pt-8">
            {[
              {
                title: "Multi-site supervisor view",
                body: "Oversee assigned estates from one authenticated login without mixing site records (verified in internal testing).",
              },
              {
                title: "Fair review history",
                body: "Protect honest guards with clear shift timelines, edit logs, and signal-gap context (offline syncing in development).",
              },
              {
                title: "Private staff records",
                body: "Keep employee appraisals and internal HR files isolated between competing providers.",
              },
            ].map((pillar, idx) => (
              <Reveal key={pillar.title} delay={idx * 0.06} className="space-y-2">
                <h3 className="text-[1.0625rem] font-semibold text-[#09090B]">{pillar.title}</h3>
                <p className="text-[0.9375rem] leading-relaxed text-[#3D453D] m-0">
                  {pillar.body}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 03: PROPERTY & FACILITY MANAGERS — Dark Charcoal Contrast Band */}
      <section
        id="property-managers"
        className="bg-[#111312] text-[#F5F5EF] py-16 sm:py-24 border-b border-white/[0.08]"
      >
        <div className="bc-container grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <Reveal className="lg:col-span-6">
            <figure className="m-0 bc-bezel-outer">
              <div className="bc-bezel-inner overflow-hidden">
                <img
                  src="/images/who-facility-gatehouse.webp"
                  srcSet="/images/who-facility-gatehouse-800.webp 800w, /images/who-facility-gatehouse.webp 1200w"
                  sizes="(min-width: 1024px) 46vw, calc(100vw - 40px)"
                  alt="Architectural estate gatehouse and entry canopy at golden hour"
                  width={1200}
                  height={800}
                  loading="eager"
                  decoding="async"
                  className="w-full h-auto aspect-[3/2] object-cover block"
                />
                <figcaption className="border-t border-white/[0.07] bg-[#0D0F0E] px-5 py-3 text-[0.8125rem] text-[#8D948B]">
                  Conceptual illustration — not a live deployment.
                </figcaption>
              </div>
            </figure>
          </Reveal>

          <Reveal className="lg:col-span-6 space-y-5" delay={0.08}>
            <div className="bc-tabular text-[0.8125rem] font-medium text-[#B5CF84]">
              03 · Property and facility managers
            </div>
            <h2 className="text-[1.75rem] sm:text-[2.15rem] font-semibold leading-[1.12] text-[#F5F5EF]">
              Audit gatehouse coverage and incidents without chasing threads
            </h2>
            <p className="text-[1rem] leading-relaxed text-[#B8BEB5] m-0">
              Replace weekly word-of-mouth updates and scattered chat messages with a clear log of
              gate coverage, patrol checks, and incident handovers.
            </p>

            <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {[
                {
                  label: "Honest activity records",
                  detail:
                    "Separates completed patrols from pending offline uploads or signal gaps (offline syncing in development).",
                },
                {
                  label: "Escalation audit trail (in development)",
                  detail:
                    "Designed to record incident timestamps and confirmed supervisor acknowledgement.",
                },
                {
                  label: "Consistent daily standards",
                  detail:
                    "Keeps handover and checkpoint documentation uniform across every gatehouse and perimeter sector.",
                },
              ].map((row) => (
                <div key={row.label} className="py-3.5 space-y-1">
                  <div className="text-[0.9375rem] font-semibold text-[#F5F5EF]">{row.label}</div>
                  <p className="text-[0.875rem] text-[#B8BEB5] m-0">{row.detail}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Closing CTA Band — Bright White */}
      <section className="surface-light bg-[#FFFFFF] text-[#09090B] py-16 sm:py-20">
        <Reveal>
          <div className="bc-container flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="max-w-2xl space-y-2">
            <h2 className="text-[1.6rem] sm:text-[1.9rem] font-semibold text-[#09090B]">
              Evaluating Black Carapace for your estate or security team?
            </h2>
            <p className="text-[1rem] text-[#3D453D] m-0">
              Share your site setup to discuss an early-access pilot.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3.5 shrink-0">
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
          </div>
        </Reveal>
      </section>
    </>
  );
}
