import { siteConfig } from "@/lib/config";
import { Action } from "./Marketing";
import { BrandMark } from "./BrandMark";

const groups = [
  { title: "Products", links: [["/personal-safety", "Personal Safety"], ["/professional-security", "Professional Security"], ["/platform", "Platform overview"], ["/pricing", "Professional pricing"]] },
  { title: "Explore", links: [["/how-it-works", "How it works"], ["/solutions", "Solutions"], ["/blog", "Blog"], ["/about", "About Us"]] },
  { title: "Company", links: [["/contact", "Contact"], ["/privacy", "Privacy Policy"], ["/terms", "Terms of Service"]] },
] as const;

export function Footer() {
  return <footer className="site-footer">
    <div className="site-wrap">
      <div className="site-footer-grid">
        <div className="footer-intro">
          <a className="footer-brand" href="/" aria-label="Black Carapace home"><BrandMark size={38} /></a>
          <p>Personal safety. Professional security.<br />One connected platform.</p>
          <Action href="/contact" secondary>Request early access</Action>
        </div>
        {groups.map(({ title, links }) => <nav aria-label={title} key={title}><h2>{title}</h2>
          <ul>{links.map(([path, label]) => <li key={path}><a href={path}>{label}</a></li>)}
          {title === "Company" && siteConfig.socialLinks.map(({ href, label }) => <li key={href}><a href={href} rel="noopener noreferrer">{label}</a></li>)}
          {title === "Products" && siteConfig.appSignInUrl && <li><a href={siteConfig.appSignInUrl} rel="noopener noreferrer">Web Command sign-in</a></li>}</ul>
        </nav>)}
      </div>
      <div className="site-footer-note"><span>© Black Carapace</span><span>Both mobile apps are in development.</span></div>
    </div>
    <div className="footer-wordmark" aria-hidden="true">BLACK CARAPACE</div>
  </footer>;
}
