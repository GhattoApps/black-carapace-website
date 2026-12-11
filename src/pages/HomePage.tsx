import { ArrowUpRight, Check, MapPin, Shield } from "lucide-react";
import { PageHero } from "@/components/HeroBackdrop";
import { Action, Closing, Handset, TextLink } from "@/components/Marketing";
import { MobileAppExpandSection } from "@/components/MobileAppExpandSection";
import { BrandMark } from "@/components/BrandMark";
import { articleDate, articles } from "@/content/articles";
import { productFaqs, products } from "@/content/products";

const previews = [
  {
    kind: "personal",
    mode: "light",
    title: "Make a plan with the people you trust.",
    description: "For individuals, families and residents. The free app is designed to work without an estate membership.",
    highlights: ["Set a safety check-in timer", "Choose trusted emergency contacts", "Decide when to share your location"],
  },
  {
    kind: "pro",
    mode: "dark",
    title: "Keep a clear record of every shift.",
    description: "For guards, supervisors, security companies and estate teams. Review what happened across posts and sites.",
    highlights: ["Plan shift coverage and patrol routes", "Record GPS checkpoints and evidence", "Review incidents in Web Command"],
  },
] as const;

export function HomePage() {
  const latestArticle = articles[0];

  return <>
    <PageHero>
      <section className="site-hero site-wrap" aria-labelledby="home-title">
        <div className="site-hero-copy">
          <h1 id="home-title">Personal safety.<br />Professional security.</h1>
          <p>One connected platform for Nigeria, with a free app for personal safety and a professional app for teams protecting estates and other sites.</p>
          <div className="site-actions">
            <Action href="/contact?interest=personal">Request early access</Action>
            <Action href="/how-it-works" secondary>See how the apps work</Action>
          </div>
          <p className="release-note">Both apps are in development.</p>
        </div>
        <div className="hero-apps" aria-label="The two Black Carapace apps">
          <a href={products.personal.path}>
            <BrandMark size={42} showWordmark={false} />
            <div><h2>Personal Safety</h2><p>Plan check-ins and reach the people you choose. Free for individuals and families.</p></div>
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
          <a href={products.pro.path}>
            <BrandMark product="pro" size={42} showWordmark={false} />
            <div><h2>Professional Security</h2><p>Plan shifts, document patrols and coordinate incidents with your team.</p></div>
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
      </section>
    </PageHero>

    <section className="site-light surface-light" aria-labelledby="show-products">
      <div className="site-wrap site-section home-stage">
        <div className="preview-heading"><h2 id="show-products">Explore both apps</h2><p>Pre-release interface concepts with sample data.</p></div>
        <div className="home-product-previews">
          {previews.map(({ kind, mode, title, description, highlights }) => <article className="home-product" data-product={kind} key={kind}>
            <div className="home-product-copy">
              <p className="site-label">{products[kind].name}</p>
              <h3>{title}</h3>
              <p>{description}</p>
              <p className="preview-scope">{kind === "personal" ? "Planned features" : "Pre-release scope"}</p>
              <ul>{highlights.map((feature) => <li key={feature}><Check aria-hidden="true" size={15} />{feature}</li>)}</ul>
              <TextLink href={products[kind].path}>Explore {products[kind].label}</TextLink>
            </div>
            <div className="home-product-visual"><Handset kind={kind} mode={mode} sizes="(max-width: 620px) 61vw, (max-width: 1100px) 31vw, 220px" /></div>
          </article>)}
        </div>
      </div>
    </section>

    <section className="home-connection-band">
      <div className="site-wrap site-section site-split site-connection home-stage">
        <picture>
          <source media="(max-width: 700px)" srcSet="/images/hero-estate-dusk-800.webp" />
          <img src="/images/hero-estate-dusk.webp" alt="Illustrative estate entrance at dusk" width="1440" height="966" loading="lazy" decoding="async" />
        </picture>
        <div>
          <h2>Where personal safety meets estate security.</h2>
          <p>Personal safety is designed to work independently. In a planned workflow, approved estate members could request eligible assistance and an authorized team could coordinate in Black Carapace Pro.</p>
          <ul className="connection-notes">
            <li><MapPin size={18} aria-hidden="true" />Estate membership is optional.</li>
            <li><Shield size={18} aria-hidden="true" />Access depends on consent and each person’s role.</li>
          </ul>
          <TextLink href="/how-it-works#connected-workflow">See how estate membership works</TextLink>
        </div>
      </div>
    </section>

    <MobileAppExpandSection />
    <section className="site-light surface-light" aria-labelledby="home-company">
      <div className="site-wrap site-section site-split home-company">
        <div>
          <h2 id="home-company">Why we’re building Black Carapace</h2>
          <p>Families need a way to organize their own safety plans. Security teams need a clear record of what happens on site. We’re building separate tools for those jobs, with a way for them to work together when a resident needs their estate team.</p>
          <TextLink href="/about">About us</TextLink>
        </div>
        <img src="/images/who-facility-gatehouse.webp"
          srcSet="/images/who-facility-gatehouse-800.webp 800w, /images/who-facility-gatehouse.webp 1200w"
          sizes="(max-width: 620px) 90vw, 48vw" width="1200" height="800"
          alt="Illustration of a gatehouse at a residential estate" loading="lazy" decoding="async" />
      </div>
    </section>
    {latestArticle && <section className="home-journal surface-light" aria-labelledby="home-journal">
      <div className="site-wrap site-section home-journal-layout">
        <div>
          <h2 id="home-journal">From the blog</h2>
          <TextLink href="/blog">Browse the blog</TextLink>
        </div>
        <article>
          <time dateTime={latestArticle.published}>{articleDate(latestArticle.published)}</time>
          <h3><a href={latestArticle.path}>{latestArticle.title}</a></h3>
          <p>{latestArticle.description}</p>
          <TextLink href={latestArticle.path}>Read the article</TextLink>
        </article>
      </div>
    </section>}
    <section className="site-wrap site-section site-split">
      <h2>Good to know</h2>
      <div className="site-faq">{productFaqs.map(({ question, answer }) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
    </section>
    <Closing />
  </>;
}
