import { type FormEvent, useRef, useState } from "react";
import { Check, Copy, Info } from "lucide-react";
import { siteConfig } from "@/lib/config";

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
  "Residential estate / Residents association",
  "Private security company",
  "Property or facility management",
  "Technology or operational partner",
  "Other",
];

const ENQUIRY_OPTIONS = [
  "Request early access",
  "Pilot conversation",
  "Security company partnership",
  "General product enquiry",
];

export function ContactForm() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<Partial<Record<keyof FormValues, string>>>({});
  const [status, setStatus] = useState<
    | { kind: "idle" }
    | { kind: "submitting" }
    | { kind: "submitted" }
    | { kind: "unconfigured" }
    | { kind: "error"; message: string }
  >({ kind: "idle" });
  const [copied, setCopied] = useState(false);

  const formRef = useRef<HTMLFormElement>(null);
  const hasEndpoint = Boolean(siteConfig.contactEndpoint);

  function validate(data: FormValues): Partial<Record<keyof FormValues, string>> {
    const next: Partial<Record<keyof FormValues, string>> = {};
    if (!data.fullName.trim() || data.fullName.trim().length < 2) {
      next.fullName = "Enter your full name.";
    }
    const email = data.workEmail.trim();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      next.workEmail = "Enter a valid work email address.";
    }
    if (!data.organization.trim()) {
      next.organization = "Enter your estate, company or organization name.";
    }
    if (!data.roleType) {
      next.roleType = "Select your role or organization type.";
    }
    if (!data.enquiryType) {
      next.enquiryType = "Select the nature of your enquiry.";
    }
    return next;
  }

  function focusFirstError(errMap: Partial<Record<keyof FormValues, string>>) {
    const firstKey = Object.keys(errMap)[0];
    if (!firstKey || !formRef.current) return;
    const el = formRef.current.querySelector<HTMLElement>(`[name="${firstKey}"]`);
    el?.focus();
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setCopied(false);

    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      focusFirstError(nextErrors);
      return;
    }

    if (!hasEndpoint) {
      setStatus({ kind: "unconfigured" });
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
          organization: values.organization.trim(),
          roleType: values.roleType,
          enquiryType: values.enquiryType,
          message: values.message.trim(),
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
        message: "Unable to reach the enquiry service right now. Please check your connection and try again.",
      });
    }
  }

  async function handleCopySummary() {
    const summary = [
      "Black Carapace Early-Access Enquiry",
      `Full name: ${values.fullName.trim()}`,
      `Work email: ${values.workEmail.trim()}`,
      `Organization: ${values.organization.trim()}`,
      `Role / organization type: ${values.roleType}`,
      `Nature of enquiry: ${values.enquiryType}`,
      values.message.trim() ? `Message: ${values.message.trim()}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  const inputBase =
    "w-full min-h-[48px] rounded-[4px] border bg-[#FFFFFF] px-3.5 py-2.5 text-[0.9375rem] text-[#101311] placeholder:text-[#6B7468] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#101311] focus-visible:outline-offset-2";

  return (
    <div className="space-y-6">
      {!hasEndpoint && (
        <div
          role="note"
          className="flex items-start gap-3 rounded-[6px] border border-[#D9DDD4] bg-[#FFFFFF] p-4 text-[0.875rem] text-[#232923]"
        >
          <Info size={18} className="mt-0.5 shrink-0 text-[#232923]" aria-hidden="true" />
          <div className="space-y-1">
            <p className="font-semibold text-[#101311] m-0">
              Direct online delivery is not configured in this preview environment.
            </p>
            <p className="text-[#3D453D] m-0">
              Validating this form will check your details and let you copy a formatted enquiry summary. Direct submission activates once a verified production enquiry endpoint is configured.
            </p>
          </div>
        </div>
      )}

      <form ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-5">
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
            <label htmlFor="fullName" className="block text-[0.875rem] font-medium text-[#101311] mb-1.5">
              Full name <span className="text-[#555F55]">(required)</span>
            </label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              autoComplete="name"
              placeholder="Adaeze Okafor…"
              value={values.fullName}
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? "fullName-error" : undefined}
              onChange={(e) => {
                setValues((v) => ({ ...v, fullName: e.target.value }));
                if (errors.fullName) setErrors((err) => ({ ...err, fullName: undefined }));
              }}
              className={`${inputBase} ${errors.fullName ? "border-[#991B1B]" : "border-[#B9C0B3]"}`}
            />
            {errors.fullName && (
              <p id="fullName-error" className="mt-1.5 text-[0.8125rem] font-medium text-[#991B1B] m-0">
                {errors.fullName}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="workEmail" className="block text-[0.875rem] font-medium text-[#101311] mb-1.5">
              Work email <span className="text-[#555F55]">(required)</span>
            </label>
            <input
              id="workEmail"
              name="workEmail"
              type="email"
              inputMode="email"
              autoComplete="email"
              spellCheck={false}
              placeholder="name@organization.com…"
              value={values.workEmail}
              aria-invalid={Boolean(errors.workEmail)}
              aria-describedby={errors.workEmail ? "workEmail-error" : undefined}
              onChange={(e) => {
                setValues((v) => ({ ...v, workEmail: e.target.value }));
                if (errors.workEmail) setErrors((err) => ({ ...err, workEmail: undefined }));
              }}
              className={`${inputBase} ${errors.workEmail ? "border-[#991B1B]" : "border-[#B9C0B3]"}`}
            />
            {errors.workEmail && (
              <p id="workEmail-error" className="mt-1.5 text-[0.8125rem] font-medium text-[#991B1B] m-0">
                {errors.workEmail}
              </p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="organization" className="block text-[0.875rem] font-medium text-[#101311] mb-1.5">
            Organization or estate name <span className="text-[#555F55]">(required)</span>
          </label>
          <input
            id="organization"
            name="organization"
            type="text"
            autoComplete="organization"
            placeholder="Estate management committee or security company…"
            value={values.organization}
            aria-invalid={Boolean(errors.organization)}
            aria-describedby={errors.organization ? "organization-error" : undefined}
            onChange={(e) => {
              setValues((v) => ({ ...v, organization: e.target.value }));
              if (errors.organization) setErrors((err) => ({ ...err, organization: undefined }));
            }}
            className={`${inputBase} ${errors.organization ? "border-[#991B1B]" : "border-[#B9C0B3]"}`}
          />
          {errors.organization && (
            <p id="organization-error" className="mt-1.5 text-[0.8125rem] font-medium text-[#991B1B] m-0">
              {errors.organization}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="roleType" className="block text-[0.875rem] font-medium text-[#101311] mb-1.5">
              Role or organization type <span className="text-[#555F55]">(required)</span>
            </label>
            <select
              id="roleType"
              name="roleType"
              autoComplete="off"
              value={values.roleType}
              aria-invalid={Boolean(errors.roleType)}
              aria-describedby={errors.roleType ? "roleType-error" : undefined}
              onChange={(e) => {
                setValues((v) => ({ ...v, roleType: e.target.value }));
                if (errors.roleType) setErrors((err) => ({ ...err, roleType: undefined }));
              }}
              className={`${inputBase} ${errors.roleType ? "border-[#991B1B]" : "border-[#B9C0B3]"}`}
            >
              <option value="">Select organization type…</option>
              {ROLE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
            {errors.roleType && (
              <p id="roleType-error" className="mt-1.5 text-[0.8125rem] font-medium text-[#991B1B] m-0">
                {errors.roleType}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="enquiryType" className="block text-[0.875rem] font-medium text-[#101311] mb-1.5">
              Nature of enquiry <span className="text-[#555F55]">(required)</span>
            </label>
            <select
              id="enquiryType"
              name="enquiryType"
              autoComplete="off"
              value={values.enquiryType}
              aria-invalid={Boolean(errors.enquiryType)}
              aria-describedby={errors.enquiryType ? "enquiryType-error" : undefined}
              onChange={(e) => {
                setValues((v) => ({ ...v, enquiryType: e.target.value }));
                if (errors.enquiryType) setErrors((err) => ({ ...err, enquiryType: undefined }));
              }}
              className={`${inputBase} ${errors.enquiryType ? "border-[#991B1B]" : "border-[#B9C0B3]"}`}
            >
              <option value="">Select enquiry topic…</option>
              {ENQUIRY_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
            {errors.enquiryType && (
              <p id="enquiryType-error" className="mt-1.5 text-[0.8125rem] font-medium text-[#991B1B] m-0">
                {errors.enquiryType}
              </p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="message" className="block text-[0.875rem] font-medium text-[#101311] mb-1.5">
            Optional message
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            autoComplete="off"
            placeholder="Share general context on your estate operations or goals — please omit guard records, resident personal details or site security procedures…"
            value={values.message}
            onChange={(e) => setValues((v) => ({ ...v, message: e.target.value }))}
            className={`${inputBase} min-h-[120px] border-[#B9C0B3] resize-y`}
          />
          <p className="mt-1.5 text-[0.8125rem] text-[#555F55] m-0">
            For safety and privacy, do not include Guard identities, resident details, biometric files or tactical gatehouse information.
          </p>
        </div>

        <div className="pt-2 flex flex-wrap items-center gap-4">
          <button
            type="submit"
            disabled={status.kind === "submitting"}
            className="bc-btn bc-btn-dark disabled:opacity-60"
          >
            {status.kind === "submitting"
              ? "Sending enquiry…"
              : hasEndpoint
                ? "Submit enquiry"
                : "Validate & prepare enquiry"}
          </button>
        </div>

        <div aria-live="polite" className="space-y-3">
          {status.kind === "submitted" && (
            <div className="flex items-start gap-3 rounded-[6px] border border-[#232923] bg-[#FFFFFF] p-4 text-[0.9375rem] text-[#101311]">
              <Check size={18} className="mt-0.5 shrink-0 text-[#232923]" aria-hidden="true" />
              <div>
                <p className="font-semibold m-0">Enquiry received.</p>
                <p className="mt-1 text-[0.875rem] text-[#3D453D] m-0">
                  Thank you for contacting Black Carapace. Your enquiry has been recorded by the configured service.
                </p>
              </div>
            </div>
          )}

          {status.kind === "unconfigured" && (
            <div className="rounded-[6px] border border-[#232923] bg-[#FFFFFF] p-4 space-y-3">
              <p className="text-[0.9375rem] font-semibold text-[#101311] m-0">
                Online enquiry delivery is currently unavailable.
              </p>
              <p className="text-[0.875rem] text-[#3D453D] m-0">
                This website preview does not yet have an active submission destination configured, so your enquiry was not transmitted. You may copy the validated summary below for your records.
              </p>
              <button
                type="button"
                onClick={handleCopySummary}
                className="bc-btn bc-btn-outline-dark !min-h-[44px] !text-[0.875rem]"
              >
                <Copy size={16} aria-hidden="true" />
                <span>{copied ? "Copied formatted enquiry" : "Copy formatted enquiry"}</span>
              </button>
            </div>
          )}

          {status.kind === "error" && (
            <div className="rounded-[6px] border border-[#991B1B] bg-[#FFFFFF] p-4 text-[0.875rem] text-[#991B1B]">
              {status.message}
            </div>
          )}
        </div>
      </form>
    </div>
  );
}
