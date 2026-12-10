import { Intro } from "@/components/Marketing";

export function TermsPage() {
  return <>
    <Intro title="Website Terms of Service" summary="Terms for using the Black Carapace marketing site and making an early-access enquiry." />
    <div className="site-light surface-light"><div className="site-wrap site-section site-prose">
      <h2>Early-access information</h2>
      <p>Product images illustrate proposed app experiences. Features, pilot eligibility and indicative pricing may change before release. An enquiry does not create an app account, place an order or guarantee a pilot invitation.</p>
      <h2>Emergency use</h2>
      <p>This website does not receive or monitor SOS requests. Neither app guarantees an emergency response. If you need urgent help, contact the appropriate local emergency services through an established channel.</p>
      <h2>Use of the site</h2>
      <p>Use enquiry channels for genuine requests. Do not submit sensitive incident, resident or security records. Separate service terms will apply to any future pilot or released app.</p>
      <h2>Contact and privacy</h2>
      <p>Read the <a href="/privacy">Website Privacy Policy</a> or use the <a href="/contact">contact page</a> for questions about these website terms.</p>
    </div></div>
  </>;
}
