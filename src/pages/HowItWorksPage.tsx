import { Closing, EstateMap, Intro, TextLink } from "@/components/Marketing";

const steps = [
  ["Set up your personal safety plan", "When registration opens, choose trusted emergency contacts in Black Carapace and decide when to share your location. An estate account is optional."],
  ["Request membership if it applies to you", "Find a participating estate or accept an invitation. The estate approves membership before resident-only reports and assistance become available."],
  ["Ask for help through an eligible workflow", "Authorized teams can coordinate eligible estate requests through Black Carapace Pro. Availability and connectivity affect delivery and response."],
  ["Keep access scoped to each role", "A shared backend connects approved workflows. Residents see their own information and approved reports. Professional shift records and evidence stay with authorized teams."],
];

export function HowItWorksPage() {
  return <>
    <Intro title="How the two apps work together" summary="Personal safety stands on its own. Approved estate membership gives residents and authorized teams a way to coordinate when an eligible request comes up." />
    <section className="site-light surface-light">
      <div className="site-wrap site-section site-split">
        <div><h2>From personal setup to estate assistance</h2><figure className="workflow-map"><EstateMap route /><figcaption>Illustrative estate map</figcaption></figure></div>
        <ol className="workflow-list">{steps.map(([title, detail]) => <li key={title}><h3>{title}</h3><p>{detail}</p></li>)}</ol>
      </div>
    </section>
    <section className="site-wrap site-section site-split">
      <h2>For professional teams</h2>
      <div><p>Plan shifts and patrol routes, record checkpoint checks, review incidents in Web Command and keep estate teams informed within the permissions of their role.</p><TextLink href="/professional-security">Explore professional workflows</TextLink></div>
    </section>
    <Closing />
  </>;
}
