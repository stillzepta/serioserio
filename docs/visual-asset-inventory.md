# Serio Social visual asset inventory

## Photography

All photographic files below are local WebP derivatives of Unsplash stock photographs. They were downloaded on 2026-12-05 from the listed Unsplash image URLs with explicit crop dimensions and quality settings. The photographs are illustrative editorial imagery, not Serio Social staff, offices, client work, testimonials, or performance claims.

The images are covered by the [Unsplash License](https://unsplash.com/license). They are self-hosted to avoid external image requests at runtime. Unsplash attribution is not required by that license; source URLs are retained here for provenance.

| Local asset | Dimensions | Source |
| --- | ---: | --- |
| `public/images/serio/web-infrastructure.webp` | 1440 × 940 | [Unsplash photo 1498050108023-c5249f4df085](https://images.unsplash.com/photo-1498050108023-c5249f4df085) |
| `public/images/serio/nfc-touchpoint.webp` | 1440 × 940 | [Unsplash photo 1563013544-824ae1b704d3](https://images.unsplash.com/photo-1563013544-824ae1b704d3) |
| `public/images/serio/automation-workflow.webp` | 1440 × 940 | [Unsplash photo 1516321318423-f06f85e504b3](https://images.unsplash.com/photo-1516321318423-f06f85e504b3) |
| `public/images/serio/media-campaign.webp` | 1440 × 940 | [Unsplash photo 1460925895917-afdab827c52f](https://images.unsplash.com/photo-1460925895917-afdab827c52f) |
| `public/images/serio/social-content.webp` | 1440 × 940 | [Unsplash photo 1522542550221-31fd19575a2d](https://images.unsplash.com/photo-1522542550221-31fd19575a2d) |
| `public/images/serio/creator-portrait.webp` | 1440 × 940 | [Unsplash photo 1524504388940-b1c1722653e1](https://images.unsplash.com/photo-1524504388940-b1c1722653e1) |
| `public/images/serio/brand-studio.webp` | 1440 × 940 | [Unsplash photo 1544816155-12df9643f363](https://images.unsplash.com/photo-1544816155-12df9643f363) |
| `public/images/serio/physical-presence.webp` | 1440 × 940 | [Unsplash photo 1501339847302-ac426a4a7cbb](https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb) |
| `public/images/serio/local-discovery.webp` | 1440 × 940 | [Unsplash photo 1441986300917-64674bd600d8](https://images.unsplash.com/photo-1441986300917-64674bd600d8) |
| `public/images/serio/growth-dashboard.webp` | 1440 × 940 | [Unsplash photo 1551288049-bebda4e38f71](https://images.unsplash.com/photo-1551288049-bebda4e38f71) |
| `public/images/serio/restaurant-cafe.webp` | 1100 × 1400 | [Unsplash photo 1517248135467-4c7edcad34c4](https://images.unsplash.com/photo-1517248135467-4c7edcad34c4) |
| `public/images/serio/healthcare-wellness.webp` | 1100 × 1400 | [Unsplash photo 1576091160399-112ba8d25d1d](https://images.unsplash.com/photo-1576091160399-112ba8d25d1d) |
| `public/images/serio/education.webp` | 1100 × 1400 | [Unsplash photo 1509062522246-3755977927d7](https://images.unsplash.com/photo-1509062522246-3755977927d7) |
| `public/images/serio/real-estate.webp` | 1100 × 1400 | [Unsplash photo 1486406146926-c627a92ad1ab](https://images.unsplash.com/photo-1486406146926-c627a92ad1ab) |
| `public/images/serio/professional-services.webp` | 1100 × 1400 | [Unsplash photo 1521737711867-e3b97375f902](https://images.unsplash.com/photo-1521737711867-e3b97375f902) |
| `public/images/serio/snack-brand.webp` | 1600 × 1000 | [Unsplash photo 1547592180-85f173990554](https://images.unsplash.com/photo-1547592180-85f173990554) |
| `public/images/serio/local-business.webp` | 1600 × 1000 | [Unsplash photo 1559925393-8be0ec4767c8](https://images.unsplash.com/photo-1559925393-8be0ec4767c8) |

The source transforms use WebP (`fm=webp`), center/entropy crop (`fit=crop`), and quality 76. The largest local files are approximately 546 KB. Next Image serves responsive derivatives; hero, About, service hero, and article lead images are preloaded, while below-the-fold visuals remain lazy-loaded.
The previously listed `snack-brand.webp` stock photograph is no longer used as the snack-brand article cover; that story now uses the original packaging concept described below.

## Custom artwork

- `components/home/EcosystemDiagram.tsx` is an original, hand-authored SVG connecting technology, creativity, marketing, and intelligence around business growth.
- `components/home/ServiceVisual.tsx` and `components/home/service-visual.module.css` are original HTML/CSS concepts for responsive websites, NFC touchpoints, automation workflows, campaign placements, social publishing, creator briefs, brand packaging, local search, sample analytics, and FMCG packaging. The mockups are illustrative and do not represent client work or actual performance.
- `components/home/ServiceVisual.tsx` reuses the existing approved `public/tap/products/cafes.webp` NFC stand artwork without editing or copying the Tap asset.
- `components/home/HeroEcosystem.tsx` and `components/home/hero-ecosystem.module.css` arrange the original service concepts into a connected technology, branding, and marketing composition.
- `components/pages/AboutComposition.tsx` combines a local photograph with the custom ecosystem diagram.
- The snack-brand article cover is an original CSS packaging concept, not a photograph or client project.
- No AI-generated images were created: an image-generation tool was not available. No third-party image service is requested at runtime.
