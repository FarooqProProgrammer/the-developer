---
name: web-design-styles
description: Reference catalog of web design responsive types, structural layouts, and visual/aesthetic styles. Use when choosing a web design direction, generating distinct UI variants (prototype), or designing/critiquing a web interface.
---

# Web Design Styles & Layouts

Use this catalog to pick a coherent **Responsive Type + Structural Layout + Visual Aesthetic** before writing UI code or generating `prototype` variants.

## 1. Technical / Responsive Types

| Type | How it behaves | When to use |
|---|---|---|
| **Responsive** *(default)* | Fluid CSS Grid/Flexbox layouts that reflow automatically for any viewport | Nearly all modern web apps and sites |
| **Adaptive** | Distinct fixed layouts served per target breakpoint (mobile, tablet, desktop) | Complex legacy or device-specific experiences |
| **Fluid / Liquid** | Percentage-based widths that stretch/shrink proportionally with the window | Full-bleed dashboards or canvas tools |
| **Static** | Fixed pixel widths that do not adapt to screen size | Rarely appropriate; fixed-viewport embeds only |

## 2. Structural Layout Patterns

- **Hero-Centric:** Large above-the-fold visual/message + single primary CTA. *Best for:* SaaS, product launches, conversion landing pages.
- **F-Pattern:** Horizontal top bar + left-anchored scanning sweeps. *Best for:* blogs, documentation, content-heavy pages.
- **Z-Pattern:** Top-left → top-right → diagonal → bottom-right CTA. *Best for:* simple marketing/landing pages.
- **Card / Grid:** Modular cards in a responsive grid, each an entry point. *Best for:* e-commerce, directories, portfolios, dashboards.
- **Bento Grid:** Asymmetric, bite-sized modular tiles in a tight grid. *Best for:* feature showcases, product overviews, modern SaaS.
- **Split-Screen:** Vertical 50/50 split contrasting two options or pairing media with a form. *Best for:* dual product lines, auth/onboarding, comparisons.
- **Single-Page (One-Page):** Entire site on one scrolling page with anchor links. *Best for:* portfolios, events, focused launches.
- **Editorial / Multi-Column:** Newspaper/magazine-inspired columns with strong typographic hierarchy. *Best for:* publishing, long-form content, luxury brands.

## 3. Visual / Aesthetic Styles

### Clean & Structural
- **Minimalism:** Generous whitespace, restrained palette, essential elements only. *Best for:* SaaS, tech startups, luxury, portfolios.
- **Swiss Style (International Typographic):** Strict mathematical grids, clean sans-serif type, purposeful asymmetry. *Best for:* design studios, technical products, editorial apps.
- **Editorial:** Dramatic serif/sans pairings, print-inspired hierarchy, storytelling focus. *Best for:* media, fashion, lifestyle, case studies.
- **Flat & Material Design:** Crisp 2D surfaces (Flat) or subtle elevation shadows and motion physics (Material). *Best for:* productivity apps, SaaS, utility tools.
- **Bento UI:** Clean rounded containers, tight spacing, scannable micro-cards. *Best for:* developer tools, AI products, feature summaries.

### Bold & Disruptive
- **Brutalism:** Raw, unpolished, high-contrast HTML/grid aesthetic breaking conventional polish. *Best for:* experimental portfolios, art/culture, indie tools.
- **Neo-Brutalism:** Bold primary/neon colors, thick dark borders, hard offset shadows, sharp typography. *Best for:* creative agencies, modern dev tools, youth brands.
- **Maximalism:** Dense layering, vibrant palettes, rich textures, high visual energy. *Best for:* entertainment, music, events, fashion.
- **Y2K / Cybercore:** Late-90s/early-2000s chrome, pixel motifs, gradients, retro-futurism. *Best for:* gaming, music, streetwear, creative drops.

### Dimensional & Surface-Based
- **Glassmorphism:** Translucent frosted-glass panels (`backdrop-filter: blur`) over vibrant gradients. *Best for:* overlays, modern dashboards, OS-like UIs.
- **Neumorphism (Soft UI):** Soft extruded/inset shadows matching the background surface. *Best for:* subtle controls/widgets *(use sparingly—watch contrast)*.
- **Claymorphism:** Soft, puffy 3D-like surfaces with inner/outer shadows. *Best for:* playful apps, onboarding, illustrations.
- **Immersive 3D / Motion:** Interactive 3D scenes (WebGL/Three.js), scroll choreography, depth. *Best for:* flagship launches, storytelling, interactive showcases.

### Artistic, Organic & Retro
- **Retro / Vintage:** Era-specific palettes and type (70s earthy/groovy, 80s synthwave, 90s zine). *Best for:* hospitality, apparel, music, indie brands.
- **Hand-Drawn / Scrapbook:** Sketches, doodles, paper cutouts, handwritten accents. *Best for:* community projects, education, human-centered brands.
- **Wabi-Sabi:** Natural textures, muted earthy tones, calm asymmetry. *Best for:* wellness, craft, architecture, slow-living brands.
- **Ethereal / Surreal:** Dreamy lighting, soft blur, atmospheric photography. *Best for:* art, editorial campaigns, avant-garde brands.

## 4. Choosing & Guardrails

1. **Pick one primary aesthetic** (and at most one subtle secondary influence) so the UI stays cohesive.
2. **Match structure to content:** Pair the aesthetic with a layout that fits the user's actual task (e.g., Bento Grid + Minimalism for a SaaS overview; Editorial + F-Pattern for docs/articles).
3. **Check accessibility:** Glassmorphism, Neumorphism, and Neo-Brutalism easily fail contrast or focus-ring checks—verify with `design-accessibility-review`.
4. **Explore with `prototype`:** When comparing directions, generate 2–3 structurally different layouts/styles rather than color-only tweaks.
