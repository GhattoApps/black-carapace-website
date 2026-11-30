import { Link } from "react-router-dom";
import { ArrowUpRight, Building2, Check, Clock, Lock, ShieldCheck } from "lucide-react";
import { HeroBackdrop } from "@/components/HeroBackdrop";
import { MobileAppExpandSection } from "@/components/MobileAppExpandSection";
import { PricingSection } from "@/components/PricingSection";
import { ProductPreview } from "@/components/ProductPreview";
import { Reveal } from "@/components/Reveal";
import { ShiftCoverageChart } from "@/components/ShiftCoverageChart";
import { WorldMapBackdrop } from "@/components/WorldMapBackdrop";

const HERO_DETAILS = [
  {
    title: "Guard Mobile App",
    detail: "Night-first patrol & incident logging (offline syncing in dev)",
  },
  {
    title: "Supervisor Command",
    detail: "Clear shift timelines & two-factor review",
  },
  {
    title: "Estate Continuity",
    detail: "Boundaries & logs owned by the estate",
  },
];

const SOLUTION_HIGHLIGHTS = [
  { label: "Estate-Owned Records", Icon: Building2 },
  { label: "Verified Shift Timelines", Icon: Clock },
  { label: "Two-Factor Oversight", Icon: Lock },
  { label: "Built for Night Shifts", Icon: ShieldCheck },
];

const NIGHT_SHIFT_TIMELINE = [
  {
    time: "18:30",
    title: "Shift handover",
    body: "Fixed gate post confirmed with low-glare guard workflow and handover notes.",
  },
  {
    time: "22:08",
    title: "Perimeter check",
    body: "Timed sector patrol logged with private in-app photo and maintenance note.",
  },
  {
    time: "22:14",
    title: "Weak cellular signal",
    body: "Check-ins queue locally instead of penalizing guards (offline syncing in development).",
  },
  {
    time: "06:30",
    title: "Morning review & archive",
    body: "Supervisor reconciles the shift timeline; the estate retains the full record.",
  },
];

const AUDIENCES = [
  {
    title: "Residential estates",
    body: "Keep estate boundaries, gate standards, and shift history in your committee's workspace even when guard firms change.",
    image: "/images/who-residential-estate.webp",
    image800: "/images/who-residential-estate-800.webp",
    alt: "Aerial view of a gated Nigerian residential estate community with modern residences and palm-lined streets",
    imgPos: "object-center",
    linkLabel: "For residential estates",
    to: "/solutions#residential-estates",
  },
  {
    title: "Private security companies",
    body: "Coordinate shifts, confirm post coverage across client estates, and keep staff HR records private to your firm.",
    image: "/images/who-security-officer.webp",
    image800: "/images/who-security-officer-800.webp",
    alt: "Uniformed Nigerian security officer holding a patrol notepad outside a residential estate property",
    imgPos: "object-top",
    linkLabel: "For security companies",
    to: "/solutions#security-companies",
  },
  {
    title: "Property and facility managers",
    body: "Replace word-of-mouth updates with structured daily logs of gate coverage, patrols, and incident handovers.",
    image: "/images/who-facility-gatehouse.webp",
    image800: "/images/who-facility-gatehouse-800.webp",
    alt: "Architectural estate gatehouse and entry canopy at golden hour",
    imgPos: "object-center",
    linkLabel: "For property managers",
    to: "/solutions#property-managers",
  },
];

const CONTINUITY_GUARDRAILS = [
  {
    title: "Two-factor supervisor access",
    detail: "Authenticated web portal sign-in verified in internal testing.",
  },
  {
    title: "Private in-app photo storage",
    detail: "Patrol images stay inside the guard app rather than personal phone galleries.",
  },
  {
    title: "Fair signal-gap distinction",
    detail: "Separates weak cellular coverage from missed checks (offline syncing in development).",
  },
  {
    title: "Guard safety overrides & escalation",
    detail: "No-flash night controls and emergency escalation routing (in development).",
  },
];

export function HomePage() {
  return (
    <>
      {/* 1. SAAS HERO + SCROLL-GROWING FULL-STAGE MAP CONSOLE (Dark #09090B) */}
      <section
        className="relative overflow-hidden bg-[#09090B] text-[#F5F5EF] pt-24 pb-16 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28"
        aria-labelledby="hero-heading"
      >
        <HeroBackdrop />

        <div className="relative z-10 bc-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
            <div className="lg:col-span-7 space-y-5 sm:space-y-6">
              <h1
                id="hero-heading"
                className="text-[2.2rem] min-[375px]:text-[2.55rem] sm:text-[3.5rem] lg:text-[4.25rem] font-semibold tracking-[-0.035em] leading-[1.04] text-[#F5F5EF]"
              >
                A clear record of every security shift.
              </h1>

              <p className="max-w-[54ch] text-[1rem] sm:text-[1.125rem] leading-relaxed text-[#B8BEB5] m-0">
                Guards log patrols, incidents, and shift handovers, supervisors review the
                timeline, and estates keep the record even when security providers change.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/contact"
                  className="group bc-btn bc-btn-primary bc-btn-primary-chip w-full sm:w-auto"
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
                <Link to="/how-it-works" className="bc-btn bc-btn-secondary w-full sm:w-auto">
                  See how it works
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 border-t lg:border-t-0 lg:border-l border-white/[0.1] pt-6 lg:pt-0 lg:pl-8 divide-y divide-white/[0.08]">
              {HERO_DETAILS.map((item) => (
                <div key={item.title} className="py-3 first:pt-0 last:pb-0 space-y-0.5">
                  <div className="text-[0.8125rem] font-semibold text-[#B5CF84]">
                    {item.title}
                  </div>
                  <p className="text-[0.875rem] leading-snug text-[#B8BEB5] m-0">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8 mt-10 sm:mt-14">
          <ProductPreview />
        </div>
      </section>

      {/* 2. 50/50 EDITORIAL SOLUTION & ABOUT US SPLIT (Bright White #FFFFFF) */}
      <section
        className="surface-light bg-[#FFFFFF] text-[#09090B] border-t border-[#E4E7E2]"
        aria-labelledby="solution-split-heading"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 lg:min-h-[100svh]">
          <div className="relative min-h-[360px] sm:min-h-[460px] lg:min-h-[100svh] overflow-hidden bg-[#111312]">
            <img
              src="/images/field-guard-dusk.webp"
              srcSet="/images/field-guard-dusk-800.webp 800w, /images/field-guard-dusk.webp 1200w"
              sizes="(min-width: 1024px) 50vw, 100vw"
              alt="Uniformed Nigerian security guard standing watch before an illuminated residential estate gate at dusk"
              width={1200}
              height={800}
              loading="eager"
              decoding="async"
              className="h-full w-full object-cover object-top block"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#09090B]/80 via-[#09090B]/30 to-transparent"
            />
            <div className="absolute bottom-4 left-5 right-5 text-[0.75rem] text-[#D9DDD4]">
              Conceptual visual — not a live deployment
            </div>
          </div>

          <div className="bg-[#FFFFFF] px-6 py-16 sm:px-12 sm:py-24 lg:px-16 xl:px-24 flex items-center">
            <Reveal className="w-full max-w-[540px] space-y-7" delay={0.05}>
              <h2
                id="solution-split-heading"
                className="text-[2.1rem] sm:text-[2.75rem] lg:text-[3.1rem] leading-[1.06] tracking-[-0.03em] text-[#09090B]"
              >
                <span className="block font-normal text-[#3D453D]">
                  Connected Security Operations
                </span>
                <span className="block font-semibold text-[#09090B]">
                  Built for Every Estate
                </span>
              </h2>

              <p className="text-[1.0625rem] font-medium leading-relaxed text-[#09090B] m-0">
                Security visibility shouldn&apos;t depend on late-night phone calls or paper
                gatebooks.
              </p>

              <p className="text-[0.9375rem] leading-relaxed text-[#3D453D] m-0">
                Black Carapace connects field guards, supervisors, and estate committees in one
                clear record — delivering verifiable patrol coverage while keeping permanent site
                history in the estate&apos;s hands.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 pt-2">
                {SOLUTION_HIGHLIGHTS.map(({ label, Icon }) => (
                  <div key={label} className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#C9DB9F] bg-[#EEF4E1] text-[#2C4020]"
                    >
                      <Icon size={18} strokeWidth={1.75} />
                    </span>
                    <span className="text-[0.9375rem] font-semibold text-[#09090B]">
                      {label}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-3 flex flex-wrap items-center gap-5">
                <Link
                  to="/about"
                  className="group bc-btn bc-btn-dark bc-btn-primary-chip w-full sm:w-auto"
                >
                  <span>About Black Carapace</span>
                  <span className="bc-btn-icon-chip" aria-hidden="true">
                    <ArrowUpRight
                      size={14}
                      strokeWidth={2.2}
                      className="transition-transform duration-200 group-hover:translate-x-[0.5px] group-hover:-translate-y-[0.5px]"
                    />
                  </span>
                </Link>
                <Link to="/solutions" className="bc-link-quiet-light">
                  Explore solutions
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. SOFT OFF-WHITE SECTION: OPERATIONAL ARCHITECTURE BENTO */}
      <section
        className="surface-light bg-[#F7F8F5] text-[#09090B] py-20 sm:py-28 border-t border-[#E4E7E2]"
        aria-labelledby="architecture-heading"
      >
        <div className="bc-container space-y-10 sm:space-y-12">
          <Reveal className="max-w-2xl space-y-3">
            <h2
              id="architecture-heading"
              className="text-[1.8rem] sm:text-[2.35rem] font-semibold leading-[1.1] text-[#09090B]"
            >
              Built for how security shifts actually run.
            </h2>
            <p className="text-[1rem] leading-relaxed text-[#3D453D] m-0">
              Most estates rely on paper logbooks and scattered messages. Black Carapace structures
              every shift from gate handover to committee history.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <Reveal className="lg:col-span-7 flex" delay={0.04}>
              <div className="bc-bezel-outer-light w-full">
                <div className="bc-bezel-inner-light h-full p-6 sm:p-8 flex flex-col justify-between gap-6">
                  <div className="space-y-2">
                    <h3 className="text-[1.25rem] sm:text-[1.4rem] font-semibold text-[#09090B]">
                      From scattered logbooks to one shift timeline
                    </h3>
                    <p className="text-[0.9375rem] leading-relaxed text-[#3D453D] m-0 max-w-[54ch]">
                      Patrol timings, gate handovers, and private in-app site photos stay together in
                      one chronological log rather than across personal chat threads.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div className="rounded-[10px] border border-[#E4E7E2] bg-[#F7F8F5] p-4 space-y-2">
                      <div className="text-[0.8125rem] font-semibold text-[#565F56]">
                        Without structured records
                      </div>
                      <ul className="space-y-1.5 text-[0.875rem] text-[#3D453D] list-none p-0 m-0">
                        <li>Paper books stay at the gatehouse</li>
                        <li>Photos mix into personal phone galleries</li>
                        <li>Gaps only surface after an incident</li>
                      </ul>
                    </div>

                    <div className="rounded-[10px] border border-[#09090B] bg-[#09090B] p-4 space-y-2 text-[#F5F5EF]">
                      <div className="text-[0.8125rem] font-semibold text-[#B5CF84]">
                        With Black Carapace
                      </div>
                      <ul className="space-y-1.5 text-[0.875rem] text-[#F5F5EF] list-none p-0 m-0">
                        <li>Timed checkpoints and handover notes</li>
                        <li>Private in-app photo storage</li>
                        <li>Searchable history per gate and sector</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal className="lg:col-span-5 flex" delay={0.1}>
              <div className="bc-bezel-outer-light w-full">
                <div className="bc-bezel-inner-light h-full p-6 sm:p-8 flex flex-col justify-between gap-6">
                  <div className="space-y-2">
                    <h3 className="text-[1.25rem] sm:text-[1.4rem] font-semibold text-[#09090B]">
                      Estate &amp; vendor separation
                    </h3>
                    <p className="text-[0.9375rem] leading-relaxed text-[#3D453D] m-0">
                      Estate maps and incident records stay with the estate, while each security
                      company keeps its staff HR files private.
                    </p>
                  </div>

                  <div className="space-y-2.5">
                    <div className="rounded-[10px] border border-[#E4E7E2] bg-[#F7F8F5] px-4 py-3 flex items-center justify-between gap-3">
                      <div>
                        <div className="text-[0.875rem] font-semibold text-[#09090B]">
                          Estate workspace
                        </div>
                        <div className="text-[0.8125rem] text-[#3D453D]">
                          Boundaries, gate posts, shift history
                        </div>
                      </div>
                      <span className="rounded-full bg-[#EEF4E1] border border-[#C9DB9F] px-2.5 py-0.5 text-[0.75rem] font-semibold text-[#2C4020] shrink-0">
                        Estate owned
                      </span>
                    </div>

                    <div className="flex items-center justify-center gap-2 py-0.5 text-[0.75rem] text-[#565F56]">
                      <Lock size={13} className="text-[#2C4020]" aria-hidden="true" />
                      <span>Isolated workspace boundary</span>
                    </div>

                    <div className="rounded-[10px] border border-[#E4E7E2] bg-[#FFFFFF] px-4 py-3 flex items-center justify-between gap-3">
                      <div>
                        <div className="text-[0.875rem] font-semibold text-[#09090B]">
                          Security provider scope
                        </div>
                        <div className="text-[0.8125rem] text-[#3D453D]">
                          Staff rosters, internal appraisals
                        </div>
                      </div>
                      <span className="text-[0.75rem] font-medium text-[#565F56] shrink-0">
                        Vendor private
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal className="lg:col-span-12" delay={0.14}>
              <div className="bc-bezel-outer-light">
                <div className="bc-bezel-inner-light grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#E4E7E2]">
                  <div className="p-6 space-y-1.5">
                    <div className="inline-block rounded-full bg-[#EEF4E1] border border-[#C9DB9F] px-2.5 py-0.5 text-[0.75rem] font-semibold text-[#2C4020]">
                      Tested internally
                    </div>
                    <h3 className="text-[1.0625rem] font-semibold text-[#09090B]">
                      Supervisor web portal
                    </h3>
                    <p className="text-[0.875rem] leading-relaxed text-[#3D453D] m-0">
                      Two-factor sign-in, multi-estate switching, and approval-based guard onboarding
                      are verified in internal testing.
                    </p>
                  </div>

                  <div className="p-6 space-y-1.5">
                    <div className="text-[0.75rem] font-semibold text-[#565F56]">In development</div>
                    <h3 className="text-[1.0625rem] font-semibold text-[#09090B]">
                      Offline syncing
                    </h3>
                    <p className="text-[0.875rem] leading-relaxed text-[#3D453D] m-0">
                      Queues check-ins first and photos second during signal drops so signal gaps are
                      not misread as missed patrols.
                    </p>
                  </div>

                  <div className="p-6 space-y-1.5">
                    <div className="text-[0.75rem] font-semibold text-[#565F56]">In development</div>
                    <h3 className="text-[1.0625rem] font-semibold text-[#09090B]">
                      Emergency escalation
                    </h3>
                    <p className="text-[0.875rem] leading-relaxed text-[#3D453D] m-0">
                      Direct backup routing, tiered supervisor escalation, and field device safety
                      testing are in active development.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. STORYTELLING SECTION A: WORLD-MAP BACKDROP + NIGHT-SHIFT TIMELINE (Dark #09090B) */}
      <section
        className="relative overflow-hidden bg-[#09090B] text-[#F5F5EF] py-20 sm:py-28 border-t border-white/[0.08]"
        aria-labelledby="night-shift-story-heading"
      >
        <WorldMapBackdrop />

        <div className="relative z-10 bc-container space-y-12">
          <Reveal className="max-w-2xl space-y-3">
            <h2
              id="night-shift-story-heading"
              className="text-[1.8rem] sm:text-[2.35rem] font-semibold leading-[1.1] text-[#F5F5EF]"
            >
              One night shift. Four clear checkpoints. Zero guesswork.
            </h2>
            <p className="text-[1rem] leading-relaxed text-[#B8BEB5] m-0">
              Follow how a 12-hour shift moves from gatehouse handover through patchy mobile signal
              to an audited morning record.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-5 divide-y divide-white/[0.08] border-y border-white/[0.08] bg-[#09090B]/70">
              {NIGHT_SHIFT_TIMELINE.map((step, idx) => (
                <Reveal key={step.time} delay={idx * 0.06}>
                  <div className="py-5 flex items-baseline gap-4">
                    <span className="bc-tabular text-[0.875rem] font-semibold text-[#B5CF84] shrink-0">
                      {step.time}
                    </span>
                    <div className="space-y-1">
                      <h3 className="text-[1.0625rem] font-semibold text-[#F5F5EF]">
                        {step.title}
                      </h3>
                      <p className="text-[0.875rem] leading-relaxed text-[#B8BEB5] m-0">
                        {step.body}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal className="lg:col-span-7 space-y-3" delay={0.12}>
              <div className="bc-bezel-outer">
                <div className="bc-bezel-inner p-3 sm:p-4">
                  <ShiftCoverageChart />
                </div>
              </div>
              <p className="text-[0.8125rem] text-[#8D948B] px-1 m-0">
                Emergency escalation routing and field device safety testing are also in active
                development.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 5. BRIGHT WHITE SECTION: WHO IT'S FOR */}
      <section
        className="surface-light bg-[#FFFFFF] text-[#09090B] py-20 sm:py-28 border-t border-[#E4E7E2]"
        aria-labelledby="audience-heading"
      >
        <div className="mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-10 space-y-10 sm:space-y-12">
          <Reveal className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <h2
              id="audience-heading"
              className="text-[1.8rem] sm:text-[2.35rem] font-semibold leading-[1.1] text-[#09090B]"
            >
              Built for every team protecting a site.
            </h2>
            <Link to="/solutions" className="bc-link-quiet-light self-start sm:self-auto">
              Explore all solutions
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-6 lg:gap-8">
            {AUDIENCES.map((group, idx) => (
              <Reveal key={group.title} delay={idx * 0.06} className="flex">
                <article className="group flex flex-col justify-between space-y-4 w-full">
                  <div className="space-y-4">
                    <div className="overflow-hidden rounded-[14px] sm:rounded-[16px] bg-[#111312]">
                      <img
                        src={group.image}
                        srcSet={`${group.image800} 800w, ${group.image} 1200w`}
                        sizes="(min-width: 1024px) 31vw, (min-width: 768px) 32vw, calc(100vw - 40px)"
                        alt={group.alt}
                        width={1200}
                        height={800}
                        loading="eager"
                        decoding="async"
                        className={`w-full h-auto aspect-[4/3] object-cover ${group.imgPos} block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]`}
                      />
                    </div>

                    <h3 className="text-[1.2rem] font-semibold text-[#09090B]">{group.title}</h3>
                    <p className="text-[0.9375rem] leading-relaxed text-[#3D453D] m-0">
                      {group.body}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-[#E4E7E2]">
                    <Link to={group.to} className="bc-link-quiet-light min-h-[44px]">
                      {group.linkLabel}
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <p className="text-[0.8125rem] text-[#565F56] m-0">
            Conceptual visuals — not live deployments.
          </p>
        </div>
      </section>

      {/* 6. STORYTELLING SECTION B: CONTINUITY BUILT INTO EVERY HANDOVER (Soft Off-White #F7F8F5) */}
      <section
        className="surface-light bg-[#F7F8F5] text-[#09090B] py-20 sm:py-28 border-t border-[#E4E7E2]"
        aria-labelledby="continuity-story-heading"
      >
        <div className="bc-container grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <Reveal className="lg:col-span-6 space-y-6">
            <div className="space-y-3">
              <h2
                id="continuity-story-heading"
                className="text-[1.8rem] sm:text-[2.35rem] font-semibold leading-[1.1] text-[#09090B]"
              >
                When guard companies rotate, your estate keeps its memory.
              </h2>
              <p className="text-[1rem] leading-relaxed text-[#3D453D] m-0">
                Security contracts change, but gate standards and incident history shouldn&apos;t
                reset to zero. Operational boundaries stay clean for both committees and providers.
              </p>
            </div>

            <div className="divide-y divide-[#E4E7E2] border-y border-[#E4E7E2]">
              {CONTINUITY_GUARDRAILS.map((item) => (
                <div key={item.title} className="py-4 space-y-1">
                  <h3 className="text-[1rem] font-semibold text-[#09090B]">{item.title}</h3>
                  <p className="text-[0.875rem] text-[#3D453D] m-0">{item.detail}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal className="lg:col-span-6" delay={0.1}>
            <div className="bc-bezel-outer-light">
              <div className="bc-bezel-inner-light p-6 sm:p-8 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E4E7E2] pb-3.5 text-[0.8125rem]">
                  <span className="font-semibold text-[#09090B]">
                    Provider Rotation Continuity
                  </span>
                  <span className="text-[#565F56]">Illustrative model</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="rounded-[10px] border border-[#E4E7E2] bg-[#F7F8F5] p-4 space-y-1">
                    <div className="text-[0.75rem] font-medium text-[#565F56]">Outgoing firm</div>
                    <div className="text-[0.9375rem] font-semibold text-[#09090B]">
                      Security Provider A
                    </div>
                    <p className="text-[0.8125rem] text-[#3D453D] m-0">
                      Private staff &amp; HR files stay isolated to Provider A.
                    </p>
                  </div>

                  <div className="rounded-[10px] border border-[#E4E7E2] bg-[#F7F8F5] p-4 space-y-1">
                    <div className="text-[0.75rem] font-medium text-[#2C4020]">Incoming firm</div>
                    <div className="text-[0.9375rem] font-semibold text-[#09090B]">
                      Security Provider B
                    </div>
                    <p className="text-[0.8125rem] text-[#3D453D] m-0">
                      Steps into existing gate posts &amp; perimeter rules on day one.
                    </p>
                  </div>
                </div>

                <div className="rounded-[12px] bg-[#09090B] p-5 text-[#F5F5EF] space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[0.9375rem] font-semibold text-[#F5F5EF]">
                      Oakridge Estate Workspace
                    </span>
                    <span className="text-[0.75rem] font-semibold text-[#B5CF84]">
                      Uninterrupted
                    </span>
                  </div>

                  <ul className="space-y-2 text-[0.875rem] text-[#B8BEB5] list-none p-0 m-0">
                    {[
                      "Perimeter boundaries and checkpoint coordinates",
                      "Fixed gate post schedules and handover standards",
                      "Historical patrol, exception, and incident archive",
                    ].map((asset) => (
                      <li key={asset} className="flex items-center gap-2.5">
                        <Check
                          size={15}
                          className="text-[#B5CF84] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{asset}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 7. SCROLL-EXPANDING IMMERSIVE MOBILE APP DOWNLOAD SECTION */}
      <MobileAppExpandSection />

      {/* 8. BRIGHT WHITE PRICING SECTION */}
      <PricingSection />

      {/* 9. BUILD TRANSPARENCY + DARK OBSIDIAN CLOSING CTA (Soft Off-White #F7F8F5) */}
      <section
        className="surface-light bg-[#F7F8F5] text-[#09090B] py-20 sm:py-28 border-t border-[#E4E7E2]"
        aria-labelledby="closing-cta-heading"
      >
        <div className="bc-container space-y-14">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-4 space-y-2">
                <h2 className="text-[1.35rem] font-semibold text-[#09090B]">
                  Where development stands
                </h2>
                <p className="text-[0.9375rem] text-[#565F56] m-0">
                  Pre-release build ahead of our first estate pilots.
                </p>
                <div className="pt-1">
                  <Link to="/platform#development-status" className="bc-link-quiet-light">
                    See platform roadmap
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-6 border-t lg:border-t-0 lg:border-l border-[#E4E7E2] pt-6 lg:pt-0 lg:pl-8">
                <div className="space-y-1.5">
                  <div className="text-[0.875rem] font-semibold text-[#2C4020]">
                    Core foundation
                  </div>
                  <p className="text-[0.875rem] leading-relaxed text-[#3D453D] m-0">
                    Estate/vendor separation, 2FA supervisor portal, and guard onboarding tested
                    internally.
                  </p>
                </div>
                <div className="space-y-1.5">
                  <div className="text-[0.875rem] font-semibold text-[#09090B]">In development</div>
                  <p className="text-[0.875rem] leading-relaxed text-[#3D453D] m-0">
                    Live shift check-ins, offline syncing, and emergency escalation field testing.
                  </p>
                </div>
                <div className="space-y-1.5">
                  <div className="text-[0.875rem] font-semibold text-[#565F56]">Planned next</div>
                  <p className="text-[0.875rem] leading-relaxed text-[#3D453D] m-0">
                    15-minute delayed resident zone summaries after pilot validation.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="rounded-[24px] p-2 bg-[#09090B] shadow-[0_28px_70px_-24px_rgba(9,9,11,0.38)]">
            <div
              className="rounded-[16px] border border-white/[0.08] bg-[#111312] p-8 sm:p-12 lg:p-14 text-[#F5F5EF]"
              style={{
                backgroundImage:
                  "radial-gradient(ellipse 65% 75% at 50% 0%, rgba(181, 207, 132, 0.1), transparent 72%)",
              }}
            >
              <div className="max-w-2xl space-y-5">
                <h2
                  id="closing-cta-heading"
                  className="text-[1.85rem] sm:text-[2.65rem] font-semibold leading-[1.08] text-[#F5F5EF]"
                >
                  Ready to discuss an early-access pilot?
                </h2>
                <p className="text-[1rem] leading-relaxed text-[#B8BEB5] m-0">
                  Share your estate or security company setup to align on shift workflows and pilot
                  suitability.
                </p>
                <div className="pt-2 flex flex-wrap items-center gap-3.5">
                  <Link
                    to="/contact"
                    className="group bc-btn bc-btn-primary bc-btn-primary-chip w-full sm:w-auto"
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
                  <Link to="/how-it-works" className="bc-btn bc-btn-secondary w-full sm:w-auto">
                    See how it works
                  </Link>
                </div>
              </div>
            </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
