import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { ProductPreview } from "@/components/ProductPreview";
import { CapabilityVisual } from "@/components/CapabilityVisuals";

const CHALLENGES = [
  {
    title: "Limited operational visibility",
    body: "Knowing who is on duty, which areas are covered and what requires attention should not depend on a series of phone calls.",
  },
  {
    title: "Fragmented accountability",
    body: "Disconnected records make it difficult to review patrol activities, verify reports and understand operational performance.",
  },
  {
    title: "Disconnected response",
    body: "When incidents occur, security personnel and Supervisors need a clear, coordinated way to communicate and act.",
  },
];

const CAPABILITIES = [
  {
    eyebrow: "Operations",
    title: "Organized security operations",
    body: "Plan shifts, assign personnel and define responsibilities within each estate.",
    items: [
      "Shift planning.",
      "Guard assignments.",
      "Estate configuration.",
      "Waypoint management.",
    ],
    status: "Estate & organization foundations locally verified; shift scheduling in active development.",
    variant: "operations" as const,
  },
  {
    eyebrow: "Field Verification",
    title: "Patrols with accountability",
    body: "Create a more structured approach to patrol activities, checkpoints and operational evidence.",
    items: [
      "Assigned patrol sectors.",
      "Checkpoint verification.",
      "Evidence capture.",
      "Historical review.",
    ],
    status: "Signed event primitives verified; operational patrol execution in active development.",
    variant: "patrols" as const,
  },
  {
    eyebrow: "Safety & Escalation",
    title: "Connected emergency coordination",
    body: "Support clearer communication and coordination when security personnel need assistance.",
    items: [
      "Independent emergency access.",
      "Incident coordination.",
      "Escalation workflows.",
      "Human acknowledgement.",
    ],
    status: "Emergency envelope primitives verified; live operational escalation in active development.",
    variant: "emergency" as const,
  },
  {
    eyebrow: "Oversight",
    title: "Greater operational visibility",
    body: "Give authorized Supervisors and management teams a clearer understanding of security activities, responsibilities and operational records.",
    items: [
      "Command interface.",
      "Duty-state visibility.",
      "Operational history.",
      "Evidence review.",
    ],
    status: "Authenticated Web Command shell locally verified; operational review queues in active development.",
    variant: "visibility" as const,
  },
  {
    eyebrow: "Resilience",
    title: "Designed to work offline",
    body: "Security work does not stop when internet connectivity becomes unreliable. Black Carapace is being designed to support bounded offline operations, protected local evidence and synchronization when connectivity returns.",
    items: [
      "Protected local tactical storage.",
      "Cryptographically signed offline check-ins.",
      "Metadata-first synchronization.",
      "Graceful handling of weak cellular links.",
    ],
    status: "Local vault & signing tests verified in lab; full field synchronization under active development.",
    variant: "offline" as const,
  },
];

const AUDIENCES = [
  {
    title: "Residential estates",
    body: "Bring greater structure and accountability to the security operations that protect residents and their homes.",
    image: "/images/who-residential-estate.webp",
    alt: "Elevated late-afternoon architectural view of a contemporary gated residential estate community with tree-lined paved streets",
    width: 1200,
    height: 800,
    to: "/solutions#residential-estates",
  },
  {
    title: "Private security companies",
    body: "Coordinate personnel, assignments and operational responsibilities across the estates you serve.",
    image: "/images/who-security-supervisor.webp",
    alt: "Nigerian security operations supervisor reviewing operational information on a tablet inside a daylight estate management office",
    width: 1200,
    height: 800,
    to: "/solutions#security-companies",
  },
  {
    title: "Property and facility managers",
    body: "Gain a clearer view of security activities and support more informed operational decisions.",
    image: "/images/who-facility-gatehouse.webp",
    alt: "Contemporary stone and concrete estate gatehouse canopy illuminated subtly at golden hour",
    width: 1200,
    height: 800,
    to: "/solutions#property-managers",
  },
];

const SEQUENCE_STEPS = [
  {
    number: "01",
    title: "Configure",
    body: "Define estate boundaries, security locations, waypoints and operational requirements.",
  },
  {
    number: "02",
    title: "Assign",
    body: "Organize shifts and assign security personnel to their responsibilities.",
  },
  {
    number: "03",
    title: "Operate",
    body: "Support Guards with structured assignments and tools designed for real-world working conditions.",
  },
  {
    number: "04",
    title: "Review",
    body: "Bring operational records and evidence together for authorized review and continuous improvement.",
  },
];

const TRUST_PRINCIPLES = [
  {
    title: "Role-based access",
    body: "Each participant — Guard, Supervisor, estate administrator or resident — sees only the information their role legitimately requires, backed by multi-factor authentication for privileged oversight.",
  },
  {
    title: "Estate and organization isolation",
    body: "Estate records remain separated by tenant boundary while contracted security companies retain strict isolation around their own personnel appraisals and internal HR records.",
  },
  {
    title: "Protected operational evidence",
    body: "Field captures are kept out of personal photo galleries, bound to shift-specific integrity signatures and stored inside private encrypted containers while awaiting synchronization.",
  },
  {
    title: "Responsible data handling",
    body: "Data collection is kept purposeful and minimal. Resident views are designed to summarize broad patrol activity with a built-in delay rather than exposing live personnel locations.",
  },
  {
    title: "Human oversight",
    body: "Technology supports operational review; it does not replace human judgment. Employment, disciplinary and emergency escalation decisions remain strictly in human hands.",
  },
  {
    title: "Safety-first workflows",
    body: "Immediate non-punitive safety exits, no-flash stealth overrides and clear connectivity reporting ensure software rules never place field personnel in avoidable danger.",
  },
];

export function HomePage() {
  return (
    <>
      {/* 7. HERO SECTION (Dark Cinematic) */}
      <section
        className="relative overflow-hidden bg-[#101311] text-[#F5F5EF]"
        aria-labelledby="hero-heading"
      >
        <div className="bc-container pt-14 pb-12 md:pt-20 md:pb-16 lg:pt-24 lg:pb-16">
          <div className="max-w-4xl">
            <p className="bc-eyebrow text-[#B5CF84] m-0">
              A BETTER STANDARD FOR PRIVATE SECURITY
            </p>
            <h1
              id="hero-heading"
              className="mt-5 text-[2.5rem] sm:text-[3.35rem] lg:text-[4.35rem] font-semibold tracking-[-0.03em] leading-[1.06] text-[#F5F5EF]"
            >
              Security you can see.
              <br />
              Accountability you can trust.
            </h1>
            <p className="mt-6 max-w-2xl text-[1.0625rem] md:text-[1.1875rem] leading-relaxed text-[#D9DDD4]">
              Black Carapace brings security teams, estate management and operational evidence
              together in one connected platform — designed to make everyday security more
              organized, visible and accountable.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link to="/platform" className="bc-btn bc-btn-signal">
                <span>Discover the platform</span>
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <Link to="/contact" className="bc-btn bc-btn-outline-light">
                Request early access
              </Link>
            </div>

            <p className="mt-7 text-[0.875rem] text-[#9DA699] m-0">
              Designed for estates, security providers and the communities they protect.
            </p>
          </div>
        </div>

        {/* Wide Architectural Dusk Photography */}
        <div className="bc-container pb-12 md:pb-16 lg:pb-20">
          <div className="relative overflow-hidden rounded-[8px] border border-[rgba(245,245,239,0.14)] bg-[#232923]">
            <img
              src="/images/hero-estate-dusk.webp"
              alt="Contemporary residential estate entrance and minimalist concrete-and-timber gatehouse illuminated calmly at dusk"
              width={1600}
              height={900}
              fetchPriority="high"
              decoding="async"
              className="w-full h-auto aspect-[16/9] object-cover block"
            />
          </div>
        </div>
      </section>

      {/* 8. THE CHALLENGE (Warm Ivory Editorial) */}
      <section
        className="surface-light bg-[#F5F5EF] text-[#101311] py-20 md:py-28 border-t border-[#D9DDD4]"
        aria-labelledby="challenge-heading"
      >
        <div className="bc-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            <div className="lg:col-span-5 space-y-6">
              <Reveal>
                <p className="bc-eyebrow text-[#3D453D] m-0">THE CHALLENGE</p>
                <h2
                  id="challenge-heading"
                  className="mt-3 text-[2rem] sm:text-[2.5rem] lg:text-[2.75rem] font-semibold leading-[1.12] text-[#101311]"
                >
                  Security deserves more than assumptions.
                </h2>
                <div className="mt-6 space-y-4 text-[1rem] leading-relaxed text-[#3D453D]">
                  <p className="m-0">
                    Every day, security teams are trusted with protecting people, property and
                    communities. Yet many still depend on paper registers, scattered messages,
                    manual patrol reports and disconnected tools.
                  </p>
                  <p className="m-0">
                    When information is fragmented, it becomes difficult to know what happened,
                    coordinate teams or respond effectively when something goes wrong.
                  </p>
                  <p className="font-medium text-[#101311] m-0">
                    Black Carapace is designed to change that.
                  </p>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-7 space-y-10">
              <Reveal delay={0.05}>
                <div className="overflow-hidden rounded-[8px] border border-[#D9DDD4] bg-[#FFFFFF]">
                  <img
                    src="/images/challenge-gatehouse.webp"
                    alt="Modern estate gatehouse desk with an open paper security logbook resting beside a plain dark smartphone in morning daylight"
                    width={1200}
                    height={900}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-auto aspect-[4/3] object-cover block"
                  />
                </div>
              </Reveal>

              <div className="divide-y divide-[#D9DDD4] border-y border-[#D9DDD4]">
                {CHALLENGES.map((item, idx) => (
                  <Reveal key={item.title} delay={idx * 0.04}>
                    <div className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline">
                      <h3 className="sm:col-span-5 text-[1.125rem] font-semibold text-[#101311]">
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

      {/* 9. INTRODUCING BLACK CARAPACE (White Editorial + Product Preview) */}
      <section
        className="surface-light bg-[#FFFFFF] text-[#101311] py-20 md:py-28 border-t border-[#D9DDD4]"
        aria-labelledby="platform-heading"
      >
        <div className="bc-container space-y-12 md:space-y-14">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-7">
                <p className="bc-eyebrow text-[#3D453D] m-0">THE PLATFORM</p>
                <h2
                  id="platform-heading"
                  className="mt-3 text-[2rem] sm:text-[2.5rem] lg:text-[2.85rem] font-semibold leading-[1.12] text-[#101311]"
                >
                  One connected view of your security operations.
                </h2>
              </div>
              <div className="lg:col-span-5 space-y-3 text-[1rem] leading-relaxed text-[#3D453D]">
                <p className="m-0">
                  Black Carapace is designed to connect the people, activities and information that
                  keep residential communities secure.
                </p>
                <p className="m-0">
                  From planning a shift to reviewing patrol evidence, the platform brings greater
                  structure and clarity to everyday security operations.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <ProductPreview />
          </Reveal>
        </div>
      </section>

      {/* 10. PLATFORM CAPABILITIES (Warm Ivory Alternating Editorial Rows) */}
      <section
        className="surface-light bg-[#F5F5EF] text-[#101311] py-20 md:py-28 border-t border-[#D9DDD4]"
        aria-labelledby="capabilities-heading"
      >
        <div className="bc-container">
          <Reveal>
            <div className="max-w-3xl pb-12 md:pb-16 border-b border-[#D9DDD4]">
              <p className="bc-eyebrow text-[#3D453D] m-0">CAPABILITIES</p>
              <h2
                id="capabilities-heading"
                className="mt-3 text-[2rem] sm:text-[2.5rem] lg:text-[2.85rem] font-semibold leading-[1.12] text-[#101311]"
              >
                Built around the realities of security work.
              </h2>
            </div>
          </Reveal>

          <div className="divide-y divide-[#D9DDD4]">
            {CAPABILITIES.map((cap, index) => {
              const visualFirst = index % 2 === 1;
              return (
                <Reveal key={cap.title}>
                  <div className="py-14 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                    <div
                      className={`lg:col-span-6 space-y-5 ${visualFirst ? "lg:order-2" : ""}`}
                    >
                      <p className="bc-eyebrow text-[#3D453D] m-0">{cap.eyebrow}</p>
                      <h3 className="text-[1.625rem] sm:text-[1.875rem] font-semibold leading-tight text-[#101311]">
                        {cap.title}
                      </h3>
                      <p className="text-[1rem] leading-relaxed text-[#3D453D] m-0">
                        {cap.body}
                      </p>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 pt-2 text-[0.9375rem] font-medium text-[#101311]">
                        {cap.items.map((point) => (
                          <li key={point} className="flex items-center gap-2.5">
                            <span
                              aria-hidden="true"
                              className="h-1.5 w-1.5 rounded-full bg-[#232923] shrink-0"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                      <p className="pt-2 text-[0.8125rem] text-[#555F55] border-t border-[#D9DDD4] m-0">
                        <strong className="font-medium text-[#232923]">Development status:</strong>{" "}
                        {cap.status}
                      </p>
                    </div>

                    <div className={`lg:col-span-6 ${visualFirst ? "lg:order-1" : ""}`}>
                      <CapabilityVisual variant={cap.variant} />
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 11. WHO WE SERVE (White Editorial Three-Column) */}
      <section
        className="surface-light bg-[#FFFFFF] text-[#101311] py-20 md:py-28 border-t border-[#D9DDD4]"
        aria-labelledby="audience-heading"
      >
        <div className="bc-container space-y-12 md:space-y-14">
          <Reveal>
            <div className="max-w-3xl">
              <p className="bc-eyebrow text-[#3D453D] m-0">BUILT FOR YOUR ENVIRONMENT</p>
              <h2
                id="audience-heading"
                className="mt-3 text-[2rem] sm:text-[2.5rem] lg:text-[2.85rem] font-semibold leading-[1.12] text-[#101311]"
              >
                Different responsibilities. One shared purpose.
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
            {AUDIENCES.map((group, idx) => (
              <Reveal key={group.title} delay={idx * 0.05}>
                <article className="flex flex-col h-full">
                  <div className="overflow-hidden rounded-[6px] border border-[#D9DDD4] bg-[#F5F5EF]">
                    <img
                      src={group.image}
                      alt={group.alt}
                      width={group.width}
                      height={group.height}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-auto aspect-[3/2] object-cover block"
                    />
                  </div>
                  <h3 className="mt-6 text-[1.25rem] font-semibold text-[#101311]">
                    {group.title}
                  </h3>
                  <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-[#3D453D] flex-1">
                    {group.body}
                  </p>
                  <div className="mt-4 pt-3 border-t border-[#D9DDD4]">
                    <Link
                      to={group.to}
                      className="inline-flex min-h-[44px] items-center gap-1.5 text-[0.875rem] font-semibold text-[#101311] hover:text-[#3D453D] transition-colors duration-150"
                    >
                      <span>Explore solution</span>
                      <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 12. HOW IT WORKS (Warm Ivory Editorial Sequence) */}
      <section
        className="surface-light bg-[#F5F5EF] text-[#101311] py-20 md:py-28 border-t border-[#D9DDD4]"
        aria-labelledby="how-heading"
      >
        <div className="bc-container space-y-12 md:space-y-14">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
              <div className="max-w-2xl">
                <p className="bc-eyebrow text-[#3D453D] m-0">OPERATIONAL WORKFLOW</p>
                <h2
                  id="how-heading"
                  className="mt-3 text-[2rem] sm:text-[2.5rem] lg:text-[2.85rem] font-semibold leading-[1.12] text-[#101311]"
                >
                  From planning to accountability.
                </h2>
              </div>
              <Link to="/how-it-works" className="bc-btn bc-btn-outline-dark self-start">
                <span>See full workflow</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-[#D9DDD4]">
            {SEQUENCE_STEPS.map((step, idx) => (
              <Reveal key={step.number} delay={idx * 0.04}>
                <div className="pt-8 pb-6 sm:pr-8 lg:border-r last:lg:border-r-0 border-[#D9DDD4] lg:pl-6 first:lg:pl-0">
                  <div className="bc-tabular text-[0.875rem] font-semibold tracking-[0.08em] text-[#3D453D]">
                    {step.number}
                  </div>
                  <h3 className="mt-3 text-[1.375rem] font-semibold text-[#101311]">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-[0.9375rem] leading-relaxed text-[#3D453D] m-0">
                    {step.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 13. DESIGNED FOR REAL-WORLD CONDITIONS (Dark Graphite/Black Editorial Photography) */}
      <section
        className="bg-[#101311] text-[#F5F5EF] py-20 md:py-28 border-t border-[rgba(245,245,239,0.12)]"
        aria-labelledby="conditions-heading"
      >
        <div className="bc-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <Reveal>
                <div className="overflow-hidden rounded-[8px] border border-[rgba(245,245,239,0.14)] bg-[#232923]">
                  <img
                    src="/images/field-guard-dusk.webp"
                    alt="Professional Nigerian security guard in a crisp dark charcoal uniform walking along a warmly lit residential estate pathway at dusk holding a rugged smartphone"
                    width={1400}
                    height={933}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-auto aspect-[3/2] object-cover block"
                  />
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <Reveal delay={0.05}>
                <p className="bc-eyebrow text-[#B5CF84] m-0">FIELD REALITIES</p>
                <h2
                  id="conditions-heading"
                  className="mt-3 text-[2rem] sm:text-[2.5rem] lg:text-[2.75rem] font-semibold leading-[1.12] text-[#F5F5EF]"
                >
                  The real world is not always connected.
                </h2>
                <p className="mt-5 text-[1rem] leading-relaxed text-[#C2C8BC]">
                  Security personnel work through changing conditions, demanding shifts and
                  unreliable connectivity. Black Carapace is being developed with these realities in
                  mind — from mobile-first workflows and offline operation to responsible evidence
                  handling and clear operational guidance.
                </p>

                <ul className="mt-6 space-y-3 border-t border-[rgba(245,245,239,0.14)] pt-6 text-[0.9375rem] text-[#F5F5EF]">
                  {[
                    "Designed for mobile security teams.",
                    "Built with intermittent connectivity in mind.",
                    "Straightforward, practical workflows.",
                    "Responsible handling of operational information.",
                    "Human judgment and safety first.",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-[#B5CF84] shrink-0"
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

      {/* 14. TRUST, SAFETY AND PRIVACY (White Architectural Grid) */}
      <section
        className="surface-light bg-[#FFFFFF] text-[#101311] py-20 md:py-28 border-t border-[#D9DDD4]"
        aria-labelledby="trust-heading"
      >
        <div className="bc-container space-y-12 md:space-y-14">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-7">
                <p className="bc-eyebrow text-[#3D453D] m-0">BUILT WITH RESPONSIBILITY</p>
                <h2
                  id="trust-heading"
                  className="mt-3 text-[2rem] sm:text-[2.5rem] lg:text-[2.85rem] font-semibold leading-[1.12] text-[#101311]"
                >
                  Trust is part of the architecture.
                </h2>
              </div>
              <div className="lg:col-span-5 space-y-3 text-[1rem] leading-relaxed text-[#3D453D]">
                <p className="m-0">
                  Security technology carries responsibility. Black Carapace is being built around
                  controlled access, protected operational information, accountable actions and
                  respect for the people who use the platform.
                </p>
                <p className="m-0">
                  Our approach recognizes that effective security requires both technology and human
                  judgment.
                </p>
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10 border-t border-[#D9DDD4] pt-10">
            {TRUST_PRINCIPLES.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.03}>
                <div className="space-y-2.5">
                  <h3 className="text-[1.125rem] font-semibold text-[#101311]">
                    {item.title}
                  </h3>
                  <p className="text-[0.9375rem] leading-relaxed text-[#3D453D] m-0">
                    {item.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="rounded-[6px] border border-[#D9DDD4] bg-[#F5F5EF] p-5 md:p-6 text-[0.875rem] text-[#3D453D]">
            Black Carapace is currently under active engineering development. Capabilities are shared
            to describe the platform architecture and roadmap transparently rather than to imply
            completed field validation, independent security certification or regulatory sign-off.
          </div>
        </div>
      </section>

      {/* 17. FINAL HOMEPAGE CTA (Dark Editorial Closing) */}
      <section
        className="bg-[#232923] text-[#F5F5EF] py-20 md:py-28 border-t border-[rgba(245,245,239,0.14)]"
        aria-labelledby="closing-cta-heading"
      >
        <div className="bc-container">
          <Reveal>
            <div className="max-w-3xl">
              <h2
                id="closing-cta-heading"
                className="text-[2.25rem] sm:text-[3rem] lg:text-[3.5rem] font-semibold leading-[1.08] tracking-[-0.03em] text-[#F5F5EF]"
              >
                Better tools.
                <br />
                Better coordination.
                <br />
                Better security operations.
              </h2>
              <p className="mt-6 max-w-xl text-[1.0625rem] leading-relaxed text-[#D9DDD4]">
                Discover a more connected approach to private security with Black Carapace.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link to="/contact" className="bc-btn bc-btn-signal">
                  <span>Request early access</span>
                  <ArrowRight size={17} aria-hidden="true" />
                </Link>
                <Link to="/about" className="bc-btn bc-btn-outline-light">
                  Learn about Black Carapace
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
