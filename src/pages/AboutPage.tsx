import { Action, Intro, TextLink } from "@/components/Marketing";

const principles = [
  {
    title: "Personal choice",
    description: "People should be able to make a safety plan without joining an estate. They should decide who can receive an alert and when to share their location.",
  },
  {
    title: "Clear records",
    description: "A guard should be able to show what happened during a shift. A supervisor should be able to review that record before deciding what needs attention.",
  },
  {
    title: "A clear boundary",
    description: "Resident information and professional records serve different purposes. Access should reflect each person’s role and the reason they need it.",
  },
] as const;

export function AboutPage() {
  return <>
    <Intro title="About Black Carapace" summary="We’re building personal safety and professional security tools for people and teams in Nigeria." />

    <section className="site-light surface-light" aria-labelledby="about-mission">
      <div className="site-wrap site-section site-split about-story">
        <div>
          <h2 id="about-mission">Why we started building</h2>
          <p>A family planning for an emergency faces a different problem from a guard documenting a patrol. Both need a reliable record of what was agreed, what happened and who should know.</p>
          <p>That’s why we’re building two apps. Black Carapace is for individuals and families. Black Carapace Pro is for security teams. At participating estates, a planned workflow would let approved residents reach an authorized team for eligible assistance.</p>
        </div>
        <figure>
          <img src="/images/who-residential-estate.webp"
            srcSet="/images/who-residential-estate-800.webp 800w, /images/who-residential-estate.webp 1200w"
            sizes="(max-width: 620px) 90vw, 48vw" width="1200" height="800"
            alt="Illustrative aerial view of a residential estate" loading="lazy" decoding="async" />
          <figcaption>Illustrative residential estate</figcaption>
        </figure>
      </div>
    </section>

    <section className="about-principles surface-light" aria-labelledby="about-principles">
      <div className="site-wrap site-section site-split">
        <h2 id="about-principles">What guides the work</h2>
        <dl>
          {principles.map(({ title, description }) => <div key={title}>
            <dt>{title}</dt><dd>{description}</dd>
          </div>)}
        </dl>
      </div>
    </section>

    <section className="site-wrap site-section site-split" aria-labelledby="about-contact">
      <h2 id="about-contact">Talk to us</h2>
      <div>
        <p>Both apps are in development. Use the enquiry page to prepare a note about early access or working together.</p>
        <div className="site-actions about-actions">
          <Action href="/contact">Contact Black Carapace</Action>
          <TextLink href="/platform#development-status">Read the development status</TextLink>
        </div>
      </div>
    </section>
  </>;
}
