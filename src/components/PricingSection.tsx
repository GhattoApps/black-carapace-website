import { Link } from "react-router-dom";
import { ArrowUpRight, Check } from "lucide-react";
import { Reveal } from "@/components/Reveal";

interface PricingTier {
  id: string;
  name: string;
  price: string;
  unit: string;
  scope: string;
  description: string;
  featured?: boolean;
  badge?: string;
  features: string[];
  ctaVariant: "light" | "primary" | "dark";
}

const PRICING_TIERS: PricingTier[] = [
  {
    id: "essentials",
    name: "Essentials",
    price: "₦50,000",
    unit: "/ month",
    scope: "Up to 10 guards · 1 site",
    description: "Structured daily patrol logs and gatehouse oversight for a single residential estate.",
    features: [
      "Up to 10 active guards",
      "1 estate or facility site",
      "Shift clock-in & patrol logs",
      "Geofence & checkpoint checks",
      "Inactivity & missed-check alerts",
      "Monthly PDF shift reports",
    ],
    ctaVariant: "light",
  },
  {
    id: "pro",
    name: "Pro",
    price: "₦100,000",
    unit: "/ month",
    scope: "Up to 25 guards · Up to 3 sites",
    description:
      "Multi-gate and multi-site shift oversight with broader alert delivery as features roll out.",
    featured: true,
    badge: "Most popular",
    features: [
      "Up to 25 active guards",
      "Up to 3 estate sites",
      "Everything in Essentials",
      "SMS & WhatsApp alerts (in development)",
      "AI-assisted alert summaries (planned)",
      "Priority onboarding & support",
    ],
    ctaVariant: "primary",
  },
  {
    id: "security-company",
    name: "Security Company",
    price: "₦3,500",
    unit: "/ active guard / mo",
    scope: "Minimum 30 guards · Unlimited client sites",
    description:
      "Built for private security companies managing shifts across multiple client estates.",
    features: [
      "Minimum 30 active guards",
      "Unlimited client estate sites",
      "Multi-estate supervisor portal",
      "Isolated estate & vendor HR records",
      "Everything in Pro",
      "Dedicated rollout & priority support",
    ],
    ctaVariant: "dark",
  },
];

export function PricingSection() {
  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="surface-light bg-[#FFFFFF] text-[#09090B] py-20 sm:py-28 border-t border-[#E4E7E2]"
    >
      <div className="bc-container space-y-12">
        <Reveal className="max-w-2xl space-y-3">
          <h2
            id="pricing-heading"
            className="text-[1.85rem] sm:text-[2.45rem] font-semibold leading-[1.08] tracking-[-0.03em] text-[#09090B]"
          >
            Simple, transparent pricing.
          </h2>
          <p className="text-[1rem] leading-relaxed text-[#3D453D] m-0">
            Monthly plans for residential estates and per-guard pricing for private security
            companies.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {PRICING_TIERS.map((tier, idx) => {
            if (tier.featured) {
              return (
                <Reveal key={tier.id} delay={idx * 0.06} className="flex">
                  <article className="w-full rounded-[22px] p-2 bg-[#09090B] shadow-[0_28px_70px_-24px_rgba(9,9,11,0.38)] flex flex-col">
                  <div className="rounded-[16px] border border-white/[0.08] bg-[#111312] p-6 sm:p-8 text-[#F5F5EF] flex-1 flex flex-col justify-between gap-8">
                    <div className="space-y-5">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-[1.25rem] font-semibold text-[#F5F5EF]">
                          {tier.name}
                        </h3>
                        {tier.badge && (
                          <span className="rounded-full bg-[#B5CF84]/15 border border-[#B5CF84]/35 px-3 py-0.5 text-[0.75rem] font-semibold text-[#B5CF84]">
                            {tier.badge}
                          </span>
                        )}
                      </div>

                      <div className="space-y-1">
                        <div className="flex items-baseline gap-2">
                          <span className="bc-tabular text-[2.25rem] sm:text-[2.5rem] font-semibold tracking-[-0.03em] text-[#F5F5EF]">
                            {tier.price}
                          </span>
                          <span className="text-[0.875rem] text-[#8D948B]">{tier.unit}</span>
                        </div>
                        <div className="text-[0.875rem] font-medium text-[#B5CF84]">
                          {tier.scope}
                        </div>
                      </div>

                      <p className="text-[0.9375rem] leading-relaxed text-[#B8BEB5] m-0">
                        {tier.description}
                      </p>

                      <ul className="space-y-2.5 border-t border-white/[0.08] pt-5 text-[0.875rem] text-[#F5F5EF] list-none p-0 m-0">
                        {tier.features.map((feat) => (
                          <li key={feat} className="flex items-start gap-2.5">
                            <Check
                              size={16}
                              className="mt-0.5 shrink-0 text-[#B5CF84]"
                              aria-hidden="true"
                            />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Link
                      to={`/contact?plan=${tier.id}`}
                      className="group bc-btn bc-btn-primary bc-btn-primary-chip w-full justify-between px-5"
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
                  </div>
                </article>
                </Reveal>
              );
            }

            return (
              <Reveal key={tier.id} delay={idx * 0.06} className="flex">
                <article className="w-full bc-bezel-outer-light flex flex-col">
                <div className="bc-bezel-inner-light p-6 sm:p-8 flex-1 flex flex-col justify-between gap-8">
                  <div className="space-y-5">
                    <h3 className="text-[1.25rem] font-semibold text-[#09090B]">{tier.name}</h3>

                    <div className="space-y-1">
                      <div className="flex items-baseline gap-2">
                        <span className="bc-tabular text-[2.25rem] sm:text-[2.5rem] font-semibold tracking-[-0.03em] text-[#09090B]">
                          {tier.price}
                        </span>
                        <span className="text-[0.875rem] text-[#565F56]">{tier.unit}</span>
                      </div>
                      <div className="text-[0.875rem] font-semibold text-[#2C4020]">
                        {tier.scope}
                      </div>
                    </div>

                    <p className="text-[0.9375rem] leading-relaxed text-[#3D453D] m-0">
                      {tier.description}
                    </p>

                    <ul className="space-y-2.5 border-t border-[#E4E7E2] pt-5 text-[0.875rem] text-[#09090B] list-none p-0 m-0">
                      {tier.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5">
                          <Check
                            size={16}
                            className="mt-0.5 shrink-0 text-[#2C4020]"
                            aria-hidden="true"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {tier.ctaVariant === "dark" ? (
                    <Link
                      to={`/contact?plan=${tier.id}`}
                      className="group bc-btn bc-btn-dark bc-btn-primary-chip w-full justify-between px-5"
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
                  ) : (
                    <Link
                      to={`/contact?plan=${tier.id}`}
                      className="bc-btn bc-btn-secondary-light w-full"
                    >
                      Request early access
                    </Link>
                  )}
                </div>
              </article>
              </Reveal>
            );
          })}
        </div>

        <p className="text-[0.8125rem] text-[#565F56] m-0">
          Indicative early-access pricing in Nigerian Naira (NGN). Commercial billing begins only
          upon live deployment; items labeled in development or planned follow pilot milestones.
        </p>
      </div>
    </section>
  );
}
