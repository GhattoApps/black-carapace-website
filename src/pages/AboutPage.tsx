import { Intro, TextLink } from "@/components/Marketing";

export function AboutPage() {
  return <>
    <Intro title="About Black Carapace" summary="We’re developing connected safety and security tools for people and professional teams in Nigeria." />
    <section className="site-light surface-light">
      <div className="site-wrap site-section site-split">
        <h2>Personal choice. Clear professional responsibility.</h2>
        <div><p>A family should be able to set up a safety plan without joining an estate. A Guard should be able to show what happened during a shift. Black Carapace is designed for both needs, with separate apps and clearly scoped access.</p><p>When an estate approves membership, its residents and authorized security team can use shared workflows without giving residents access to internal patrol records. Consent and role-based access shape what can be shared.</p><TextLink href="/platform#development-status">Read the current build status</TextLink></div>
      </div>
    </section>
    <section className="site-wrap site-section site-split">
      <h2>Talk to the team</h2>
      <div><p>Contact Black Carapace about early access, estate pilots, partnerships or this public website. Neither mobile app has a verified public release.</p><TextLink href="/contact">Contact Black Carapace</TextLink><TextLink href="/privacy">Read our website Privacy Policy</TextLink></div>
    </section>
  </>;
}
