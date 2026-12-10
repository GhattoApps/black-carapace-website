import { siteConfig } from "@/lib/config";
import { BrandMark } from "./BrandMark";

const groups = [
  { title: "Products", links: [["/personal-safety", "Personal Safety"], ["/professional-security", "Professional Security"], ["/platform", "Platform overview"], ["/pricing", "Pricing"]] },
  { title: "Resources", links: [["/how-it-works", "How it works"], ["/solutions", "Solutions"], ["/blog", "Blog"], ["/about", "About"]] },
  { title: "Company", links: [["/contact", "Contact"], ["/privacy", "Privacy Policy"], ["/terms", "Terms of Service"]] },
] as const;

export function Footer() {
  return <footer className="site-footer">
    <div className="site-wrap">
      <div className="site-footer-grid">
        <div><a href="/" aria-label="Black Carapace home"><BrandMark /></a><p>Personal safety. Professional security.<br />One connected platform.</p></div>
        {groups.map(({ title, links }) => <nav aria-label={title} key={title}><h2>{title}</h2>
          <ul>{links.map(([path, label]) => <li key={path}><a href={path}>{label}</a></li>)}
          {title === "Company" && siteConfig.socialLinks.map(({ href, label }) => <li key={href}><a href={href}>{label}</a></li>)}
          {title === "Products" && siteConfig.appSignInUrl && <li><a href={siteConfig.appSignInUrl}>Web Command sign-in</a></li>}</ul>
        </nav>)}
      </div>
      <p className="site-footer-note">© Black Carapace · Both mobile applications are in development.</p>
    </div>
  </footer>;
}
