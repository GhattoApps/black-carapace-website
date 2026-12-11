import { Action, Closing, DownLink, Handset, TextLink } from "@/components/Marketing";
import { PageHero } from "@/components/HeroBackdrop";
import { products } from "@/content/products";

export function ProductPage({ kind }: { kind: keyof typeof products }) {
  const product = products[kind];
  return <>
    <PageHero><section className="site-wrap site-product-hero site-split">
      <div>
        <p className="site-label">{product.label}</p>
        <h1>{product.name}</h1>
        <p className="product-promise">{product.headline}</p>
        <p className="site-lead">{product.description}</p>
        <div className="site-actions"><Action href={product.intent}>{product.cta}</Action><DownLink href="#capabilities">Explore capabilities</DownLink></div>
      </div>
      <figure className={kind === "pro" ? "product-figure pro-figure" : "product-figure"}>
        <div className="product-handsets"><Handset kind={kind} mode="light" priority /><Handset kind={kind} mode="dark" eager /></div>
        <figcaption>Pre-release product previews · Sample data</figcaption>
      </figure>
    </section></PageHero>
    <section id="capabilities" className="site-light surface-light">
      <div className="site-wrap site-section site-split">
        <div><h2>{kind === "personal" ? "Tools for your own safety plan" : "Tools for the people running security shifts"}</h2><p>Feature scope for the planned public release.</p></div>
        <dl className="feature-list">{product.features.map(([title, detail]) => <div key={title}><dt>{title}</dt><dd>{detail}</dd></div>)}</dl>
      </div>
    </section>
    <section className="site-wrap site-section site-split">
      <h2>{kind === "personal" ? "Estate membership is optional." : "Keep operations and resident access separate."}</h2>
      <div>
        <p>{kind === "personal" ? "Personal safety tools are designed to work without an estate. The planned estate workflow would add restricted reports and eligible assistance after membership approval. A request cannot guarantee a response." : "The planned workflow would let approved estate members request eligible assistance through the personal app. Access to requests would be limited to authorized professionals, with private patrol records kept out of resident views."}</p>
        <TextLink href="/how-it-works">See the connected workflow</TextLink>
        <TextLink href={kind === "personal" ? "/professional-security" : "/platform#development-status"}>{kind === "personal" ? "Explore Black Carapace Pro" : "Review development status"}</TextLink>
      </div>
    </section>
    <Closing />
  </>;
}
