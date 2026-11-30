"use client";

import { useEffect, useRef, useState } from "react";

interface ProductPreviewProps {
  /** Seamless looping dark-mode estate routing video (.mp4). */
  videoSrc?: string;
  /** Instant-loading poster frame rendered underneath until the video is ready. */
  posterSrc?: string;
}

export function ProductPreview({
  videoSrc = "/videos/hero-patrol-map.mp4",
  posterSrc = "/images/hero-patrol-map-poster.jpg",
}: ProductPreviewProps = {}) {
  const [videoReady, setVideoReady] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const scaleWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduceMotion =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    setPrefersReducedMotion(reduceMotion);

    const videoEl = videoRef.current;
    if (videoEl) {
      if (reduceMotion) {
        videoEl.pause();
      } else {
        if (videoEl.readyState >= 2) {
          setVideoReady(true);
        }
        videoEl.play().catch(() => {});
      }
    }

    const scaleEl = scaleWrapRef.current;
    if (!scaleEl) return;

    let rafId = 0;

    const updateScale = () => {
      rafId = 0;
      if (reduceMotion || window.innerWidth < 1024) {
        scaleEl.style.transform = "";
        return;
      }
      const progress = Math.min(1, Math.max(0, window.scrollY / 260));
      const eased = 1 - Math.pow(1 - progress, 3);
      const scale = 0.93 + 0.07 * eased;
      scaleEl.style.transform = `scale(${scale.toFixed(4)})`;
    };

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScale);
      }
    };

    updateScale();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  return (
    <div
      ref={scaleWrapRef}
      style={{ transformOrigin: "top center" }}
      className="will-change-transform"
    >
      <section
        aria-label="Illustrative shift command preview"
        className="rounded-[16px] sm:rounded-[20px] border border-white/[0.1] bg-[#0B0D0C] overflow-hidden text-[#F5F5EF] shadow-[0_32px_90px_-24px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.06)]"
      >
        {/* Minimal Console Top Chrome */}
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-white/[0.07] bg-[#0D0F0E] px-4 sm:px-6 py-2.5 sm:py-3 text-[0.75rem] sm:text-[0.8125rem]">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <span className="hidden sm:inline-flex items-center gap-1.5 pr-1" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-white/[0.14]" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/[0.14]" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/[0.14]" />
            </span>
            <span className="font-medium text-[#F5F5EF]">Black Carapace Command</span>
            <span aria-hidden="true" className="text-[#565F56]">
              ·
            </span>
            <span className="text-[#8D948B]">Oakridge Estate (Sample)</span>
          </div>
          <div className="inline-flex items-center gap-2 text-[#8D948B]">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[#B5CF84]"
            />
            <span>Illustrative preview</span>
          </div>
        </div>

        {/* Full-Bleed Uncropped 16:9 Patrol Map Stage (poster underneath, seamless loop on top) */}
        <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-white/[0.07] bg-[#09090B]">
          <img
            src={posterSrc}
            alt="Dark-mode Oakridge Estate patrol map showing Main Gate, Central Junction, North Ridge, and East Cul-de-sac routing"
            width={1024}
            height={571}
            loading="eager"
            decoding="async"
            fetchPriority="high"
            className="block h-full w-full object-cover"
          />
          {!prefersReducedMotion && (
            <video
              ref={videoRef}
              src={videoSrc}
              poster={posterSrc}
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              onLoadedData={() => setVideoReady(true)}
              onCanPlay={() => setVideoReady(true)}
              aria-hidden="true"
              className={[
                "absolute inset-0 block h-full w-full object-cover transition-opacity duration-500 ease-out",
                videoReady ? "opacity-100" : "opacity-0",
              ].join(" ")}
            />
          )}
        </div>

        {/* Flush 3-Column Operational Record Bar */}
        <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-white/[0.08] bg-[#101211]">
          <div className="p-4 sm:p-6 space-y-1.5">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-[0.75rem] font-medium text-[#8D948B]">01 · Guard log</span>
              <span className="bc-tabular text-[0.8125rem] font-medium text-[#B5CF84]">
                22:08 · North Sector
              </span>
            </div>
            <h3 className="text-[0.975rem] sm:text-[1rem] font-semibold text-[#F5F5EF]">
              North Ridge · Patrol check &amp; private photo
            </h3>
            <p className="text-[0.875rem] leading-relaxed text-[#B8BEB5] m-0">
              Perimeter fence checked and flickering floodlight logged with a private in-app photo.
              Offline syncing is in development for weak signal areas.
            </p>
          </div>

          <div className="p-4 sm:p-6 space-y-1.5">
            <div className="text-[0.75rem] font-medium text-[#8D948B]">
              02 · Supervisor review
            </div>
            <h3 className="text-[0.975rem] sm:text-[1rem] font-semibold text-[#F5F5EF]">
              Verified in shift timeline
            </h3>
            <p className="text-[0.875rem] leading-relaxed text-[#B8BEB5] m-0">
              Two-factor supervisor portal surfaces patrol timings, handover notes, and queued
              checks without blaming guards for signal drops.
            </p>
          </div>

          <div className="p-4 sm:p-6 space-y-1.5">
            <div className="text-[0.75rem] font-medium text-[#8D948B]">03 · Estate record</div>
            <h3 className="text-[0.975rem] sm:text-[1rem] font-semibold text-[#F5F5EF]">
              Oakridge Estate · Permanent shift archive
            </h3>
            <p className="text-[0.875rem] leading-relaxed text-[#B8BEB5] m-0">
              Boundaries, fixed gate posts, and incident records stay owned by the estate even when
              contracted security companies change.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
