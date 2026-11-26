import { Shield } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";

export function ContactPage() {
  return (
    <>
      <section className="bg-[#101311] text-[#F5F5EF] py-18 md:py-26 border-b border-[rgba(245,245,239,0.12)]">
        <div className="bc-container max-w-4xl">
          <p className="bc-eyebrow text-[#B5CF84] m-0">GET IN TOUCH</p>
          <h1 className="mt-4 text-[2.2rem] sm:text-[3.1rem] font-semibold leading-[1.08] text-[#F5F5EF]">
            Start a conversation.
          </h1>
          <p className="mt-5 max-w-2xl text-[1.0625rem] leading-relaxed text-[#D9DDD4]">
            Managing a residential estate or private security company? Tell us about your
            operations and interest in early access.
          </p>
        </div>
      </section>

      <section className="surface-light bg-[#F5F5EF] text-[#101311] py-16 md:py-22">
        <div className="bc-container grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <h2 className="text-[1.5rem] font-semibold text-[#101311]">
                Early access &amp; partnerships
              </h2>
              <p className="text-[0.9375rem] leading-relaxed text-[#3D453D] m-0">
                We&apos;re in active development ahead of initial estate pilots. Your note helps us
                understand your sites and invite the right partners for early evaluation.
              </p>
            </div>

            <div className="border-t border-[#D9DDD4] pt-6 space-y-4">
              <h3 className="text-[0.875rem] font-semibold uppercase tracking-[0.08em] text-[#232923]">
                How conversations begin
              </h3>
              <ol className="space-y-3 text-[0.9375rem] text-[#3D453D] list-none p-0 m-0">
                <li className="flex items-baseline gap-3">
                  <span className="bc-tabular font-semibold text-[#101311]">01</span>
                  <span>Share your estate or security company overview.</span>
                </li>
                <li className="flex items-baseline gap-3">
                  <span className="bc-tabular font-semibold text-[#101311]">02</span>
                  <span>Align on shift, gatehouse and supervision workflows.</span>
                </li>
                <li className="flex items-baseline gap-3">
                  <span className="bc-tabular font-semibold text-[#101311]">03</span>
                  <span>Scope suitability for controlled pilot evaluation.</span>
                </li>
              </ol>
            </div>

            <div className="rounded-[6px] border border-[#D9DDD4] bg-[#FFFFFF] p-5 flex items-start gap-3">
              <Shield size={18} className="mt-0.5 shrink-0 text-[#232923]" aria-hidden="true" />
              <div className="space-y-1">
                <h3 className="text-[0.9375rem] font-semibold text-[#101311]">Before you write</h3>
                <p className="text-[0.875rem] leading-relaxed text-[#3D453D] m-0">
                  Please share general contact context only. Keep sensitive guard records, resident
                  identities and gatehouse procedures private for now.
                </p>
              </div>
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
