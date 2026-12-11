import { Intro, TextLink } from "@/components/Marketing";
import { PricingSection } from "@/components/PricingSection";

export function PricingPage() {
  return <>
    <Intro title="Black Carapace pricing" summary="A free Personal Safety app and indicative commercial plans for professional security teams in Nigeria." />
    <section className="home-connection-band">
      <div className="site-wrap site-section site-split free-pricing">
        <div><p className="site-label">Personal Safety</p><h2>Black Carapace</h2></div>
        <div>
          <p className="site-price">Free</p>
          <p>The app is in development for individuals and families. You won’t need an estate membership or a professional subscription to use its personal safety tools.</p>
          <TextLink href="/personal-safety">Explore Personal Safety</TextLink>
        </div>
      </div>
    </section>
    <PricingSection />
  </>;
}
