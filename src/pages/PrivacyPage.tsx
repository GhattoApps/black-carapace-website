import { Link } from "react-router-dom";
import { HeroBackdrop } from "@/components/HeroBackdrop";

export function PrivacyPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-[#09090B] text-[#F5F5EF] pt-28 pb-16 sm:pt-36 sm:pb-20 border-b border-white/[0.08]">
        <HeroBackdrop />
        <div className="relative z-10 bc-container max-w-4xl space-y-5">
          <h1 className="text-[2.1rem] sm:text-[3rem] font-semibold leading-[1.08] tracking-[-0.035em] text-[#F5F5EF]">
            Public website privacy notice
          </h1>
          <p className="max-w-[58ch] text-[1rem] sm:text-[1.0625rem] leading-relaxed text-[#B8BEB5] m-0">
            How this pre-release public website handles visitor information.
          </p>
        </div>
      </section>

      <section className="surface-light bg-[#FFFFFF] text-[#09090B] py-16 sm:py-22">
        <div className="bc-container max-w-3xl space-y-8 text-[1rem] leading-relaxed text-[#3D453D]">
          <div className="space-y-2.5">
            <h2 className="text-[1.25rem] font-semibold text-[#09090B]">
              Separate from operational systems
            </h2>
            <p className="m-0">
              This public website is completely separate from the Black Carapace operational apps.
              It does not set operational session cookies or access any estate, guard, or resident
              records.
            </p>
          </div>

          <div className="space-y-2.5">
            <h2 className="text-[1.25rem] font-semibold text-[#09090B]">No advertising trackers</h2>
            <p className="m-0">
              We do not use advertising pixels, cross-site tracking cookies, or third-party
              marketing analytics. All fonts and images are hosted directly with this site.
            </p>
          </div>

          <div className="space-y-2.5">
            <h2 className="text-[1.25rem] font-semibold text-[#09090B]">
              Early-access enquiry details
            </h2>
            <p className="m-0">
              When no enquiry delivery endpoint is configured (as on this pre-release preview), the{" "}
              <Link to="/contact" className="bc-link-quiet-light">
                contact form
              </Link>{" "}
              validates your input locally in your browser and generates a copyable summary without
              transmitting or storing any data. Once a verified enquiry endpoint is connected,
              submitted business contact details will be used solely to respond to early-access or
              partnership enquiries. Formal Terms of Service and operational Data Processing
              Agreements will be published ahead of commercial launch.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
