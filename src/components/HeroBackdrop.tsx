import DotField from "@/components/ui/DotField";

export function HeroBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Interactive WebGL2 DotField sitting behind the architectural grid */}
      <div className="absolute inset-0">
        <DotField
          dotRadius={1.45}
          dotSpacing={18}
          pattern="grid"
          gradientFrom="#B5CF84"
          gradientTo="#60A5FA"
          gradientAngle={135}
          cursorRadius={240}
          bulgeStrength={0.6}
          glowColor="#F5F5EF"
          glowRadius={180}
          glowIntensity={0.85}
          baseOpacity={0.34}
          waveAmplitude={2}
          sparkle={false}
          speed={0.85}
          opacity={0.82}
        />
      </div>

      {/* Horizontal & vertical architectural grid layered crisply over DotField */}
      <div className="bc-hero-grid absolute inset-0" />

      {/* Subtle bottom ground blend */}
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-b from-transparent to-[#09090B]" />
    </div>
  );
}
