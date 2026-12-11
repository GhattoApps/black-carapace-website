import { lazy, Suspense, useSyncExternalStore, type ReactNode } from "react";

const DotField = lazy(() => import("./ui/DotField"));

const animatedField = "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

function subscribeToFieldPreference(callback: () => void) {
  const media = window.matchMedia(animatedField);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

export function PageHero({ children }: { children: ReactNode }) {
  const animated = useSyncExternalStore(
    subscribeToFieldPreference,
    () => window.matchMedia(animatedField).matches,
    () => false,
  );

  return <div className="page-hero">
    <div className="page-hero-atmosphere" aria-hidden="true">
      {animated && <Suspense fallback={null}><DotField
        gradientFrom="#10b981"
        gradientTo="#84cc16"
        dotRadius={1.5}
        dotSpacing={14}
        cursorRadius={240}
        bulgeStrength={0.6}
        glowRadius={160}
        glowColor="#e3fbd1"
        baseOpacity={0.48}
        opacity={0.65}
        maxDevicePixelRatio={1.5}
        holdToZoom={false}
        intro={false}
      /></Suspense>}
    </div>
    {children}
  </div>;
}
