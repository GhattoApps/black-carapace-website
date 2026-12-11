interface BrandMarkProps {
  product?: "personal" | "pro";
  showWordmark?: boolean;
  size?: number;
}

export function BrandMark({ product = "personal", showWordmark = true, size = 34 }: BrandMarkProps) {
  return <span className="site-brand">
    <img src={`/brand/${product}-96.png`} alt="" aria-hidden="true" width={size} height={size} />
    {showWordmark && <span translate="no">Black Carapace{product === "pro" && " Pro"}</span>}
  </span>;
}
