import { Link } from "react-router-dom";
import { siteConfig } from "@/lib/config";
import { BrandMark } from "./BrandMark";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="border-t"
      style={{
        backgroundColor: "var(--bc-black)",
        borderColor: "var(--bc-border-dark)",
        color: "var(--bc-ink-light)",
      }}
    >
      <div className="bc-container py-16 md:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-5 space-y-5">
            <Link to="/" className="inline-flex items-center" aria-label="Black Carapace homepage">
              <BrandMark tone="dark" />
            </Link>
            <p className="max-w-sm text-[0.9375rem] leading-relaxed text-[#C2C8BC]">
              Black Carapace — Technology for more accountable security operations.
            </p>
            <p className="max-w-sm text-[0.8125rem] leading-relaxed text-[#9DA699]">
              Currently under active engineering development. Early-access enquiries are open for
              prospective estate and security partners.
            </p>
          </div>

          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div>
              <h2 className="bc-eyebrow text-[#9DA699] mb-4">Platform</h2>
              <ul className="space-y-1 text-[0.9375rem]">
                <li>
                  <Link
                    to="/platform"
                    className="inline-flex min-h-[44px] items-center text-[#F5F5EF] hover:text-[#B5CF84] transition-colors duration-150"
                  >
                    Platform overview
                  </Link>
                </li>
                <li>
                  <Link
                    to="/how-it-works"
                    className="inline-flex min-h-[44px] items-center text-[#F5F5EF] hover:text-[#B5CF84] transition-colors duration-150"
                  >
                    How it works
                  </Link>
                </li>
                <li>
                  <Link
                    to="/platform#development-status"
                    className="inline-flex min-h-[44px] items-center text-[#F5F5EF] hover:text-[#B5CF84] transition-colors duration-150"
                  >
                    Development status
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="bc-eyebrow text-[#9DA699] mb-4">Solutions</h2>
              <ul className="space-y-1 text-[0.9375rem]">
                <li>
                  <Link
                    to="/solutions#residential-estates"
                    className="inline-flex min-h-[44px] items-center text-[#F5F5EF] hover:text-[#B5CF84] transition-colors duration-150"
                  >
                    Residential estates
                  </Link>
                </li>
                <li>
                  <Link
                    to="/solutions#security-companies"
                    className="inline-flex min-h-[44px] items-center text-[#F5F5EF] hover:text-[#B5CF84] transition-colors duration-150"
                  >
                    Private security firms
                  </Link>
                </li>
                <li>
                  <Link
                    to="/solutions#property-managers"
                    className="inline-flex min-h-[44px] items-center text-[#F5F5EF] hover:text-[#B5CF84] transition-colors duration-150"
                  >
                    Property managers
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="bc-eyebrow text-[#9DA699] mb-4">Company</h2>
              <ul className="space-y-1 text-[0.9375rem]">
                <li>
                  <Link
                    to="/about"
                    className="inline-flex min-h-[44px] items-center text-[#F5F5EF] hover:text-[#B5CF84] transition-colors duration-150"
                  >
                    About
                  </Link>
                </li>
                <li>
                  <Link
                    to="/contact"
                    className="inline-flex min-h-[44px] items-center text-[#F5F5EF] hover:text-[#B5CF84] transition-colors duration-150"
                  >
                    Contact &amp; early access
                  </Link>
                </li>
                <li>
                  <Link
                    to="/privacy"
                    className="inline-flex min-h-[44px] items-center text-[#F5F5EF] hover:text-[#B5CF84] transition-colors duration-150"
                  >
                    Privacy information
                  </Link>
                </li>
                {siteConfig.socialLinks.map((social) => (
                  <li key={social.href}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center text-[#F5F5EF] hover:text-[#B5CF84] transition-colors duration-150"
                    >
                      {social.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div
          className="mt-14 pt-8 border-t flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-[0.8125rem] text-[#9DA699]"
          style={{ borderColor: "var(--bc-border-dark)" }}
        >
          <p className="m-0">
            &copy; {currentYear} Black Carapace. All rights reserved.
          </p>
          <p className="m-0">
            Public marketing preview — separate from the authenticated Web Command environment.
          </p>
        </div>
      </div>
    </footer>
  );
}
