import { useEffect, useState } from "react";
import { ContactForm } from "@/components/ContactForm";
import { Intro, TextLink } from "@/components/Marketing";
import { proPlans, type ProPlan } from "@/content/products";

export function ContactPage() {
  const [request, setRequest] = useState<{ interest?: "personal" | "business"; plan?: ProPlan }>({});
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const interest = params.get("interest");
    if (interest === "personal" || interest === "business") {
      const plan = interest === "business" ? proPlans.find(({ id }) => id === params.get("plan")) : undefined;
      setRequest({ interest, plan });
    }
  }, []);

  return <>
    <Intro title={request.interest === "business" ? "Make a business enquiry" : "Request early access"} summary="Tell us how you’d use Black Carapace, or ask about Black Carapace Pro and estate pilots." />
    <section className="site-light surface-light">
      <div className="site-wrap site-section contact-layout">
        <div>
          <h2>What are you interested in?</h2>
          <p>Individuals and families can enquire without belonging to an estate. For a business pilot, tell us about the type of site and the team you support.</p>
          <p>Avoid sharing emergency details, precise locations, resident names or private security records in this form.</p>
          <TextLink href="/privacy">How the website handles your details</TextLink>
        </div>
        <div className="contact-panel"><ContactForm key={request.plan?.id ?? request.interest ?? "general"} {...request} /></div>
      </div>
    </section>
  </>;
}
