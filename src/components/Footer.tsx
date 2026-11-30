import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/lib/config";
import { BrandMark } from "./BrandMark";
import { Reveal } from "./Reveal";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[#070808] text-[#F5F5EF] border-t border-white/[0.08] overflow-hidden">
      {/* Subtle architectural top hairline highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-px w-2/3 max-w-2xl bg-[linear-gradient(90deg,transparent,rgba(181,207,132,0.35),transparent)]"
      />

      <div className="bc-container pt-16 md:pt-20 pb-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-5 space-y-5">
            <Link
              to="/"
              className="inline-flex min-h-[44px] items-center rounded-full pr-2"
              aria-label="Black Carapace homepage"
            >
              <BrandMark tone="dark" />
            </Link>
            <p className="max-w-sm text-[0.9375rem] leading-relaxed text-[#B8BEB5] m-0">
              A clear record of every security shift — built for field guards, supervisors, and
              estate committees.
            </p>
            <p className="text-[0.8125rem] text-[#8D948B] m-0">
              Pre-release active development · Early-access enquiries open.
            </p>
            <div className="pt-1">
              <Link
                to="/contact"
                className="group bc-btn bc-btn-secondary bc-btn-sm inline-flex items-center gap-2"
              >
                <span>Request early access</span>
                <ArrowUpRight
                  size={14}
                  className="text-[#B5CF84] transition-transform duration-200 group-hover:translate-x-[1px] group-hover:-translate-y-[1px]"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div>
              <h2 className="text-[0.8125rem] font-medium text-[#8D948B] mb-3">Platform</h2>
              <ul className="space-y-0.5 text-[0.9375rem] list-none p-0 m-0">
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
                    Build status
                  </Link>
                </li>
                <li>
                  <Link
                    to="/#pricing"
                    className="inline-flex min-h-[44px] items-center text-[#F5F5EF] hover:text-[#B5CF84] transition-colors duration-150"
                  >
                    Pricing
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-[0.8125rem] font-medium text-[#8D948B] mb-3">Solutions</h2>
              <ul className="space-y-0.5 text-[0.9375rem] list-none p-0 m-0">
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
                    Private security companies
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
              <h2 className="text-[0.8125rem] font-medium text-[#8D948B] mb-3">Company</h2>
              <ul className="space-y-0.5 text-[0.9375rem] list-none p-0 m-0">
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
                    Request early access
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

        <div className="mt-14 pt-7 border-t border-white/[0.07] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-[0.8125rem] text-[#8D948B]">
          <p className="m-0">&copy; {currentYear} Black Carapace. All rights reserved.</p>
          <p className="m-0">
            Public marketing site — isolated from the authenticated operational application.
          </p>
        </div>
      </div>

      {/* Oversized Architectural Bottom-Faded Wordmark */}
      <Reveal delay={0.08}>
        <div
          aria-hidden="true"
          className="pointer-events-none select-none overflow-hidden px-3 pt-4 pb-1 sm:pt-8"
        >
          <div
            translate="no"
            style={{
              fontFamily: "var(--font-display)",
              maskImage:
                "linear-gradient(180deg, rgba(0, 0, 0, 0.95) 0%, rgba(0, 0, 0, 0.45) 52%, rgba(0, 0, 0, 0) 96%)",
              WebkitMaskImage:
                "linear-gradient(180deg, rgba(0, 0, 0, 0.95) 0%, rgba(0, 0, 0, 0.45) 52%, rgba(0, 0, 0, 0) 96%)",
            }}
            className="text-center font-semibold uppercase tracking-[-0.045em] leading-[0.88] whitespace-nowrap text-[#F5F5EF]/[0.18] text-[clamp(1.95rem,10.1vw,9.25rem)]"
          >
            Black Carapace
          </div>
        </div>
      </Reveal>
    </footer>
  );
}
