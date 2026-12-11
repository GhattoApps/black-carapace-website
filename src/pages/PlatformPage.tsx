import { Closing, Intro, ProductSwitch, TextLink } from "@/components/Marketing";

export function PlatformPage() {
  return <>
    <Intro title="One connected security platform" summary="Black Carapace is in development for individuals planning for emergencies. Black Carapace Pro is in development for professional security teams. A planned workflow would connect the two through approved estate membership." />
    <ProductSwitch />
    <section id="development-status" className="site-wrap site-section site-split">
      <h2>Development and release status</h2>
      <dl className="feature-list">
        <div><dt>Internally tested Pro foundations</dt><dd>Previous internal testing covered separate estate and provider workspaces, Supervisor Web Command sign-in, approval-based Guard onboarding and private photo storage.</dd></div>
        <div><dt>In development</dt><dd>Pro shift check-ins, offline syncing and estate emergency coordination are being developed ahead of field pilots.</dd></div>
        <div><dt>Planned</dt><dd>The public personal safety experience, privacy-protected resident reports and AI-assisted reviews are part of the planned scope. A release date has yet to be announced.</dd></div>
        <div><dt>Public release</dt><dd>Neither mobile application has a verified public release. <TextLink href="/contact">Ask about early access</TextLink></dd></div>
      </dl>
    </section>
    <Closing />
  </>;
}
