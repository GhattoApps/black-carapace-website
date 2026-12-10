import { Action, Closing, HeroVisual, ProductSwitch, TextLink } from "@/components/Marketing";
import { productFaqs } from "@/content/products";

export function HomePage() {
  return <>
    <section className="site-hero site-wrap" aria-labelledby="home-title">
      <div className="site-hero-copy">
        <h1 id="home-title">Personal safety.<br />Professional security.<br /><span>One connected platform.</span></h1>
        <p>Two apps built for Nigeria. One gives you a way to reach people you trust. The other helps security teams protect the places they serve.</p>
        <div className="site-actions"><Action href="/contact?interest=personal">Request early access</Action><Action href="/contact?interest=business" secondary>Business enquiry</Action></div>
        <p className="release-note">Both apps are in development.</p>
      </div>
      <HeroVisual />
    </section>

    <ProductSwitch />

    <section className="site-wrap site-section site-split site-connection">
      <picture>
        <source media="(max-width: 700px)" srcSet="/images/hero-estate-dusk-800.webp" />
        <img src="/images/hero-estate-dusk.webp" alt="Illustrative estate entrance at dusk" width="1440" height="966" loading="lazy" decoding="async" />
      </picture>
      <div>
        <h2>How the apps connect at participating estates</h2>
        <p>With approved membership, a resident can use Black Carapace to request eligible assistance. The estate’s authorized team can coordinate through Black Carapace Pro. Both apps use one secure backend, with access based on roles and consent.</p>
        <TextLink href="/how-it-works">See how estate membership works</TextLink>
      </div>
    </section>

    <section className="site-light surface-light" id="pricing">
      <div className="site-wrap site-section site-split">
        <div><h2>Free for individuals. Plans for teams.</h2></div>
        <div><p>Use the free personal app independently. Black Carapace Pro has separate indicative plans for estates and security companies.</p><TextLink href="/pricing">Compare pricing and plan limits</TextLink></div>
      </div>
    </section>

    <section className="site-wrap site-section site-split">
      <h2>Good to know</h2>
      <div className="site-faq">{productFaqs.map(({ question, answer }) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
    </section>
    <Closing />
  </>;
}
