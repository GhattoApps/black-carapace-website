import { Closing, Intro, TextLink } from "@/components/Marketing";

const audiences = [
  { id: "individuals-and-families", title: "Individuals and families", body: "The planned app would let you choose trusted contacts, set a check-in timer and decide when to share your location. Estate membership is optional.", path: "/personal-safety", link: "Explore Personal Safety" },
  { id: "residential-estates", title: "Residential estates and residents", body: "The planned estate workflow would let approved residents request eligible assistance and receive privacy-protected reports. Authorized teams would coordinate those requests in Pro.", path: "/how-it-works", link: "See how estate membership connects the apps" },
  { id: "security-companies", title: "Guards and security companies", body: "Pro is in development for teams planning shift coverage, recording patrol evidence and reviewing incidents. GPS checkpoints and guard appraisals are part of the planned scope.", path: "/professional-security", link: "Explore Black Carapace Pro" },
  { id: "property-managers", title: "Property and estate managers", body: "The planned estate mapping and reporting tools would help authorized managers review operations across sites. Resident access would remain limited to approved information.", path: "/pricing", link: "Review indicative team plans" },
] as const;

export function SolutionsPage() {
  return <>
    <Intro title="Safety for people. Security for places." summary="Find the right Black Carapace workflow for your household, estate, property portfolio or guard team." />
    <section className="site-light surface-light">
      <div className="site-wrap site-section audience-list">
        {audiences.map(({ id, title, body, path, link }) => <article id={id} key={id} className="site-split"><h2>{title}</h2><div><p>{body}</p><TextLink href={path}>{link}</TextLink></div></article>)}
      </div>
    </section>
    <Closing />
  </>;
}
