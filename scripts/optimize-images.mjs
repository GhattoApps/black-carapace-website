import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ARTIFACT_DIR = "/Users/mayorg/.gemini/antigravity/brain/457c6227-6847-469c-899d-4ab37878efdf";
const OUT_DIR = path.resolve(process.cwd(), "public/images");

fs.mkdirSync(OUT_DIR, { recursive: true });

const JOBS = [
  {
    src: "hero_estate_dusk_1795723623972.jpg",
    base: "hero-estate-dusk",
    width: 1600,
    height: 900,
    mobileWidth: 800,
    mobileHeight: 450,
    quality: 84,
  },
  {
    src: "challenge_gatehouse_1795723624398.jpg",
    base: "challenge-gatehouse",
    width: 1200,
    height: 900,
    mobileWidth: 800,
    mobileHeight: 600,
    quality: 82,
  },
  {
    src: "who_residential_estate_1795723626644.jpg",
    base: "who-residential-estate",
    width: 1200,
    height: 800,
    mobileWidth: 800,
    mobileHeight: 533,
    quality: 82,
  },
  {
    src: "who_security_supervisor_v2_1795723653767.jpg",
    base: "who-security-supervisor",
    width: 1200,
    height: 800,
    mobileWidth: 800,
    mobileHeight: 533,
    quality: 82,
  },
  {
    src: "who_facility_gatehouse_1795723627264.jpg",
    base: "who-facility-gatehouse",
    width: 1200,
    height: 800,
    mobileWidth: 800,
    mobileHeight: 533,
    quality: 82,
  },
  {
    src: "field_guard_dusk_1795723629236.jpg",
    base: "field-guard-dusk",
    width: 1400,
    height: 933,
    mobileWidth: 800,
    mobileHeight: 533,
    quality: 84,
  },
];

for (const job of JOBS) {
  const inputPath = path.join(ARTIFACT_DIR, job.src);
  const fullPath = path.join(OUT_DIR, `${job.base}.webp`);
  const mobilePath = path.join(OUT_DIR, `${job.base}-800.webp`);

  await sharp(inputPath)
    .resize(job.width, job.height, { fit: "cover", position: "centre" })
    .webp({ quality: job.quality })
    .toFile(fullPath);

  await sharp(inputPath)
    .resize(job.mobileWidth, job.mobileHeight, { fit: "cover", position: "centre" })
    .webp({ quality: Math.max(78, job.quality - 2) })
    .toFile(mobilePath);

  if (job.base === "hero-estate-dusk") {
    const smallPath = path.join(OUT_DIR, `${job.base}-480.webp`);
    await sharp(inputPath)
      .resize(480, 270, { fit: "cover", position: "centre" })
      .webp({ quality: 80 })
      .toFile(smallPath);
  }

  const fullKb = Math.round(fs.statSync(fullPath).size / 1024);
  const mobKb = Math.round(fs.statSync(mobilePath).size / 1024);
  console.log(`Generated ${job.base}.webp (${fullKb} KB) & ${job.base}-800.webp (${mobKb} KB)`);
}

// Composite compressed Open Graph image (1200x630 PNG)
const ogBasePath = path.join(ARTIFACT_DIR, "og_base_v2_1795723651874.jpg");
const ogOverlaySvg = Buffer.from(`
<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <g transform="translate(84, 150)">
    <path d="M24 5.25L40.5 12.6V24.9C40.5 34.2 33.45 41.1 24 43.8C14.55 41.1 7.5 34.2 7.5 24.9V12.6L24 5.25Z" fill="none" stroke="#F5F5EF" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M24 5.25V43.8" stroke="#B5CF84" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M12.75 19.5L24 15L35.25 19.5" fill="none" stroke="#D9DDD4" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>
  </g>
  <text x="148" y="184" fill="#F5F5EF" font-family="system-ui, -apple-system, sans-serif" font-size="30" font-weight="600" letter-spacing="-0.5">Black Carapace</text>
  <text x="84" y="280" fill="#B5CF84" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="600" letter-spacing="2.4">CONNECTED SECURITY OPERATIONS</text>
  <text x="84" y="346" fill="#F5F5EF" font-family="system-ui, -apple-system, sans-serif" font-size="48" font-weight="600" letter-spacing="-1">Security you can see.</text>
  <text x="84" y="408" fill="#F5F5EF" font-family="system-ui, -apple-system, sans-serif" font-size="48" font-weight="600" letter-spacing="-1">Accountability you can trust.</text>
  <text x="84" y="478" fill="#C2C8BC" font-family="system-ui, -apple-system, sans-serif" font-size="20">Designed for estates, security providers and the communities they protect.</text>
</svg>
`);

const ogOutPath = path.join(OUT_DIR, "og-image.png");
await sharp(ogBasePath)
  .resize(1200, 630, { fit: "cover", position: "centre" })
  .composite([{ input: ogOverlaySvg, top: 0, left: 0 }])
  .png({ compressionLevel: 9, palette: true, quality: 85 })
  .toFile(ogOutPath);

const ogStats = fs.statSync(ogOutPath);
console.log(`Generated og-image.png (1200x630) - ${Math.round(ogStats.size / 1024)} KB`);
