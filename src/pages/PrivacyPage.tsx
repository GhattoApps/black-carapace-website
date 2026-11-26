import { Link } from "react-router-dom";

export function PrivacyPage() {
  return (
    <>
      <section className="bg-[#101311] text-[#F5F5EF] py-16 md:py-20 border-b border-[rgba(245,245,239,0.12)]">
        <div className="bc-container max-w-4xl">
          <p className="bc-eyebrow text-[#B5CF84] m-0">PRIVACY INFORMATION</p>
          <h1 className="mt-4 text-[2.15rem] sm:text-[2.75rem] font-semibold leading-[1.12] text-[#F5F5EF]">
            Public website privacy notice
          </h1>
          <p className="mt-5 max-w-2xl text-[1rem] leading-relaxed text-[#D9DDD4]">
            How this pre-release public website handles visitor information.
          </p>
        </div>
      </section>

      <section className="surface-light bg-[#F5F5EF] text-[#101311] py-16 md:py-20">
        <div className="bc-container max-w-3xl space-y-8 text-[1rem] leading-relaxed text-[#232923]">
          <div className="space-y-3">
            <h2 className="text-[1.375rem] font-semibold text-[#101311]">
              Separate from operational systems
            </h2>
            <p className="m-0">
              This public website is completely separate from the Black Carapace operational apps.
              It does not set operational session cookies or access any estate, guard or resident
              records.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-[1.375rem] font-semibold text-[#101311]">
              No advertising trackers
            </h2>
            <p className="m-0">
              We do not use advertising pixels, cross-site tracking cookies or third-party
              marketing analytics. All fonts and images are hosted directly with this site.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-[1.375rem] font-semibold text-[#101311]">
              Early-access enquiry details
            </h2>
            <p className="m-0">
              When a verified enquiry endpoint is configured, information submitted through the{" "}
              <Link to="/contact" className="underline text-[#101311]">
                contact form
              </Link>{" "}
              is limited to business contact context (name, work email, organization, role type and
              general message) strictly to respond to early-access or partnership enquiries. Formal
              Terms of Service and operational Data Processing Agreements will be published ahead
              of commercial launch.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
