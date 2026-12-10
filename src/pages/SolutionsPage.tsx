import { Closing, Intro, TextLink } from "@/components/Marketing";

const audiences = [
  { id: "individuals-and-families", title: "Individuals and families", body: "Choose your trusted emergency contacts, set check-in timers and plan when to share your location. You can register when the app opens even if you do not live in an estate.", path: "/personal-safety", link: "Explore Personal Safety" },
  { id: "residential-estates", title: "Residential estates and residents", body: "Give approved residents a way to find eligible estate assistance and receive privacy-protected reports. Use Pro to coordinate authorized security operations.", path: "/how-it-works", link: "See how estate membership connects the apps" },
  { id: "security-companies", title: "Guards and security companies", body: "Plan shift coverage, verify patrols with GPS checkpoints and evidence, and give Supervisors a clearer timeline for reviewing incidents and appraisals.", path: "/professional-security", link: "Explore Black Carapace Pro" },
  { id: "property-managers", title: "Property and estate managers", body: "Coordinate permissions, estate mapping and reporting across sites. Authorized managers can review operational records while resident access remains scoped to approved information.", path: "/pricing", link: "Review indicative team plans" },
] as const;

export function SolutionsPage() {
  return <>
    <Intro title="Safety for people. Security for places." summary="Find the right Black Carapace workflow for your household, estate, property portfolio or Guard team." />
    <section className="site-light surface-light">
      <div className="site-wrap site-section audience-list">
        {audiences.map(({ id, title, body, path, link }) => <article id={id} key={id} className="site-split"><h2>{title}</h2><div><p>{body}</p><TextLink href={path}>{link}</TextLink></div></article>)}
      </div>
    </section>
    <Closing />
  </>;
}
