import { Action, Intro, TextLink } from "@/components/Marketing";
import { proPlans } from "@/content/products";

export function PricingPage() {
  return <>
    <Intro title="Black Carapace pricing" summary="Free personal safety and separate indicative plans for professional security teams in Nigeria." />
    <section className="site-light surface-light">
      <div className="site-wrap site-section site-split">
        <div><p className="site-label">Personal Safety</p><h2>Black Carapace</h2></div>
        <div>
          <p className="site-price">Free</p>
          <p>Use independent personal safety tools and estate membership features where eligible. A professional subscription is optional and has no bearing on access to the free app.</p>
          <TextLink href="/personal-safety">Explore the free public app</TextLink>
        </div>
      </div>
    </section>
    <section className="site-wrap site-section">
      <p className="site-label">Professional Security</p>
      <h2>Black Carapace Pro</h2>
      <p className="site-lead">Indicative early-access pricing. Availability, scope and final terms will be confirmed before a pilot or commercial agreement.</p>
      <div className="pricing-plans">
        {proPlans.map((plan) => <article key={plan.name}><h3>{plan.name}</h3><p className="site-price">{plan.price}</p><p>{plan.unit}</p><p><strong>{plan.limits}</strong></p><p>{plan.detail}</p></article>)}
      </div>
      <Action href="/contact?interest=business">Make a business enquiry</Action>
    </section>
  </>;
}
