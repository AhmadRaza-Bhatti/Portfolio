# AGENTS
- Portfolio is one scrolling page in src/routes/index.tsx with in-page anchors — user asked for a single scroll-effect site.
- Animations use motion + lenis smooth scroll; frontend only, no backend.
- Reusable pointer interactions live in portfolio-hover with Motion springs and semantic CSS effects; gate pointer motion for touch and reduced-motion preferences to keep interaction accessible.
- Portrait pixelation uses a local canvas overlay sampling the original image, preserving the source photo and scroll transforms.
