import { type FormEvent, useEffect, useRef, useState } from "react";
import { Check, ChevronDown, Copy, LoaderCircle } from "lucide-react";
import { siteConfig } from "@/lib/config";
import type { ProPlan } from "@/content/products";

interface FormValues {
  fullName: string;
  workEmail: string;
  organization: string;
  roleType: string;
  enquiryType: string;
  message: string;
  companyWebsite: string; // honeypot
}

const INITIAL_VALUES: FormValues = {
  fullName: "",
  workEmail: "",
  organization: "",
  roleType: "",
  enquiryType: "",
  message: "",
  companyWebsite: "",
};

const ROLE_OPTIONS = [
  "Individual or family",
  "Residential estate",
  "Private security company",
  "Property management",
  "Operations partner",
  "Other",
];

const ENQUIRY_OPTIONS = [
  "Early access",
  "Business enquiry",
  "Site pilot discussion",
  "Security provider partnership",
  "General question",
];

export function ContactForm({ interest, plan }: { interest?: "personal" | "business"; plan?: ProPlan }) {
  const planLabel = plan ? `Black Carapace Pro — ${plan.name}` : null;

  const [values, setValues] = useState<FormValues>(() => {
    if (interest === "personal") {
      return { ...INITIAL_VALUES, roleType: "Individual or family", enquiryType: "Early access" };
    }
    if (interest === "business") return { ...INITIAL_VALUES, enquiryType: "Business enquiry" };
    return INITIAL_VALUES;
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormValues, string>>>({});
  const [status, setStatus] = useState<
    | { kind: "idle" }
    | { kind: "submitting" }
    | { kind: "submitted" }
    | { kind: "unconfigured"; summary: string }
    | { kind: "error"; message: string }
  >({ kind: "idle" });
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState("");
  const [liveNotice, setLiveNotice] = useState("");

  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);

  const formRef = useRef<HTMLFormElement>(null);
  const hasEndpoint = Boolean(siteConfig.contactEndpoint);

  function validate(data: FormValues): Partial<Record<keyof FormValues, string>> {
    const next: Partial<Record<keyof FormValues, string>> = {};
    if (!data.fullName.trim() || data.fullName.trim().length < 2) {
      next.fullName = "Please enter your name.";
    }
    const email = data.workEmail.trim();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      next.workEmail = "Please enter a valid email address.";
    }
    if (data.roleType !== "Individual or family" && data.organization.trim().length < 2) {
      next.organization = "Please enter an estate or organization, or choose Individual or family.";
    }
    if (!data.roleType) {
      next.roleType = "Please choose an organization type.";
    }
    if (!data.enquiryType) {
      next.enquiryType = "Please choose an enquiry topic.";
    }
    return next;
  }

  function focusFirstError(errMap: Partial<Record<keyof FormValues, string>>) {
    const firstKey = Object.keys(errMap)[0];
    if (!firstKey || !formRef.current) return;
    const el = formRef.current.querySelector<HTMLElement>(`[name="${firstKey}"]`);
    el?.focus();
  }

  function formatSummary(data: FormValues): string {
    return [
      "Black Carapace Enquiry Summary",
      `Full name: ${data.fullName.trim()}`,
      `Email: ${data.workEmail.trim()}`,
      data.organization.trim() ? `Estate or organization: ${data.organization.trim()}` : null,
      `Organization type: ${data.roleType}`,
      `Topic: ${data.enquiryType}`,
      planLabel ? `Selected plan: ${planLabel}` : null,
      data.message.trim() ? `Message: ${data.message.trim()}` : null,
    ]
      .filter(Boolean)
      .join("\n");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setCopied(false);
    setCopyError("");

    const nextErrors = validate(values);
    setErrors(nextErrors);
    const errorCount = Object.keys(nextErrors).length;
    if (errorCount > 0) {
      setLiveNotice(
        `Please fix ${errorCount} ${errorCount === 1 ? "field" : "fields"} before continuing.`,
      );
      focusFirstError(nextErrors);
      return;
    }

    setLiveNotice("");

    if (!hasEndpoint) {
      setStatus({ kind: "unconfigured", summary: formatSummary(values) });
      setLiveNotice("Summary ready. No request was sent.");
      return;
    }

    setStatus({ kind: "submitting" });
    try {
      const response = await fetch(siteConfig.contactEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: values.fullName.trim(),
          workEmail: values.workEmail.trim(),
          organization: values.organization.trim() || "Individual or family",
          roleType: values.roleType,
          enquiryType: values.enquiryType,
          message: [planLabel && `Selected plan: ${planLabel}`, values.message.trim()].filter(Boolean).join("\n\n"),
          website: values.companyWebsite,
        }),
      });

      if (!response.ok) {
        let serverMsg = "Submission could not be completed. Please try again later.";
        try {
          const payload = (await response.json()) as { error?: string };
          if (payload?.error) serverMsg = payload.error;
        } catch {
          // ignore JSON parse failure
        }
        setStatus({ kind: "error", message: serverMsg });
        return;
      }

      setValues(INITIAL_VALUES);
      setStatus({ kind: "submitted" });
    } catch {
      setStatus({
        kind: "error",
        message:
          "Unable to reach the enquiry service right now. Please check your connection and try again.",
      });
    }
  }

  async function handleCopySummary() {
    if (status.kind !== "unconfigured") return;
    setCopyError("");
    try {
      await navigator.clipboard.writeText(status.summary);
      setCopied(true);
      setLiveNotice("Enquiry summary copied to clipboard.");
    } catch {
      setCopied(false);
      setCopyError("Clipboard access was blocked. Select and copy the summary text above manually.");
      setLiveNotice("Could not access clipboard.");
    }
  }

  const inputBase =
    "w-full min-h-[48px] rounded-[10px] border bg-[#FFFFFF] px-3.5 py-2.5 text-[0.9375rem] text-[#09090B] placeholder:text-[#666F66] transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#09090B] focus-visible:outline-offset-2";

  return (
    <div className="space-y-5">
      <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {liveNotice}
      </div>

      {planLabel && <div className="selected-plan">
        <p>Selected plan</p><strong>{planLabel}</strong>
      </div>}

      {!hasEndpoint && (
        <div className="rounded-[10px] border border-[#D8DDD5] bg-[#F7F8F5] p-4 space-y-1">
          <p className="text-[0.875rem] font-semibold text-[#09090B] m-0">
            Online delivery is currently unavailable.
          </p>
          <p className="text-[0.8125rem] leading-relaxed text-[#3D453D] m-0">
            Submitting this form validates your details locally and generates a copyable summary
            in your browser. Nothing is sent or stored.
          </p>
        </div>
      )}

      <p className="text-[0.8125rem] text-[#565F56] m-0">
        All fields are required unless marked optional.
      </p>

      <noscript><p>Enable JavaScript to prepare or send your enquiry.</p></noscript>
      <form ref={formRef} method="post" onSubmit={handleSubmit} noValidate className="space-y-5">
        {/* Honeypot anti-spam field */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="companyWebsite">Company website</label>
          <input
            id="companyWebsite"
            name="companyWebsite"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={values.companyWebsite}
            onChange={(e) => setValues((v) => ({ ...v, companyWebsite: e.target.value }))}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="fullName" className="block text-[0.875rem] font-medium text-[#09090B] mb-1.5">
              Full name
            </label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              autoComplete="name"
              aria-required="true"
              placeholder="Adaeze Okafor"
              value={values.fullName}
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? "fullName-error" : undefined}
              onChange={(e) => {
                setValues((v) => ({ ...v, fullName: e.target.value }));
                if (errors.fullName) setErrors((err) => ({ ...err, fullName: undefined }));
              }}
              className={`${inputBase} ${
                errors.fullName ? "border-[#B91C1C]" : "border-[#737C72] hover:border-[#09090B]"
              }`}
            />
            {errors.fullName && (
              <p id="fullName-error" className="mt-1.5 text-[0.8125rem] font-medium text-[#991B1B] m-0">
                {errors.fullName}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="workEmail" className="block text-[0.875rem] font-medium text-[#09090B] mb-1.5">
              Email address
            </label>
            <input
              id="workEmail"
              name="workEmail"
              type="email"
              inputMode="email"
              autoComplete="email"
              aria-required="true"
              spellCheck={false}
              placeholder="name@example.com"
              value={values.workEmail}
              aria-invalid={Boolean(errors.workEmail)}
              aria-describedby={errors.workEmail ? "workEmail-error" : undefined}
              onChange={(e) => {
                setValues((v) => ({ ...v, workEmail: e.target.value }));
                if (errors.workEmail) setErrors((err) => ({ ...err, workEmail: undefined }));
              }}
              className={`${inputBase} ${
                errors.workEmail ? "border-[#B91C1C]" : "border-[#737C72] hover:border-[#09090B]"
              }`}
            />
            {errors.workEmail && (
              <p id="workEmail-error" className="mt-1.5 text-[0.8125rem] font-medium text-[#991B1B] m-0">
                {errors.workEmail}
              </p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="organization" className="block text-[0.875rem] font-medium text-[#09090B] mb-1.5">
            Estate or organization (optional for individuals)
          </label>
          <input
            id="organization"
            name="organization"
            type="text"
            autoComplete="organization"
            aria-required={values.roleType !== "Individual or family"}
            placeholder="e.g. Oakridge Estate or Sentinel Security"
            value={values.organization}
            aria-invalid={Boolean(errors.organization)}
            aria-describedby={errors.organization ? "organization-error" : undefined}
            onChange={(e) => {
              setValues((v) => ({ ...v, organization: e.target.value }));
              if (errors.organization) setErrors((err) => ({ ...err, organization: undefined }));
            }}
            className={`${inputBase} ${
              errors.organization ? "border-[#B91C1C]" : "border-[#737C72] hover:border-[#09090B]"
            }`}
          />
          {errors.organization && (
            <p id="organization-error" className="mt-1.5 text-[0.8125rem] font-medium text-[#991B1B] m-0">
              {errors.organization}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="roleType" className="block text-[0.875rem] font-medium text-[#09090B] mb-1.5">
              Organization type
            </label>
            <div className="relative">
              <select
                id="roleType"
                name="roleType"
                autoComplete="off"
                aria-required="true"
                value={values.roleType}
                aria-invalid={Boolean(errors.roleType)}
                aria-describedby={errors.roleType ? "roleType-error" : undefined}
                onChange={(e) => {
                  setValues((v) => ({ ...v, roleType: e.target.value }));
                  if (errors.roleType) setErrors((err) => ({ ...err, roleType: undefined }));
                }}
                className={`${inputBase} appearance-none pr-10 [color-scheme:light] ${
                  values.roleType ? "text-[#09090B]" : "text-[#565F56]"
                } ${errors.roleType ? "border-[#B91C1C]" : "border-[#737C72] hover:border-[#09090B]"}`}
              >
                <option value="" className="bg-[#FFFFFF] text-[#565F56]">
                  Choose one…
                </option>
                {ROLE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt} className="bg-[#FFFFFF] text-[#09090B]">
                    {opt}
                  </option>
                ))}
              </select>
              <ChevronDown
                size={16}
                aria-hidden="true"
                className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[#3D453D]"
              />
            </div>
            {errors.roleType && (
              <p id="roleType-error" className="mt-1.5 text-[0.8125rem] font-medium text-[#991B1B] m-0">
                {errors.roleType}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="enquiryType" className="block text-[0.875rem] font-medium text-[#09090B] mb-1.5">
              How can we help?
            </label>
            <div className="relative">
              <select
                id="enquiryType"
                name="enquiryType"
                autoComplete="off"
                aria-required="true"
                value={values.enquiryType}
                aria-invalid={Boolean(errors.enquiryType)}
                aria-describedby={errors.enquiryType ? "enquiryType-error" : undefined}
                onChange={(e) => {
                  setValues((v) => ({ ...v, enquiryType: e.target.value }));
                  if (errors.enquiryType) setErrors((err) => ({ ...err, enquiryType: undefined }));
                }}
                className={`${inputBase} appearance-none pr-10 [color-scheme:light] ${
                  values.enquiryType ? "text-[#09090B]" : "text-[#565F56]"
                } ${errors.enquiryType ? "border-[#B91C1C]" : "border-[#737C72] hover:border-[#09090B]"}`}
              >
                <option value="" className="bg-[#FFFFFF] text-[#565F56]">
                  Choose a topic…
                </option>
                {ENQUIRY_OPTIONS.map((opt) => (
                  <option key={opt} value={opt} className="bg-[#FFFFFF] text-[#09090B]">
                    {opt}
                  </option>
                ))}
              </select>
              <ChevronDown
                size={16}
                aria-hidden="true"
                className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[#3D453D]"
              />
            </div>
            {errors.enquiryType && (
              <p id="enquiryType-error" className="mt-1.5 text-[0.8125rem] font-medium text-[#991B1B] m-0">
                {errors.enquiryType}
              </p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="message" className="block text-[0.875rem] font-medium text-[#09090B] mb-1.5">
            Message <span className="font-normal text-[#565F56]">(optional)</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            autoComplete="off"
            placeholder="Tell us about your estate, number of sites, or what you would like to improve…"
            value={values.message}
            onChange={(e) => setValues((v) => ({ ...v, message: e.target.value }))}
            className={`${inputBase} min-h-[120px] border-[#737C72] hover:border-[#09090B] resize-y`}
          />
        </div>

        <div className="pt-1">
          <button
            type="submit"
            disabled={!ready || status.kind === "submitting"}
            aria-busy={status.kind === "submitting"}
            className="bc-btn bc-btn-dark w-full sm:w-auto disabled:opacity-65"
          >
            {status.kind === "submitting" && (
              <LoaderCircle size={16} className="motion-safe:animate-spin" aria-hidden="true" />
            )}
            <span>
              {status.kind === "submitting"
                ? "Sending…"
                : hasEndpoint
                  ? "Send enquiry"
                  : "Generate copyable summary"}
            </span>
          </button>
        </div>

        {status.kind === "submitted" && (
          <div
            role="status"
            aria-live="polite"
            className="flex items-start gap-3 rounded-[10px] border border-[#2C4020] bg-[#EEF4E1] p-4 text-[0.9375rem] text-[#09090B]"
          >
            <Check size={18} className="mt-0.5 shrink-0 text-[#2C4020]" aria-hidden="true" />
            <div>
              <p className="font-semibold m-0">Enquiry received.</p>
              <p className="mt-1 text-[0.875rem] text-[#2C4020] m-0">
                Thank you for contacting Black Carapace. Your enquiry has been recorded by the
                configured service.
              </p>
            </div>
          </div>
        )}

        {status.kind === "unconfigured" && (
          <div
            role="status"
            aria-live="polite"
            className="rounded-[10px] border border-[#09090B] bg-[#F7F8F5] p-5 space-y-3.5"
          >
            <div className="space-y-1">
              <p className="text-[0.9375rem] font-semibold text-[#09090B] m-0">
                Summary ready — not sent
              </p>
              <p className="text-[0.875rem] text-[#3D453D] m-0">
                No request was sent. Online enquiry delivery is not configured yet, so copy the
                summary below to keep or share once contact channels open.
              </p>
            </div>
            <pre className="whitespace-pre-wrap rounded-[8px] border border-[#E4E7E2] bg-[#FFFFFF] p-3.5 text-[0.8125rem] font-sans text-[#09090B] m-0">
              {status.summary}
            </pre>
            <div className="space-y-2">
              <button
                type="button"
                onClick={handleCopySummary}
                className="bc-btn bc-btn-secondary-light bc-btn-sm"
              >
                <Copy size={15} aria-hidden="true" />
                <span>{copied ? "Copied to clipboard" : "Copy summary"}</span>
              </button>
              {copyError && <p className="text-[0.8125rem] text-[#991B1B] m-0">{copyError}</p>}
            </div>
          </div>
        )}

        {status.kind === "error" && (
          <div
            role="alert"
            className="rounded-[10px] border border-[#B91C1C] bg-[#FFFFFF] p-4 text-[0.875rem] text-[#991B1B]"
          >
            {status.message}
          </div>
        )}
      </form>
    </div>
  );
}
