import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ARTIFACT_DIR = "/Users/mayorg/.gemini/antigravity/brain/457c6227-6847-469c-899d-4ab37878efdf";
const OUT_DIR = path.resolve(process.cwd(), "public/images");

fs.mkdirSync(OUT_DIR, { recursive: true });

const JOBS = [
  {
    src: "hero_estate_dusk_1795723623972.jpg",
    out: "hero-estate-dusk.webp",
    width: 1600,
    height: 900,
    format: "webp",
    quality: 84,
  },
  {
    src: "challenge_gatehouse_1795723624398.jpg",
    out: "challenge-gatehouse.webp",
    width: 1200,
    height: 900,
    format: "webp",
    quality: 82,
  },
  {
    src: "who_residential_estate_1795723626644.jpg",
    out: "who-residential-estate.webp",
    width: 1200,
    height: 800,
    format: "webp",
    quality: 82,
  },
  {
    src: "who_security_supervisor_v2_1795723653767.jpg",
    out: "who-security-supervisor.webp",
    width: 1200,
    height: 800,
    format: "webp",
    quality: 82,
  },
  {
    src: "who_facility_gatehouse_1795723627264.jpg",
    out: "who-facility-gatehouse.webp",
    width: 1200,
    height: 800,
    format: "webp",
    quality: 82,
  },
  {
    src: "field_guard_dusk_1795723629236.jpg",
    out: "field-guard-dusk.webp",
    width: 1400,
    height: 933,
    format: "webp",
    quality: 84,
  },
];

for (const job of JOBS) {
  const inputPath = path.join(ARTIFACT_DIR, job.src);
  const outputPath = path.join(OUT_DIR, job.out);
  await sharp(inputPath)
    .resize(job.width, job.height, { fit: "cover", position: "centre" })
    .webp({ quality: job.quality })
    .toFile(outputPath);
  const stats = fs.statSync(outputPath);
  console.log(`Generated ${job.out} (${job.width}x${job.height}) - ${Math.round(stats.size / 1024)} KB`);
}

// Composite clean Open Graph image (1200x630 PNG) with brand wordmark & tagline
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
  .png({ compressionLevel: 9 })
  .toFile(ogOutPath);

const ogStats = fs.statSync(ogOutPath);
console.log(`Generated og-image.png (1200x630) - ${Math.round(ogStats.size / 1024)} KB`);
