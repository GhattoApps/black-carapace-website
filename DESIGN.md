# Black Carapace — Marketing Website Design System (`DESIGN.md`)

> Separate public marketing identity for **Black Carapace**, built to complement the operational product specification without turning the marketing experience into an authenticated dashboard.

## 1. Brand Color System

| Token | Hex | Role | Approved Pairings |
| :--- | :--- | :--- | :--- |
| **Carapace Black** | `#101311` | Primary dark section ground, header, footer, primary dark buttons | `#F5F5EF` primary text, `#D9DDD4` / `#C2C8BC` secondary text, `#B5CF84` CTA/accent |
| **Graphite** | `#232923` | Secondary dark surface (closing CTA, dark hover states) | `#F5F5EF` primary text, `#D9DDD4` secondary text, `#B5CF84` primary button |
| **Signal Green** | `#B5CF84` | Sparing brand emphasis, primary dark-ground CTA fill, active nav indicator | `#101311` ink on `#B5CF84` fill (`#101311` text only — never light green text on Ivory) |
| **Warm Ivory** | `#F5F5EF` | Primary editorial light canvas | `#101311` headings, `#3D453D` body copy, `#D9DDD4` hairline borders |
| **Stone** | `#D9DDD4` | Structural `1px` dividers and image/panel hairlines | Borders across Warm Ivory and White sections |
| **Editorial White** | `#FFFFFF` | Alternating editorial canvas & form/preview cards | `#101311` headings, `#3D453D` body copy |

## 2. Typography

- **Display (`Manrope`, weights `500`, `600`, `700`):** Self-hosted via `@fontsource/manrope`. Used for `h1`–`h4` and the `Black Carapace` wordmark with `-0.025em` to `-0.03em` tracking and `text-wrap: balance`.
- **Interface & Body (`Inter`, weights `400`, `500`, `600`):** Self-hosted via `@fontsource/inter`. Used for editorial prose (`65ch` comfortable measure), eyebrows (`0.75rem`, `0.14em` tracking), buttons, forms, and `tabular-nums` sequences (`01`–`04`).

## 3. Layout & Anti-Template Discipline

- **Section Rhythm:** Alternates full-width dark architectural sections (`#101311`, `#232923`), Warm Ivory editorial sections (`#F5F5EF`), and crisp White product/trust sections (`#FFFFFF`).
- **Structural Dividers over Card Walls:** Editorial lists (`The Challenge`, `How It Works`, `About Principles`, `Development Status`) rely on `1px` Stone dividers and 12-column grids rather than repetitive rounded card boxes.
- **Honest Product Previews:** Any interactive UI preview uses Black Carapace's Night-First product palette (`#0B0D0E`, `#14171A`, `#262B30`) and is explicitly labeled `Product preview` with its accurate development stage.

## 4. Motion Principles (`ux-motion`)

- **Curves:** `cubic-bezier(0.16, 1, 0.3, 1)` for entrances; `cubic-bezier(0.7, 0, 0.84, 0)` for exits.
- **Snappy & Fast-Closing:** Interactive hover/press states resolve in `140ms`; mobile drawer enters in `220ms` (`transform-origin: top right`) and closes in `130ms`.
- **Restraint & Accessibility:** No scroll-hijacking, no custom cursors, no continuous decorative loops, and full `prefers-reduced-motion` support.

## 5. Photography Provenance

- All 6 editorial images in `public/images/*.webp` and `public/images/og-image.png` are **conceptual editorial visuals** created specifically for this pre-release marketing site to represent contemporary Nigerian residential estates and security operations respectfully.
- Replace with commissioned real-world photography prior to commercial launch. Do not represent conceptual imagery as live customer deployments or named personnel.
