import { Intro } from "@/components/Marketing";

export function PrivacyPage() {
  return <>
    <Intro title="Website Privacy Policy" summary="How the public Black Carapace website handles visitor and enquiry information." />
    <div className="site-light surface-light"><div className="site-wrap site-section site-prose">
      <h2>Scope</h2>
      <p>This notice covers blackcarapace.com. The public site does not access your app location, emergency contacts, Guard records or estate workspace. Separate app privacy information will be provided before a public release.</p>
      <h2>Website traffic</h2>
      <p>Our hosting provider processes ordinary connection and request information to serve and protect the website. The site does not install advertising pixels or marketing analytics. Fonts and product images are hosted with the site.</p>
      <h2>Enquiries</h2>
      <p>When online delivery is configured, we use the name, email address and other details you submit to respond to your request. When delivery is unavailable, the form prepares a copyable summary in your browser without sending it.</p>
      <h2>Questions or requests</h2>
      <p>Use the <a href="/contact">contact page</a> for questions about this website or to request access to, correction of or deletion of enquiry information. Please keep private incident or emergency information out of the form.</p>
    </div></div>
  </>;
}
