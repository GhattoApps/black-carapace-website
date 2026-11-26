import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ARTIFACT_DIR = "/Users/mayorg/.gemini/antigravity/brain/457c6227-6847-469c-899d-4ab37878efdf";
const UPLOADED_DIR = path.join(ARTIFACT_DIR, ".user_uploaded");
const OUT_DIR = path.resolve(process.cwd(), "public/images");

fs.mkdirSync(OUT_DIR, { recursive: true });

const JOBS = [
  {
    src: path.join(UPLOADED_DIR, "media_1795726632223_3cc2d0dd.jpg"),
    base: "hero-estate-dusk",
    width: 1440,
    height: 966,
    mobileWidth: 800,
    mobileHeight: 537,
    smallWidth: 480,
    smallHeight: 322,
    position: "centre",
    quality: 86,
  },
  {
    src: path.join(UPLOADED_DIR, "media_1795726513369_c1b49dc3.jpg"),
    base: "command-patrol-map",
    width: 1024,
    height: 580,
    mobileWidth: 800,
    mobileHeight: 453,
    position: "centre",
    quality: 88,
  },
  {
    src: path.join(UPLOADED_DIR, "media_1795726658827_e924ea78.jpg"),
    base: "who-residential-estate",
    width: 1200,
    height: 800,
    mobileWidth: 800,
    mobileHeight: 533,
    position: "centre",
    quality: 84,
  },
  {
    src: path.join(UPLOADED_DIR, "media_1795726537249_f0883ef3.jpg"),
    base: "who-security-officer",
    width: 1200,
    height: 800,
    mobileWidth: 800,
    mobileHeight: 533,
    position: "top",
    quality: 84,
  },
  {
    src: path.join(UPLOADED_DIR, "media_1795726694170_d6a08194.jpg"),
    base: "field-guard-dusk",
    width: 1200,
    height: 800,
    mobileWidth: 800,
    mobileHeight: 533,
    position: "top",
    quality: 84,
  },
  {
    src: path.join(ARTIFACT_DIR, "challenge_gatehouse_1795723624398.jpg"),
    base: "challenge-gatehouse",
    width: 1200,
    height: 900,
    mobileWidth: 800,
    mobileHeight: 600,
    position: "centre",
    quality: 82,
  },
  {
    src: path.join(ARTIFACT_DIR, "who_facility_gatehouse_1795723627264.jpg"),
    base: "who-facility-gatehouse",
    width: 1200,
    height: 800,
    mobileWidth: 800,
    mobileHeight: 533,
    position: "centre",
    quality: 82,
  },
];

for (const job of JOBS) {
  const fullPath = path.join(OUT_DIR, `${job.base}.webp`);
  const mobilePath = path.join(OUT_DIR, `${job.base}-800.webp`);

  await sharp(job.src)
    .resize(job.width, job.height, { fit: "cover", position: job.position })
    .webp({ quality: job.quality })
    .toFile(fullPath);

  await sharp(job.src)
    .resize(job.mobileWidth, job.mobileHeight, { fit: "cover", position: job.position })
    .webp({ quality: Math.max(78, job.quality - 2) })
    .toFile(mobilePath);

  if (job.smallWidth && job.smallHeight) {
    const smallPath = path.join(OUT_DIR, `${job.base}-480.webp`);
    await sharp(job.src)
      .resize(job.smallWidth, job.smallHeight, { fit: "cover", position: job.position })
      .webp({ quality: 80 })
      .toFile(smallPath);
  }

  const fullKb = Math.round(fs.statSync(fullPath).size / 1024);
  const mobKb = Math.round(fs.statSync(mobilePath).size / 1024);
  console.log(`Generated ${job.base}.webp (${fullKb} KB) & ${job.base}-800.webp (${mobKb} KB)`);
}

// Composite compressed Open Graph image (1200x630 PNG) over the new twilight estate entrance
const ogBasePath = path.join(UPLOADED_DIR, "media_1795726632223_3cc2d0dd.jpg");
const ogOverlaySvg = Buffer.from(`
<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="ogScrim" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#101311" stop-opacity="0.88" />
      <stop offset="52%" stop-color="#101311" stop-opacity="0.72" />
      <stop offset="100%" stop-color="#101311" stop-opacity="0.35" />
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#ogScrim)" />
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
