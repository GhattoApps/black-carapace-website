import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { ProductPreview } from "@/components/ProductPreview";
import SpotlightCard from "@/components/ui/SpotlightCard";
import BlurText from "@/components/ui/BlurText";

const CHALLENGES = [
  {
    title: "Limited operational visibility",
    body: "Knowing who is on post, which sectors are covered and what needs attention shouldn't require a chain of phone calls.",
  },
  {
    title: "Fragmented accountability",
    body: "Paper logs and scattered updates make it hard to confirm patrol completion, audit incidents or evaluate vendor performance.",
  },
  {
    title: "Disconnected response",
    body: "During an incident, field guards and supervisors need an immediate, structured path to escalate and respond.",
  },
];

const CORE_CAPABILITIES = [
  {
    eyebrow: "ROSTERS & POSTS",
    title: "Organized shifts and clear post duties",
    body: "Map estate boundaries, plan shift rosters and assign guards to fixed gates or roving patrols.",
    items: [
      "Shift scheduling",
      "Post & patrol assignments",
      "Gatehouse & boundary setup",
      "Checkpoint management",
    ],
  },
  {
    eyebrow: "PATROL ACCOUNTABILITY",
    title: "Verifiable patrols and incident records",
    body: "Give supervisors proof of patrol timing, checkpoint coverage and site conditions without micromanaging guards.",
    items: [
      "Assigned patrol sectors",
      "Timed checkpoint checks",
      "Protected photo & note capture",
      "Searchable shift history",
    ],
  },
  {
    eyebrow: "EMERGENCY RESPONSE",
    title: "Faster escalation when something goes wrong",
    body: "Give guards a direct way to call for backup and route alerts until a supervisor takes ownership.",
    items: [
      "One-action emergency alert",
      "Tiered supervisor escalation",
      "Confirmed human acknowledgement",
      "Offline SMS & call fallback",
    ],
  },
  {
    eyebrow: "SUPERVISOR OVERSIGHT",
    title: "Clear visibility across every shift",
    body: "Give supervisors and estate managers a straightforward record of who is on post, what happened and what needs review.",
    items: [
      "Web command portal",
      "Live duty & gate status",
      "Complete shift timeline",
      "Exception & photo review",
    ],
  },
];

const AUDIENCES = [
  {
    title: "Residential estates",
    body: "Keep estate boundaries, gate standards and security history in your committee's hands — even when guard firms change.",
    image: "/images/who-residential-estate.webp",
    image800: "/images/who-residential-estate-800.webp",
    alt: "Aerial golden-hour view of a gated Nigerian residential estate community with white modern residences and palm-lined streets",
    width: 1200,
    height: 800,
    imgPos: "object-center",
    linkLabel: "For residential estates",
    to: "/solutions#residential-estates",
  },
  {
    title: "Private security companies",
    body: "Coordinate shifts, confirm post coverage and support guards across every client estate you serve.",
    image: "/images/who-security-officer.webp",
    image800: "/images/who-security-officer-800.webp",
    alt: "Smiling uniformed Nigerian security officer holding a patrol notepad outside a contemporary residential estate property",
    width: 1200,
    height: 800,
    imgPos: "object-top",
    linkLabel: "For security companies",
    to: "/solutions#security-companies",
  },
  {
    title: "Property and facility managers",
    body: "Replace word-of-mouth updates with verified logs of gate coverage, patrols and incident handling.",
    image: "/images/who-facility-gatehouse.webp",
    image800: "/images/who-facility-gatehouse-800.webp",
    alt: "Contemporary stone and concrete estate gatehouse canopy illuminated subtly at golden hour",
    width: 1200,
    height: 800,
    imgPos: "object-center",
    linkLabel: "For property managers",
    to: "/solutions#property-managers",
  },
];

const SEQUENCE_STEPS = [
  {
    number: "01",
    title: "Configure",
    body: "Map estate boundaries, gate posts and patrol checkpoints.",
  },
  {
    number: "02",
    title: "Assign",
    body: "Build rosters and assign guards to clear posts and sectors.",
  },
  {
    number: "03",
    title: "Operate",
    body: "Guide guards through timed checks, safety overrides and offline capture.",
  },
  {
    number: "04",
    title: "Review",
    body: "Bring shift logs, exceptions and verified records together for supervisor review.",
  },
];

const TRUST_PRINCIPLES = [
  {
    title: "Role-based access",
    body: "Guards, supervisors, estate committees and residents see only what their role requires — with two-factor protection on supervisor accounts.",
  },
  {
    title: "Estate & vendor separation",
    body: "Estate maps and incident history stay with the estate, while security companies keep their staff and HR files private.",
  },
  {
    title: "Protected field evidence",
    body: "Patrol photos stay out of personal phone galleries and remain encrypted inside the app until synced.",
  },
  {
    title: "Privacy-first data handling",
    body: "We collect only what operations require. Planned resident updates share 15-minute delayed zone summaries rather than live guard locations.",
  },
  {
    title: "Human oversight",
    body: "Software supports fair review; it never replaces human judgment. Staffing, disciplinary and emergency decisions always stay with people.",
  },
  {
    title: "Guard safety first",
    body: "One-tap safety exits, no-flash night modes and honest signal-loss reporting ensure software rules never put a guard in danger.",
  },
];

export function HomePage() {
  return (
    <>
      {/* 1. FULL-VIEWPORT CINEMATIC ARCHITECTURAL HERO */}
      <section
        className="relative min-h-[calc(100svh-72px)] flex flex-col justify-between overflow-hidden bg-[#101311] text-[#F5F5EF]"
        aria-labelledby="hero-heading"
      >
        <img
          src="/images/hero-estate-dusk.webp"
          srcSet="/images/hero-estate-dusk-480.webp 480w, /images/hero-estate-dusk-800.webp 800w, /images/hero-estate-dusk.webp 1440w"
          sizes="100vw"
          alt="Luxury residential estate entrance gatehouse with dual boom barriers and warm architectural lighting beneath a twilight sky"
          width={1440}
          height={966}
          fetchPriority="high"
          decoding="sync"
          className="absolute inset-0 h-full w-full object-cover object-center select-none pointer-events-none"
        />

        {/* Calibrated multi-stop architectural gradient keeping the gatehouse & twilight sky vivid while guaranteeing AAA contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background: [
              "linear-gradient(96deg, rgba(16,19,17,0.92) 0%, rgba(16,19,17,0.78) 40%, rgba(16,19,17,0.34) 72%, rgba(16,19,17,0.18) 100%)",
              "linear-gradient(180deg, rgba(16,19,17,0.48) 0%, rgba(16,19,17,0.12) 44%, rgba(16,19,17,0.94) 100%)",
            ].join(", "),
          }}
        />

        <div className="relative z-10 bc-container flex-1 flex items-center pt-9 pb-8 sm:py-16 lg:py-20">
          <div className="max-w-[680px] space-y-5 sm:space-y-6">
            <p className="bc-eyebrow text-[#B5CF84] m-0">
              A BETTER STANDARD FOR PRIVATE SECURITY
            </p>
            <h1
              id="hero-heading"
              className="text-[2.05rem] min-[375px]:text-[2.25rem] sm:text-[3.35rem] lg:text-[3.85rem] xl:text-[4.25rem] font-semibold tracking-[-0.035em] leading-[1.06] text-[#F5F5EF]"
            >
              Security you can see.
              <br />
              Accountability you can trust.
            </h1>
            <p className="max-w-[50ch] text-[0.975rem] sm:text-[1.125rem] leading-relaxed text-[#E3E7DE] m-0">
              Connect field guards, supervisors and estate managers in one system — turning daily
              patrols, gate posts and incident reports into clear, verifiable records.
            </p>

            <div className="pt-1 sm:pt-2 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
              <Link to="/platform" className="bc-btn bc-btn-signal w-full sm:w-auto">
                <span>Explore the platform</span>
                <ArrowRight size={17} className="bc-btn-arrow" aria-hidden="true" />
              </Link>
              <Link
                to="/contact"
                className="bc-btn bc-btn-outline-light bg-[#101311]/45 backdrop-blur-sm w-full sm:w-auto"
              >
                Request early access
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Architectural Anchoring Strip inside the 100svh Frame */}
        <div className="relative z-10 border-t border-[rgba(245,245,239,0.16)] bg-[#101311]/78 backdrop-blur-md">
          <div className="bc-container py-3.5 sm:py-5 grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6 items-center">
            <div className="space-y-0.5">
              <div className="text-[0.65rem] sm:text-[0.6875rem] font-semibold uppercase tracking-[0.1em] text-[#B5CF84]">
                Guard Mobile App
              </div>
              <div className="text-[0.8125rem] sm:text-[0.875rem] text-[#F5F5EF]">
                Night-first, offline-resilient patrols
              </div>
            </div>
            <div className="space-y-0.5">
              <div className="text-[0.65rem] sm:text-[0.6875rem] font-semibold uppercase tracking-[0.1em] text-[#B5CF84]">
                Supervisor Command
              </div>
              <div className="text-[0.8125rem] sm:text-[0.875rem] text-[#F5F5EF]">
                Clear timelines &amp; escalation review
              </div>
            </div>
            <div className="space-y-0.5">
              <div className="text-[0.65rem] sm:text-[0.6875rem] font-semibold uppercase tracking-[0.1em] text-[#B5CF84]">
                Estate Continuity
              </div>
              <div className="text-[0.8125rem] sm:text-[0.875rem] text-[#F5F5EF]">
                Maps and logs owned by the estate
              </div>
            </div>
            <div className="flex lg:justify-end">
              <span className="inline-flex items-center gap-2 rounded-full border border-[rgba(181,207,132,0.38)] bg-[rgba(181,207,132,0.12)] px-3 py-1 text-[0.75rem] font-medium text-[#B5CF84]">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#B5CF84]" />
                <span>In active development</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. THE CHALLENGE (Warm Ivory, Screen-Paced) */}
      <section
        className="surface-light bg-[#F5F5EF] text-[#101311] py-16 sm:py-20 lg:min-h-[84svh] lg:flex lg:flex-col lg:justify-center lg:py-24 border-t border-[#D9DDD4]"
        aria-labelledby="challenge-heading"
      >
        <div className="bc-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5">
              <Reveal>
                <p className="bc-eyebrow text-[#3D453D] m-0">THE CHALLENGE</p>
                <BlurText
                  id="challenge-heading"
                  text="Security deserves more than assumptions."
                  className="mt-3 text-[1.9rem] sm:text-[2.35rem] lg:text-[2.65rem] font-semibold leading-[1.1] text-[#101311]"
                />
                <div className="mt-5 max-w-[65ch] space-y-4 text-[1rem] leading-relaxed text-[#3D453D]">
                  <p className="m-0">
                    Security teams protect residents and property around the clock. Yet most estates
                    still rely on paper logbooks, scattered chat threads and manual patrol sheets.
                  </p>
                  <p className="m-0">
                    When records are fragmented, supervisors cannot verify coverage and committees
                    only hear about gaps after an incident.
                  </p>
                  <p className="font-medium text-[#101311] m-0">
                    Black Carapace replaces guesswork with clear operational records.
                  </p>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-7 space-y-8">
              <Reveal delay={0.04}>
                <div className="overflow-hidden rounded-[8px] border border-[#D9DDD4] bg-[#FFFFFF]">
                  <img
                    src="/images/challenge-gatehouse.webp"
                    srcSet="/images/challenge-gatehouse-800.webp 800w, /images/challenge-gatehouse.webp 1200w"
                    sizes="(min-width: 1024px) 52vw, calc(100vw - 40px)"
                    alt="Modern estate gatehouse desk with an open paper security logbook resting beside a plain dark smartphone in morning daylight"
                    width={1200}
                    height={900}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-auto aspect-[4/3] max-h-[380px] object-cover block"
                  />
                </div>
              </Reveal>

              <div className="divide-y divide-[#D9DDD4] border-y border-[#D9DDD4]">
                {CHALLENGES.map((item, idx) => (
                  <Reveal key={item.title} delay={idx * 0.04}>
                    <div className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2.5 sm:gap-6 items-baseline">
                      <h3 className="sm:col-span-5 text-[1.0625rem] font-semibold text-[#101311]">
                        {item.title}
                      </h3>
                      <p className="sm:col-span-7 text-[0.9375rem] leading-relaxed text-[#3D453D] m-0">
                        {item.body}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CONSOLIDATED PLATFORM + CORE CAPABILITIES (Editorial White) */}
      <section
        className="surface-light bg-[#FFFFFF] text-[#101311] py-16 sm:py-20 lg:py-24 border-t border-[#D9DDD4]"
        aria-labelledby="platform-heading"
      >
        <div className="bc-container space-y-12 lg:space-y-14">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
              <div className="lg:col-span-7">
                <p className="bc-eyebrow text-[#3D453D] m-0">THE PLATFORM</p>
                <BlurText
                  id="platform-heading"
                  text="One platform. Every team connected."
                  className="mt-3 text-[1.9rem] sm:text-[2.35rem] lg:text-[2.65rem] font-semibold leading-[1.1] text-[#101311]"
                />
              </div>
              <div className="lg:col-span-5">
                <p className="max-w-[65ch] text-[1rem] leading-relaxed text-[#3D453D] m-0">
                  Connect field duties, supervisor oversight and estate records in one system — from
                  shift planning and gate holds to incident review.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.04}>
            <ProductPreview />
          </Reveal>

          {/* 2x2 React Bits Spotlight Cards */}
          <div className="pt-6 border-t border-[#D9DDD4] space-y-10">
            <Reveal>
              <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
                <div>
                  <p className="bc-eyebrow text-[#3D453D] m-0">CAPABILITIES</p>
                  <h3 className="mt-2.5 text-[1.625rem] sm:text-[2rem] font-semibold text-[#101311]">
                    Built around the realities of security work.
                  </h3>
                </div>
                <Link
                  to="/platform"
                  className="group inline-flex min-h-[44px] items-center gap-1.5 text-[0.9375rem] font-semibold text-[#101311] hover:underline underline-offset-4 self-start"
                >
                  <span>Explore architecture</span>
                  <ArrowRight size={16} className="bc-btn-arrow" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {CORE_CAPABILITIES.map((cap, idx) => (
                <Reveal key={cap.title} delay={idx * 0.03} className="h-full">
                  <SpotlightCard
                    theme="light"
                    spotlightColor="#B5CF84"
                    intensity={0.28}
                    borderGlow={0.7}
                    className="h-full space-y-4"
                  >
                    <p className="bc-eyebrow text-[#3D453D] m-0">{cap.eyebrow}</p>
                    <h4 className="text-[1.25rem] sm:text-[1.375rem] font-semibold text-[#101311] leading-snug">
                      {cap.title}
                    </h4>
                    <p className="max-w-[55ch] text-[0.9375rem] leading-relaxed text-[#3D453D] m-0">
                      {cap.body}
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 pt-1 text-[0.875rem] font-medium text-[#101311] list-none p-0 m-0">
                      {cap.items.map((point) => (
                        <li key={point} className="flex items-center gap-2">
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 rounded-full bg-[#232923] shrink-0"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </SpotlightCard>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. WHO WE SERVE (Warm Ivory, Screen-Paced) */}
      <section
        className="surface-light bg-[#F5F5EF] text-[#101311] py-16 sm:py-20 lg:min-h-[84svh] lg:flex lg:flex-col lg:justify-center lg:py-24 border-t border-[#D9DDD4]"
        aria-labelledby="audience-heading"
      >
        <div className="bc-container space-y-10 md:space-y-12">
          <Reveal>
            <div className="max-w-3xl">
              <p className="bc-eyebrow text-[#3D453D] m-0">WHO IT&apos;S FOR</p>
              <BlurText
                id="audience-heading"
                text="Built for the teams protecting every site."
                className="mt-3 text-[1.9rem] sm:text-[2.35rem] lg:text-[2.65rem] font-semibold leading-[1.1] text-[#101311]"
              />
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
            {AUDIENCES.map((group, idx) => (
              <Reveal key={group.title} delay={idx * 0.04} className="h-full">
                <article className="flex flex-col h-full">
                  <div className="overflow-hidden rounded-[8px] border border-[#D9DDD4] bg-[#FFFFFF]">
                    <img
                      src={group.image}
                      srcSet={`${group.image800} 800w, ${group.image} 1200w`}
                      sizes="(min-width: 768px) 30vw, calc(100vw - 40px)"
                      alt={group.alt}
                      width={group.width}
                      height={group.height}
                      loading="lazy"
                      decoding="async"
                      className={`w-full h-auto aspect-[3/2] object-cover ${group.imgPos} block`}
                    />
                  </div>
                  <h3 className="mt-5 text-[1.25rem] font-semibold text-[#101311]">
                    {group.title}
                  </h3>
                  <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-[#3D453D] flex-1">
                    {group.body}
                  </p>
                  <div className="mt-4 pt-3 border-t border-[#D9DDD4]">
                    <Link
                      to={group.to}
                      className="group inline-flex min-h-[44px] items-center gap-1.5 text-[0.875rem] font-semibold text-[#101311] hover:underline underline-offset-4"
                    >
                      <span>{group.linkLabel}</span>
                      <ArrowRight size={15} className="bc-btn-arrow" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FIELD REALITIES & OFFLINE RESILIENCE (Dark Mid-Page Anchor, Screen-Paced) */}
      <section
        className="bg-[#101311] text-[#F5F5EF] py-16 sm:py-20 lg:min-h-[86svh] lg:flex lg:flex-col lg:justify-center lg:py-24 border-t border-[rgba(245,245,239,0.12)]"
        aria-labelledby="conditions-heading"
      >
        <div className="bc-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <Reveal>
                <div className="overflow-hidden rounded-[10px] border border-[rgba(245,245,239,0.16)] bg-[#232923]">
                  <img
                    src="/images/field-guard-dusk.webp"
                    srcSet="/images/field-guard-dusk-800.webp 800w, /images/field-guard-dusk.webp 1200w"
                    sizes="(min-width: 1024px) 46vw, calc(100vw - 40px)"
                    alt="Uniformed Nigerian security guard standing watch before an illuminated modern residential estate gate at dusk"
                    width={1200}
                    height={800}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-auto aspect-[3/2] object-cover object-top block"
                  />
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <Reveal delay={0.04}>
                <p className="bc-eyebrow text-[#B5CF84] m-0">FIELD REALITIES &amp; OFFLINE DESIGN</p>
                <BlurText
                  id="conditions-heading"
                  text="Built for night shifts and weak signal."
                  className="mt-3 text-[1.9rem] sm:text-[2.35rem] lg:text-[2.65rem] font-semibold leading-[1.1] text-[#F5F5EF]"
                />
                <p className="mt-4 max-w-[65ch] text-[1rem] leading-relaxed text-[#C2C8BC]">
                  Field teams work through low light, long shifts and patchy mobile coverage. Black
                  Carapace uses simple, low-glare workflows that keep working offline and put guard
                  safety first.
                </p>

                <ul className="mt-5 space-y-2.5 border-t border-[rgba(245,245,239,0.14)] pt-5 text-[0.9375rem] text-[#F5F5EF] list-none p-0 m-0">
                  {[
                    "Low-glare screen tailored for night patrols",
                    "Encrypted on-device storage when signal drops — syncs check-ins first, photos second",
                    "No-flash and unsafe-to-capture overrides for personal safety",
                    "Honest separation between mobile signal loss and missed patrol checks",
                    "Emergency help stays one action away, even offline",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-1.5 w-1.5 rounded-full bg-[#B5CF84] shrink-0"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 6. HOW IT WORKS (Warm Ivory 01-04 Sequence) */}
      <section
        className="surface-light bg-[#F5F5EF] text-[#101311] py-16 sm:py-20 md:py-24 border-t border-[#D9DDD4]"
        aria-labelledby="how-heading"
      >
        <div className="bc-container space-y-10 md:space-y-12">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
              <div className="max-w-2xl">
                <p className="bc-eyebrow text-[#3D453D] m-0">HOW IT WORKS</p>
                <h2
                  id="how-heading"
                  className="mt-3 text-[1.9rem] sm:text-[2.35rem] lg:text-[2.65rem] font-semibold leading-[1.12] text-[#101311]"
                >
                  A clear rhythm for every shift.
                </h2>
              </div>
              <Link to="/how-it-works" className="bc-btn bc-btn-outline-dark self-start">
                <span>See full workflow</span>
                <ArrowRight size={16} className="bc-btn-arrow" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-[#D9DDD4]">
            {SEQUENCE_STEPS.map((step, idx) => (
              <Reveal
                key={step.number}
                delay={idx * 0.04}
                className={[
                  "pt-7 pb-6 sm:pr-7 border-b lg:border-b-0 border-[#D9DDD4]",
                  idx % 2 === 1 ? "sm:pl-6 lg:pl-6" : "lg:pl-6",
                  idx === 0 ? "lg:pl-0" : "",
                  idx < 3 ? "lg:border-r" : "",
                  idx >= 2 ? "sm:border-b-0" : "",
                ].join(" ")}
              >
                <div className="bc-tabular text-[0.875rem] font-semibold tracking-[0.08em] text-[#3D453D]">
                  {step.number}
                </div>
                <h3 className="mt-3 text-[1.3125rem] font-semibold text-[#101311]">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-[#3D453D] m-0">
                  {step.body}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. TRUST, SAFETY & PRIVACY (Editorial White, Screen-Paced) */}
      <section
        className="surface-light bg-[#FFFFFF] text-[#101311] py-16 sm:py-20 lg:min-h-[82svh] lg:flex lg:flex-col lg:justify-center lg:py-24 border-t border-[#D9DDD4]"
        aria-labelledby="trust-heading"
      >
        <div className="bc-container space-y-10 md:space-y-12">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
              <div className="lg:col-span-7">
                <p className="bc-eyebrow text-[#3D453D] m-0">BUILT WITH RESPONSIBILITY</p>
                <h2
                  id="trust-heading"
                  className="mt-3 text-[1.9rem] sm:text-[2.35rem] lg:text-[2.65rem] font-semibold leading-[1.12] text-[#101311]"
                >
                  Trust is part of the architecture.
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="max-w-[65ch] text-[1rem] leading-relaxed text-[#3D453D] m-0">
                  Security software carries real responsibility for residents and guards alike. We
                  build around strict role permissions, isolated records and human decision-making.
                </p>
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-8 border-t border-[#D9DDD4] pt-9">
            {TRUST_PRINCIPLES.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.03}>
                <div className="space-y-2">
                  <h3 className="text-[1.0625rem] font-semibold text-[#101311]">{item.title}</h3>
                  <p className="text-[0.9375rem] leading-relaxed text-[#3D453D] m-0">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="rounded-[8px] border border-[#D9DDD4] bg-[#F5F5EF] p-5 md:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="space-y-1 max-w-3xl">
              <div className="text-[0.8125rem] font-semibold uppercase tracking-[0.1em] text-[#232923]">
                Where we are today · Active development
              </div>
              <p className="text-[0.9375rem] text-[#3D453D] m-0">
                Black Carapace is in active development ahead of our first estate pilots. Product
                previews reflect the platform we are building and testing internally — not a
                commercial deployment or third-party certification.
              </p>
            </div>
            <Link
              to="/platform#development-status"
              className="group inline-flex min-h-[44px] items-center gap-1.5 text-[0.875rem] font-semibold text-[#101311] hover:underline underline-offset-4 shrink-0"
            >
              <span>See build stages</span>
              <ArrowRight size={15} className="bc-btn-arrow" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 8. FINAL CTA (Graphite) */}
      <section
        className="bg-[#232923] text-[#F5F5EF] py-20 md:py-28 border-t border-[rgba(245,245,239,0.14)]"
        aria-labelledby="closing-cta-heading"
      >
        <div className="bc-container">
          <Reveal>
            <div className="max-w-3xl">
              <h2
                id="closing-cta-heading"
                className="text-[1.95rem] min-[375px]:text-[2.25rem] sm:text-[3rem] lg:text-[3.35rem] font-semibold leading-[1.08] tracking-[-0.03em] text-[#F5F5EF]"
              >
                Better tools.
                <br />
                Better coordination.
                <br />
                Better security operations.
              </h2>
              <p className="mt-5 max-w-xl text-[1.0625rem] leading-relaxed text-[#D9DDD4]">
                Interested in piloting Black Carapace at your estate or security company? Let&apos;s
                talk.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5">
                <Link to="/contact" className="bc-btn bc-btn-signal w-full sm:w-auto">
                  <span>Request early access</span>
                  <ArrowRight size={17} className="bc-btn-arrow" aria-hidden="true" />
                </Link>
                <Link to="/about" className="bc-btn bc-btn-outline-light w-full sm:w-auto">
                  About Black Carapace
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
