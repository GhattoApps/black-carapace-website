# Black Carapace — Marketing Website Design System (`DESIGN.md`)

> Separate public marketing identity for **Black Carapace**, built to complement the operational product without turning the marketing experience into an internal dashboard.

## 1. Brand Color System

| Token | Hex | Role | Approved Pairings |
| :--- | :--- | :--- | :--- |
| **Carapace Black** | `#101311` | Primary dark section ground, header, footer, primary dark buttons | `#F5F5EF` primary text, `#D9DDD4` / `#C2C8BC` secondary text, `#B5CF84` CTA/accent |
| **Graphite** | `#232923` | Secondary dark surface (Solutions section 03, closing CTA, dark hover states) | `#F5F5EF` primary text, `#D9DDD4` secondary text, `#B5CF84` primary button |
| **Signal Green** | `#B5CF84` | Sparing brand emphasis, primary dark-ground CTA fill, active nav indicator | `#101311` ink on `#B5CF84` fill (`#101311` text only — never light green text on Ivory) |
| **Warm Ivory** | `#F5F5EF` | Primary editorial light canvas | `#101311` headings, `#3D453D` body copy, `#D9DDD4` hairline borders |
| **Stone** | `#D9DDD4` | Structural `1px` dividers and image/panel hairlines | Borders across Warm Ivory and White sections |
| **Editorial White** | `#FFFFFF` | Alternating editorial canvas & form/preview cards | `#101311` headings, `#3D453D` body copy, `#858E80` interactive input borders (`>= 3.3:1` WCAG 2.2 SC 1.4.11) |

## 2. Typography

- **Display (`Manrope`, Latin weights `500`, `600`):** Self-hosted via `@fontsource/manrope/latin-*.css`. Used for `h1`–`h4` and the `Black Carapace` wordmark with `-0.025em` to `-0.03em` tracking and `text-wrap: balance`.
- **Interface & Body (`Inter`, Latin weights `400`, `500`, `600`):** Self-hosted via `@fontsource/inter/latin-*.css`. Used for editorial prose (`65ch` max measure), eyebrows (`0.75rem`, `0.14em` tracking), buttons, forms, and `tabular-nums` sequences (`01`–`04`).

## 3. Layout & Anti-Template Discipline

- **Asymmetric Hero:** Desktop `5/7` editorial split keeps the headline, dual CTAs, unobstructed dusk gatehouse photograph, and operational caption cleanly above the fold at `1440×900` and `390×844`.
- **Alternating Section Rhythm:** Homepage transitions `Black → Ivory → White → Ivory → Black → Ivory → White → Graphite → Black Footer` across 8 tight sections.
- **Structural Dividers over Card Walls:** Editorial lists rely on `1px` Stone dividers, 12-column splits, and a single `2×2` bordered capability grid rather than repetitive icon-card boxes.
- **Signature Product Previews:** Paired Guard handset + Supervisor Command perimeter map uses Black Carapace's Night-First product palette (`#0B0D0E`, `#14171A`, `#262B30`) and is explicitly labeled `Product preview` with fictional sample data and honest build stages.

## 4. Motion System (Pure CSS, Zero External Animation Runtime)

- **Curves:** `cubic-bezier(0.16, 1, 0.3, 1)` for entrances; `cubic-bezier(0.7, 0, 0.84, 0)` for exits.
- **Snappy & Fast-Closing:** Interactive hover/press states and arrow nudges resolve in `140ms`; mobile drawer enters in `220ms` (`transform-origin: top right`, backdrop scrim + background `inert`) and exits in `130ms`.
- **Signature Architectural Motion:** One-shot `850ms` SVG patrol-route trace inside the Supervisor Command perimeter map, plus shared-`IntersectionObserver` scroll reveals with full `prefers-reduced-motion` static fallbacks.

## 5. Photography Provenance

- All 6 editorial images in `public/images/*.webp` (1200–1600w desktop + 800w mobile variants) and `public/images/og-image.png` are **conceptual editorial visuals** created specifically for this pre-release marketing site to represent contemporary Nigerian residential estates and security operations respectfully.
- Replace with commissioned real-world photography prior to commercial launch. Do not represent conceptual imagery as live customer deployments or named personnel.
