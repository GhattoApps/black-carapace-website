import { useEffect, useState } from "react";
import { ContactForm } from "@/components/ContactForm";
import { Intro, TextLink } from "@/components/Marketing";

export function ContactPage() {
  const [interest, setInterest] = useState<"personal" | "business">();
  useEffect(() => {
    const value = new URLSearchParams(window.location.search).get("interest");
    if (value === "personal" || value === "business") setInterest(value);
  }, []);

  return <>
    <Intro title="Request early access" summary="Tell us how you’d use Black Carapace, or make a business enquiry about Black Carapace Pro and estate pilots." />
    <section className="site-light surface-light">
      <div className="site-wrap site-section contact-layout">
        <div>
          <h2>What are you interested in?</h2>
          <p>Individuals and families can enquire without belonging to an estate. For a business pilot, tell us about the type of site and the team you support.</p>
          <p>Avoid sharing emergency details, precise locations, resident names or private security records in this form.</p>
          <TextLink href="/privacy">How the website handles your details</TextLink>
        </div>
        <div className="contact-panel"><ContactForm key={interest ?? "general"} interest={interest} /></div>
      </div>
    </section>
  </>;
}
