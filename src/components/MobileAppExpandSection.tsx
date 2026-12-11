import { useEffect, useRef } from "react";
import { BrandMark } from "./BrandMark";
import { DevicePair, TextLink } from "./Marketing";
import { products } from "@/content/products";
import { siteConfig } from "@/lib/config";

function StoreBadge({ platform, app, href }: { platform: "ios" | "android"; app: string; href: string | null }) {
  const store = platform === "ios" ? "App Store" : "Google Play";
  const content = <>
    {platform === "ios" ? <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M16.4 1.4c0 1.1-.5 2.3-1.2 3.1-.8.9-2 1.6-3 1.6h-.3c0-.1-.1-.3-.1-.4 0-1.1.6-2.2 1.3-3 .9-1 2.2-1.6 3.3-1.7v.4zm4.6 15.7c0 .2-.5 1.6-1.5 3.1-.9 1.3-1.9 2.7-3.4 2.7-1.5 0-1.8-.9-3.5-.9-1.7 0-2.2.9-3.5.9S6.8 21.5 5.8 20c-1.1-1.6-2.1-4.1-2.1-6.5 0-3.9 2.5-6 5-6 1.4 0 2.6 1 3.5 1s2.1-1.1 3.8-1.1c.7 0 2.9.2 4.3 2.2-1.2.7-2.3 1.9-2.3 3.8 0 2.6 2.3 3.7 3 3.7z" />
    </svg> : <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#9fd4ef" d="M4 2.8c-.5.4-.7 1-.7 1.8v14.8c0 .8.2 1.4.7 1.8L13.3 12Z" />
      <path fill="#b4cf88" d="m4.3 2.6 11.6 6.5-2.6 2.9Z" />
      <path fill="#ebc582" d="m15.9 9.1 4.1 2.3c.7.4.7.8 0 1.2l-4.1 2.3-2.6-2.9Z" />
      <path fill="#d6908b" d="M4.3 21.4 15.9 14.9 13.3 12Z" />
    </svg>}
    <span><strong>{store}</strong><small>{href ? "View listing" : "Unavailable"}</small></span>
  </>;

  return href
    ? <a className="store-badge" href={href} rel="noopener noreferrer" aria-label={`View ${app} on ${store}`}>{content}</a>
    : <span className="store-badge">{content}</span>;
}

export function MobileAppExpandSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const frame = frameRef.current;
    if (!section || !frame) return;

    const media = window.matchMedia("(min-width: 1024px) and (min-height: 760px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let scheduled = 0;
    let expanded = false;
    let lastEdge = "";

    function notify(isExpanded: boolean) {
      if (expanded === isExpanded) return;
      expanded = isExpanded;
      window.dispatchEvent(new CustomEvent("bc:header-hidden", { detail: expanded }));
    }

    function update() {
      scheduled = 0;
      if (!media.matches || !section || !frame) {
        lastEdge = "";
        section?.style.removeProperty("--showcase-edge");
        notify(false);
        return;
      }

      const top = section.getBoundingClientRect().top;
      const height = frame.offsetHeight;
      const stickyTravel = section.offsetHeight - height;
      if (stickyTravel <= 0) {
        lastEdge = "";
        section.style.removeProperty("--showcase-edge");
        notify(false);
        return;
      }

      const approach = height * 0.72;
      const settle = stickyTravel * 0.29;
      const depart = stickyTravel * 0.46;
      const enter = (approach - top) / (approach + settle);
      const exit = (stickyTravel + top) / depart;
      const progress = Math.max(0, Math.min(1, enter, exit));
      const eased = progress * progress * (3 - 2 * progress);
      const edge = (1 - eased).toFixed(4);
      if (edge !== lastEdge) {
        section.style.setProperty("--showcase-edge", edge);
        lastEdge = edge;
      }
      notify(progress === 1);
    }

    function schedule() {
      if (!scheduled) scheduled = requestAnimationFrame(update);
    }

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    media.addEventListener("change", schedule);
    return () => {
      cancelAnimationFrame(scheduled);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      media.removeEventListener("change", schedule);
      notify(false);
    };
  }, []);

  const hasListing = Object.values(siteConfig.storeListings).some(({ ios, android }) => ios || android);

  return <section className="download-showcase" id="mobile-app" ref={sectionRef} aria-labelledby="showcase-title">
    <div className="download-frame" ref={frameRef}>
      <div className="site-wrap download-layout">
        <div className="download-copy">
          <h2 id="showcase-title">Two apps for life on the move</h2>
          <p>{hasListing ? "See each store listing for app availability." : "Both apps are in development. Check back for their store listings."}</p>
          {(["personal", "pro"] as const).map((kind) => <div className="download-app" key={kind}>
            <div className="download-app-name"><BrandMark product={kind} size={30} showWordmark={false} /><h3>{products[kind].name}</h3></div>
            <ul className="store-badges" aria-label={`${products[kind].name} store availability`}>
              <li><StoreBadge platform="ios" app={products[kind].name} href={siteConfig.storeListings[kind].ios} /></li>
              <li><StoreBadge platform="android" app={products[kind].name} href={siteConfig.storeListings[kind].android} /></li>
            </ul>
          </div>)}
          <TextLink href="/contact">Enquire about early access</TextLink>
        </div>
        <DevicePair />
      </div>
    </div>
  </section>;
}
