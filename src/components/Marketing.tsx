import type { ReactNode } from "react";
import { ArrowDownRight, ArrowRight, ArrowUpRight, ChevronRight } from "lucide-react";
import { products } from "@/content/products";
import { BrandMark } from "./BrandMark";
import { PageHero } from "./HeroBackdrop";

export function Action({ href, children, secondary = false }: { href: string; children: ReactNode; secondary?: boolean }) {
  return <a href={href} className={secondary ? "site-action secondary" : "site-action"}>{children}<span className="action-icon"><ArrowUpRight size={15} aria-hidden="true" /></span></a>;
}

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return <a className="site-link" href={href}>{children}<ArrowRight size={17} aria-hidden="true" /></a>;
}

export function Intro({ title, summary, label }: { title: string; summary?: string; label?: string }) {
  return <PageHero><div className="site-wrap site-intro">
    {label && <p className="site-label">{label}</p>}
    <h1>{title}</h1>
    {summary && <p className="site-lead">{summary}</p>}
  </div></PageHero>;
}

export function EstateMap({ route = false }: { route?: boolean }) {
  return <svg viewBox="0 0 320 192" className="estate-map" aria-hidden="true">
    <rect width="320" height="192" rx="8" fill="#222b22" />
    <path d="M0 52H84L127 97H213L262 56H320M0 154H99L127 125H214L249 156H320M73 0V42L162 133V192M242 0V46L207 75V192M0 92H66L121 148H172L218 192" fill="none" stroke="#455447" strokeWidth="5" />
    <path d="M0 52H84L127 97H213L262 56H320M0 154H99L127 125H214L249 156H320M73 0V42L162 133V192M242 0V46L207 75V192" fill="none" stroke="#61715f" strokeWidth="1" />
    <path d="M17 17H54V37H17zM96 17H123V48H96zM147 23H199V45H147zM267 20H306V41H267zM271 74H304V99H271zM240 117H296V134H240zM236 167H291V183H236zM12 113H51V135H12zM22 166H63V186H22zM102 163H143V183H102z" fill="#354237" />
    {route ? <>
      <path className="patrol-line" d="M37 154H99L127 125H207V97L262 56H284" fill="none" stroke="#b5cf84" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <g fill="#d8ecaa" stroke="#303d2c" strokeWidth="2"><circle cx="37" cy="154" r="6" /><circle cx="127" cy="125" r="6" /><circle cx="207" cy="97" r="6" /><circle cx="284" cy="56" r="6" /></g>
    </> : <>
      <circle cx="161" cy="112" r="29" fill="#b5cf84" opacity=".18" />
      <circle cx="161" cy="112" r="13" fill="#b5cf84" opacity=".37" />
      <circle cx="161" cy="112" r="6" fill="#d8ecaa" />
    </>}
  </svg>;
}

export function Handset({ kind, mode, eager = false, priority = false, sizes = "(max-width: 600px) 37vw, (max-width: 820px) 26vw, 215px" }: { kind: keyof typeof products; mode: "light" | "dark"; eager?: boolean; priority?: boolean; sizes?: string }) {
  const name = `${kind}-${mode}`;
  const height = { "personal-light": 863, "personal-dark": 865, "pro-light": 853, "pro-dark": 850 }[name];
  const detail = kind === "personal" ? "map, SOS and emergency contacts" : "operations map and incident coordination";
  return <img className="handset" src={`/brand/${name}-420.webp`}
    srcSet={[240, 420, 640].map((width) => `/brand/${name}-${width}.webp ${width}w`).join(", ")}
    sizes={sizes}
    width="420" height={height} loading={eager || priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : undefined} decoding="async"
    alt={`${products[kind].name} ${mode}-theme concept showing ${detail} with sample data`} />;
}

export function DevicePair() {
  return <figure className="device-pair">
    <img className="device-terrain" src="/images/command-patrol-map.webp"
      srcSet="/images/command-patrol-map-800.webp 800w, /images/command-patrol-map.webp 1024w"
      sizes="(max-width: 820px) 90vw, 550px" width="1024" height="580" alt="" aria-hidden="true" loading="lazy" decoding="async" />
    <div className="device-pair-phones">
      <Handset kind="personal" mode="dark" sizes="(max-width: 600px) 36vw, 202px" />
      <Handset kind="pro" mode="light" sizes="(max-width: 600px) 36vw, 202px" />
    </div>
    <figcaption>Illustrative app previews · Sample data</figcaption>
  </figure>;
}

export function ProductSwitch() {
  return <section className="site-light surface-light">
    <div className="site-wrap site-products site-section">
      <h2>Find your app</h2>
      <div className="site-product-grid">
        {(["personal", "pro"] as const).map((kind) => {
          const product = products[kind];
          return <article key={kind} className="site-product-blurb">
            <span className={kind === "pro" ? "product-emblem pro" : "product-emblem"}><BrandMark showWordmark={false} size={58} product={kind} /></span>
            <p className="site-label">{product.label}</p>
            <h3>{product.name}</h3>
            <p>{kind === "personal" ? "A free app in development for families and individuals to plan check-ins and reach trusted contacts. Estate membership is optional." : "In development for guards, supervisors and estate teams coordinating shifts, patrol records and incidents."}</p>
            <TextLink href={product.path}>{kind === "personal" ? "Explore Personal Safety" : "Explore Professional Security"}</TextLink>
          </article>;
        })}
      </div>
    </div>
  </section>;
}

export function Closing() {
  return <section className="site-closing surface-light">
    <div className="site-wrap site-split site-section">
      <div><h2>Take part in early access.</h2><p>Both mobile apps are in development. If you’re interested in personal safety or an estate pilot, tell us how you’d use Black Carapace.</p></div>
      <div className="site-actions"><Action href="/contact?interest=personal">Request early access</Action><Action href="/contact?interest=business" secondary>Business enquiry</Action></div>
    </div>
  </section>;
}

export function Trail({ parent, current }: { parent: { label: string; path: string }; current: string }) {
  return <nav aria-label="Breadcrumb" className="site-trail">
    <a href="/">Home</a><ChevronRight size={14} aria-hidden="true" /><a href={parent.path}>{parent.label}</a><ChevronRight size={14} aria-hidden="true" /><span aria-current="page">{current}</span>
  </nav>;
}

export function DownLink({ href, children }: { href: string; children: ReactNode }) {
  return <a className="site-link" href={href}>{children}<ArrowDownRight size={18} aria-hidden="true" /></a>;
}
