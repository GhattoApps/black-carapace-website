import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const SOLUTIONS = [
  {
    id: "residential-estates",
    eyebrow: "01 · Residential Estates",
    title: "Structured protection and institutional memory for your estate",
    body: "Residential estates often lose operational continuity whenever security personnel rotate or service providers change. Black Carapace keeps estate boundaries, gatehouse anchors, waypoint definitions and safety history anchored to the estate workspace itself.",
    points: [
      "Estate-owned boundaries, waypoints and historical configuration records",
      "Clear separation between estate safety records and vendor HR files",
      "Planned privacy-hardened resident visibility with delayed broad-zone summaries",
    ],
    image: "/images/who-residential-estate.webp",
    alt: "Elevated view of a contemporary residential estate community in warm late-afternoon light",
  },
  {
    id: "security-companies",
    eyebrow: "02 · Private Security Companies",
    title: "Coordinate teams across estates without losing fairness",
    body: "Security providers need reliable tools to manage shifts, verify field readiness and support Guards operating across dispersed sites — without turning software into an unfair surveillance mechanism or losing records to cellular dead zones.",
    points: [
      "Multi-estate oversight under one authenticated Supervisor workflow",
      "Fair, deterministic appraisal foundations with full revision history and guard dispute support",
      "Isolated company employee records preserved across client transitions",
    ],
    image: "/images/who-security-supervisor.webp",
    alt: "Security operations supervisor reviewing operational records on a tablet in natural office daylight",
  },
  {
    id: "property-managers",
    eyebrow: "03 · Property and Facility Managers",
    title: "Informed operational oversight built on verifiable records",
    body: "Replace informal end-of-week summaries and scattered messaging threads with an organized, auditable view of gatehouse coverage, patrol execution and incident coordination.",
    points: [
      "Clear distinction between verified activity, pending uploads and connectivity gaps",
      "Auditable incident escalation and human acknowledgement records",
      "Consistent operational documentation across gatehouses and perimeter sectors",
    ],
    image: "/images/who-facility-gatehouse.webp",
    alt: "Architectural estate gatehouse and entry canopy at golden hour",
  },
];

export function SolutionsPage() {
  return (
    <>
      <section className="bg-[#101311] text-[#F5F5EF] py-16 md:py-24 border-b border-[rgba(245,245,239,0.12)]">
        <div className="bc-container max-w-4xl">
          <p className="bc-eyebrow text-[#B5CF84] m-0">SOLUTIONS</p>
          <h1 className="mt-4 text-[2.25rem] sm:text-[3.1rem] font-semibold leading-[1.1] text-[#F5F5EF]">
            Different responsibilities. One shared purpose.
          </h1>
          <p className="mt-6 max-w-2xl text-[1.0625rem] leading-relaxed text-[#D9DDD4]">
            Black Carapace supports the distinct operational needs of residential estates, private
            security companies and facility managers — connecting every team around clearer facts.
          </p>
        </div>
      </section>

      <section className="surface-light bg-[#F5F5EF] text-[#101311] py-16 md:py-24">
        <div className="bc-container divide-y divide-[#D9DDD4]">
          {SOLUTIONS.map((item, idx) => (
            <Reveal key={item.id}>
              <article
                id={item.id}
                className="py-14 first:pt-0 last:pb-0 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
              >
                <div className={`lg:col-span-6 space-y-5 ${idx % 2 === 1 ? "lg:order-2" : ""}`}>
                  <p className="bc-eyebrow text-[#3D453D] m-0">{item.eyebrow}</p>
                  <h2 className="text-[1.75rem] sm:text-[2.15rem] font-semibold leading-tight text-[#101311]">
                    {item.title}
                  </h2>
                  <p className="text-[1rem] leading-relaxed text-[#3D453D] m-0">{item.body}</p>
                  <ul className="space-y-2.5 pt-2 text-[0.9375rem] text-[#101311]">
                    {item.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 rounded-full bg-[#232923] shrink-0"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className={`lg:col-span-6 ${idx % 2 === 1 ? "lg:order-1" : ""}`}>
                  <div className="overflow-hidden rounded-[8px] border border-[#D9DDD4] bg-[#FFFFFF]">
                    <img
                      src={item.image}
                      alt={item.alt}
                      width={1200}
                      height={800}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-auto aspect-[3/2] object-cover block"
                    />
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="surface-light bg-[#FFFFFF] text-[#101311] py-16 md:py-20 border-t border-[#D9DDD4]">
        <div className="bc-container flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="text-[1.75rem] font-semibold text-[#101311]">
              Interested in evaluating Black Carapace for your sites?
            </h2>
            <p className="mt-2 text-[1rem] text-[#3D453D] m-0">
              Share your estate or security company context through our early-access enquiry form.
            </p>
          </div>
          <Link to="/contact" className="bc-btn bc-btn-dark self-start md:self-center">
            <span>Request early access</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
