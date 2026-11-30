import { ContactForm } from "@/components/ContactForm";
import { HeroBackdrop } from "@/components/HeroBackdrop";

export function ContactPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-[#09090B] text-[#F5F5EF] pt-28 pb-16 sm:pt-36 sm:pb-20 border-b border-white/[0.08]">
        <HeroBackdrop />
        <div className="relative z-10 bc-container max-w-4xl space-y-5">
          <h1 className="text-[2.1rem] sm:text-[3.25rem] font-semibold leading-[1.06] tracking-[-0.035em] text-[#F5F5EF]">
            Request early access.
          </h1>
          <p className="max-w-[58ch] text-[1rem] sm:text-[1.125rem] leading-relaxed text-[#B8BEB5] m-0">
            Managing a residential estate or private security company? Prepare your site overview
            for early-access pilot discussions.
          </p>
        </div>
      </section>

      <section className="surface-light bg-[#F7F8F5] text-[#09090B] py-16 sm:py-22">
        <div className="bc-container grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <h2 className="text-[1.45rem] font-semibold text-[#09090B]">
                Early access &amp; pilot discussions
              </h2>
              <p className="text-[0.9375rem] leading-relaxed text-[#3D453D] m-0">
                Black Carapace is in active development ahead of initial estate pilots. Summarizing
                your site setup helps align on shift, gatehouse, and supervision workflows.
              </p>
            </div>

            <div className="border-t border-[#E4E7E2] pt-6 space-y-4">
              <h3 className="text-[0.9375rem] font-semibold text-[#09090B]">
                How conversations begin
              </h3>
              <ol className="space-y-3 text-[0.9375rem] text-[#3D453D] list-none p-0 m-0">
                <li className="flex items-baseline gap-3">
                  <span className="bc-tabular font-semibold text-[#2C4020]">01</span>
                  <span>Outline your estate or security company overview.</span>
                </li>
                <li className="flex items-baseline gap-3">
                  <span className="bc-tabular font-semibold text-[#2C4020]">02</span>
                  <span>Align on shift, gatehouse, and supervisor review workflows.</span>
                </li>
                <li className="flex items-baseline gap-3">
                  <span className="bc-tabular font-semibold text-[#2C4020]">03</span>
                  <span>Scope suitability for controlled pilot evaluation.</span>
                </li>
              </ol>
            </div>

            <div className="border-t border-[#E4E7E2] pt-6 space-y-1.5">
              <h3 className="text-[0.9375rem] font-semibold text-[#09090B]">Before you write</h3>
              <p className="text-[0.875rem] leading-relaxed text-[#565F56] m-0">
                Keep sensitive guard records, resident identities, and gatehouse procedures private.
                General operational context only.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bc-bezel-outer-light">
              <div className="bc-bezel-inner-light p-6 sm:p-8">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
