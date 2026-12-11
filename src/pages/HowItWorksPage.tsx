import { Closing, EstateMap, Handset, Intro, TextLink } from "@/components/Marketing";

const personalSteps = [
  ["Choose who to contact", "When registration opens, choose the people you trust to hear from you if you need help. Joining an estate is optional."],
  ["Plan a check-in", "For a late journey or appointment, the planned timer would give you a way to agree when to check in and what a contact should do if you miss it."],
  ["Set when to share your location", "The planned SOS flow is designed to reach chosen contacts and share your location with your consent. Delivery and response depend on availability and connectivity."],
];

const proSteps = [
  ["Set up the team and site", "Approval-based guard onboarding and separate estate and provider workspaces have been tested internally. These foundations are intended for guards, supervisors and authorized estate teams."],
  ["Run a shift and document patrols", "Shift check-ins and offline syncing are in development. Planned patrol tools would guide guards through routes and GPS checkpoints. Private photo storage has been tested internally."],
  ["Review records and coordinate incidents", "Supervisor Web Command sign-in has been tested internally. Incident coordination is in development, and planned AI-assisted reviews would support human judgement."],
];

export function HowItWorksPage() {
  return <>
    <Intro title="How the two apps work together" summary="See how an individual could plan for an emergency, how a security team records a shift, and where approved estate membership would connect the two." />
    <section className="site-light surface-light" id="personal-workflow" aria-labelledby="personal-workflow-title">
      <div className="site-wrap site-section site-split workflow-journey">
        <div>
          <p className="site-label">Black Carapace · In development</p>
          <h2 id="personal-workflow-title">Personal Safety</h2>
          <p>For individuals, families, property owners and estate residents.</p>
          <ol className="workflow-list">{personalSteps.map(([title, detail]) => <li key={title}><h3>{title}</h3><p>{detail}</p></li>)}</ol>
          <TextLink href="/personal-safety">Explore the free Personal Safety app</TextLink>
        </div>
        <figure className="journey-visual journey-personal">
          <Handset kind="personal" mode="light" sizes="(max-width: 620px) 61vw, 230px" />
          <figcaption>Illustrative personal safety interface · Sample data</figcaption>
        </figure>
      </div>
    </section>
    <section className="home-connection-band" id="professional-workflow" aria-labelledby="professional-workflow-title">
      <div className="site-wrap site-section site-split workflow-journey">
        <figure className="journey-visual journey-professional">
          <Handset kind="pro" mode="dark" sizes="(max-width: 620px) 61vw, 230px" />
          <figcaption>Illustrative professional security interface · Sample data</figcaption>
        </figure>
        <div>
          <p className="site-label">Black Carapace Pro · In development</p>
          <h2 id="professional-workflow-title">Professional Security</h2>
          <p>For guards, supervisors, security companies and authorized estate or property managers.</p>
          <ol className="workflow-list">{proSteps.map(([title, detail]) => <li key={title}><h3>{title}</h3><p>{detail}</p></li>)}</ol>
          <TextLink href="/professional-security">Explore Black Carapace Pro</TextLink>
        </div>
      </div>
    </section>
    <section className="site-light surface-light" id="connected-workflow" aria-labelledby="connected-title">
      <div className="site-wrap site-section site-split site-connection">
        <figure className="workflow-map"><EstateMap route /><figcaption>Illustrative map of a participating estate</figcaption></figure>
        <div>
          <p className="site-label">Planned estate workflow</p>
          <h2 id="connected-title">Approved membership connects the apps.</h2>
          <p>Residents would request membership or accept an invitation from a participating estate. After approval, eligible requests could reach its authorized security team. Residents would see only the information shared for their role.</p>
          <p>Neither app guarantees a response. In an emergency, use established local emergency channels.</p>
          <TextLink href="/platform#development-status">See what has been tested and what is planned</TextLink>
        </div>
      </div>
    </section>
    <Closing />
  </>;
}
