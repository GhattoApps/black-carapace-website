import { ContactForm } from "@/components/ContactForm";

export function ContactPage() {
  return (
    <>
      <section className="bg-[#101311] text-[#F5F5EF] py-16 md:py-24 border-b border-[rgba(245,245,239,0.12)]">
        <div className="bc-container max-w-4xl">
          <p className="bc-eyebrow text-[#B5CF84] m-0">GET IN TOUCH</p>
          <h1 className="mt-4 text-[2.25rem] sm:text-[3.1rem] font-semibold leading-[1.1] text-[#F5F5EF]">
            Let&apos;s build a better standard of security.
          </h1>
          <p className="mt-6 max-w-2xl text-[1.0625rem] leading-relaxed text-[#D9DDD4]">
            Whether you manage a residential estate, operate a private security company or are
            interested in partnering with Black Carapace, we would like to hear from you.
          </p>
        </div>
      </section>

      <section className="surface-light bg-[#F5F5EF] text-[#101311] py-16 md:py-24">
        <div className="bc-container grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <h2 className="text-[1.5rem] font-semibold text-[#101311]">
                Early-access &amp; partnership enquiries
              </h2>
              <p className="text-[0.9375rem] leading-relaxed text-[#3D453D] m-0">
                Black Carapace is currently in active development. Enquiries help shape controlled
                field evaluations with residential estates, security providers and property
                management teams.
              </p>
            </div>

            <div className="border-t border-[#D9DDD4] pt-6 space-y-3 text-[0.875rem] text-[#3D453D]">
              <h3 className="text-[0.9375rem] font-semibold text-[#101311]">
                What we ask — and what we never ask here
              </h3>
              <p className="m-0">
                Please share only general organizational contact details. Do not submit Guard
                personnel records, resident identities, biometric photos or estate gatehouse
                procedures through a public enquiry form.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-[8px] border border-[#D9DDD4] bg-[#FFFFFF] p-6 sm:p-8">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
