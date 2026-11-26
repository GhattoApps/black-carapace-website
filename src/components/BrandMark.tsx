interface BrandMarkProps {
  tone?: "light" | "dark";
  showWordmark?: boolean;
  size?: number;
}

/**
 * Minimal architectural protective-shell emblem paired with the Manrope wordmark.
 */
export function BrandMark({
  tone = "dark",
  showWordmark = true,
  size = 24,
}: BrandMarkProps) {
  const outerStroke = tone === "dark" ? "#F5F5EF" : "#101311";
  const innerStroke = tone === "dark" ? "#D9DDD4" : "#232923";
  const spineStroke = "#B5CF84";
  const wordmarkColor = tone === "dark" ? "#F5F5EF" : "#101311";

  return (
    <span className="inline-flex items-center gap-3 select-none">
      <svg
        width={size}
        height={size}
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M16 3.5L27 8.4V16.6C27 22.8 22.3 27.4 16 29.2C9.7 27.4 5 22.8 5 16.6V8.4L16 3.5Z"
          stroke={outerStroke}
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        <path
          d="M16 3.5V29.2"
          stroke={tone === "dark" ? spineStroke : innerStroke}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M8.5 13L16 10L23.5 13"
          stroke={innerStroke}
          strokeWidth="1.35"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {showWordmark && (
        <span
          translate="no"
          style={{
            color: wordmarkColor,
            fontFamily: "var(--font-display)",
          }}
          className="text-[1.0625rem] font-semibold tracking-[-0.02em] leading-none"
        >
          Black Carapace
        </span>
      )}
    </span>
  );
}
