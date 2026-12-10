import { Action, Intro } from "@/components/Marketing";

export function NotFoundPage() {
  return <>
    <Intro title="Page not found" summary="That address doesn’t point to a public Black Carapace page." />
    <div className="site-wrap site-error-actions"><Action href="/">Return to the homepage</Action><Action href="/blog" secondary>Browse the blog</Action></div>
  </>;
}
