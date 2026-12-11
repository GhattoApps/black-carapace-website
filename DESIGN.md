# Black Carapace marketing design

The two applications share a brand and serve different audiences. The homepage introduces both products in a copy-led hero and then shows large handset previews. The download showcase pairs the handsets over an illustrative map. Each product page uses the name, shield and interface examples for that app. The presentation uses the existing quiet, high-contrast graphite, ivory and sage colors.

| Role | Color |
| --- | --- |
| Dark canvas | `#101311` |
| Dark secondary surface | `#1a201b` |
| Ivory editorial canvas | `#f5f5ef` |
| Sage accent and primary action on dark | `#b5cf84` |
| Ink on light surfaces | `#171c16` |
| Link and accent on light surfaces | `#2c4020` |

Self-hosted Manrope sets display headings and Inter sets body copy and controls. Large content blocks, alternating dark and light surfaces, and a limited number of aligned columns establish the layout. On mobile the content orders the two-app pitch before the previews, with business and early-access actions available together. Native disclosures support keyboard use for mobile navigation and FAQs. The header blends into each hero, then becomes a sticky pill against changing page backgrounds.

The six supplied assets are represented by cropped and compressed derivatives in `public/brand/`. The black app icon represents Black Carapace. The sage app icon represents Black Carapace Pro. The light and dark screenshots in each product family represent pre-release UI with sample data, including the example location and contact information shown in the originals. Existing estate and map photography are conceptual editorial imagery, with no implication of a customer installation.

The homepage uses responsive WebP handset images and lazy-loads the below-fold photos and map. Each hero uses the React Bits DotField pointer lens and a matching static field for touch, reduced motion, or unavailable WebGL. The download showcase starts inset, keeps widening as it enters the sticky viewport, and contracts before it leaves. The scroll effect runs on wide, tall, fine-pointer screens. While it fills the viewport the header recedes unless it holds keyboard focus. Touch and reduced-motion visitors get the same content in a static panel. Store badges show Unavailable until destinations can be confirmed.
