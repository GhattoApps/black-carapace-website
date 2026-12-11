import { Check } from "lucide-react";
import { proPlans } from "@/content/products";
import { Action } from "./Marketing";

export function PricingSection() {
  return <section id="pro-pricing" className="site-light surface-light pro-pricing" aria-labelledby="pricing-heading">
    <div className="site-wrap site-section">
      <div className="pricing-intro">
        <div><p className="site-label">Black Carapace Pro</p><h2 id="pricing-heading">Plans for professional security teams.</h2></div>
        <p>Indicative early-access pricing. The checklists describe proposed plan scope and development status. Plan enquiries do not start a subscription.</p>
      </div>
      <div className="pricing-plans">
        {proPlans.map((plan) => <article key={plan.id} className="plan-card" data-featured={plan.id === "pro"}>
          <div className="plan-heading">
            <h3>{plan.name}</h3>
            {plan.id === "pro" && <span className="plan-featured">Multi-site plan</span>}
          </div>
          <p className="site-price">{plan.price}</p>
          <p className="plan-unit">{plan.unit}</p>
          <p className="plan-limits"><strong>{plan.guards}</strong><strong>{plan.sites}</strong></p>
          <p className="plan-description">{plan.detail}</p>
          <ul className="plan-checklist" aria-label={`${plan.name} feature scope`}>
            {plan.features.map(({ label, status }) => <li key={label}>
              <Check size={15} aria-hidden="true" /><span>{label}<small>{status}</small></span>
            </li>)}
          </ul>
          <Action href={`/contact?interest=business&plan=${plan.id}`}>Enquire about {plan.name}</Action>
        </article>)}
      </div>
      <p className="pricing-footnote">Personal Safety is free. Availability and final terms for professional plans will be confirmed before a pilot or commercial agreement.</p>
    </div>
  </section>;
}
