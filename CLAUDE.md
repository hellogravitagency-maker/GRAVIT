# GRAVIT — Project Guidelines & Architecture

## Brand Identity & Positioning
- **Studio Name**: GRAVIT
- **Positioning**: Independent Digital Product Engineering Studio
- **Tagline**: We build what others imagine.
- **Dual Track Architecture**:
  1. **Client Engineering**: High-performance websites, web/mobile applications, software & SaaS products, AI & automation systems, product design, and interactive experiences.
  2. **Studio-Built Technology**: GRAVIT-owned applications, open-source developer tools, standalone browser demos across industries, and experimental games.
  *Always clearly distinguish client work, studio-owned products, open-source repositories, and interactive concept prototypes.*

---

## Approved Design System & Brand Tokens

### 1. Palette (Apple-neutral, adopted 2026-11-17)
```css
:root {
  --app-background: #FFFFFF;  /* light ground (dark: #000000) */
  --app-surface:    #F5F5F7;  /* tiles, canvas sections (dark: #161617) */
  --app-text-primary:   #1D1D1F; /* ink (dark: #F5F5F7) */
  --app-text-secondary: #6E6E73; /* (dark: #A1A1A6) */
  --app-accent: var(ink);     /* accents follow the ink — neutral */
  --app-link:   #0066CC;      /* inline text links only (dark: #2997FF) */
  --gravit-ember: #FF6A39;    /* tiny signal ONLY: focus rings, live/status dots, selection */
}
```
- **Rule**: Neutral grounds carry the design. Ember never fills buttons, headings or large areas.
- **Surfaces**: `.surface-nova` (background), `.surface-canvas` (#F5F5F7), `.surface-space` (black). Semantic colours are `@theme inline`, so every utility inside a `.surface-*` section recolours automatically — wrap hardcoded dark sections in `.surface-space` instead of using raw hex.
- Tokens live in `src/index.css`; use `text-primary/secondary/muted`, `bg-surface`, `text-accent`, `bg-ember` (dots only), `text-link`.

### 2. Typography
- **System stack**: SF Pro on Apple devices, Inter (Google Fonts) elsewhere. Geist, Instrument Serif and Space Mono are retired; `font-serif`/`.font-editorial` now render as the sans (no italics).
- **Scale classes**: `.display-hero`, `.display-section`, `.text-lead`, `.eyebrow` (sentence-case, semibold — no mono caps).
- **Tracking is size-specific**: large display tightens (-0.03em), body stays near 0 (-0.011em). Headings are semibold, body regular — never `font-light`.
- Emphasis = tone, not italics: second clause in `text-secondary` ("We build what / others imagine.").

### 3. Visual Language & Principles
- **References**: Apple clarity, Linear interface precision, Stripe structured storytelling.
- **Aesthetic**: Structured, editorial, precise, product-led, and technical.
- **Cards & Surfaces**: Apple tiles — flat `bg-surface`, no border, radius 22–28px, hover darkens one step, press scales 0.99. No hover lift, no glow.
- **Buttons**: `.btn-pill-primary` (ink pill, 17px, 44px min), `.btn-pill-secondary`, `.link-chevron` ("Learn more ›" in link blue). Press feedback on `:active`, 100ms.
- **Motion**: calm fades; scroll storytelling = pinned stage + steps (`ProcessSection`, hero pin in `PageTransition`). Interruptible; full `prefers-reduced-motion` fallback.
- **Chrome**: original floating pill nav restored (`Navbar.tsx`: rounded-full glass pill, centred link pill with Ember active dot, hide-on-scroll-down, floating card menu on phones at z 1000–1002 above `MobileActionBar`). Nav links: Home, Work, Services, Products, About (INEX only in footer/Home). Footer: original liquid-glass footer restored; newsletter posts to Web3Forms (`VITE_WEB3FORMS_ACCESS_KEY`), shows a WhatsApp fallback if the key is missing or the request fails. Sticky sub-navs sit at `top-[72px] sm:top-[84px]` under the pill.
- **Grid**: 12-column responsive layout, `max-w-[1400px]`, consistent section rhythm.

### 4. Strictly Forbidden (Anti-Patterns)
- ❌ Poster-style hero compositions, automotive campaign imagery (e.g. Porsche GT3 RS).
- ❌ Oversized all-caps display headlines dominating entire screens.
- ❌ Mono uppercase labels, italic serif accents, Ember-filled CTAs (retired in the Apple-neutral system).
- ❌ Gratuitous 3D meshes, WebGL canvas particles, neon glows, and excessive glassmorphism.
- ❌ Stock photography that fails to explain software or engineering capability.
- ❌ Fabricated clients, fake testimonials, unverified growth metrics, or fictional case studies.
- ❌ Dead links, inert cards, and fake buttons.

### 5. Mobile-first (India) rules
- Most visitors are on phones over 4G: phones get no GSAP/Lenis (`PageTransition` lazy-loads GSAP only at ≥768px with motion allowed).
- Home order (8 sections): HeroFilm → DeviceHero ("Sites we've built", manual chips) → WorkShowcase (desktop, lazy) / MobileWork (phone) → WhatWeDo ("What we build": Websites, Interface design, AI automation, SaaS and web apps, each with a real visual) → ProcessSection (plain list, no rail/counters) → INEX band → FAQ → CtaPanel. Not on Home any more: TrustedBy, FilmStory, IndustryStrip (still on /work), ServiceSpotlight, ProductsTeaser, old SelectedWork/CreativePartner/Service*/Manifesto/Capabilities.
- Previously: desktop-only + `React.lazy` on Home: ProductShowcase, SelectedWork, CreativePartner, Service*, Manifesto. Phones get `home/MobileSections.tsx` instead: `MobileHeroShot` (live client site), `MobileWork` (3 real clients, then concept demos as a swipe row), `MobileInexCard`, plus `Capabilities`, `ProductsTeaser`, compact `ProcessSection` rows.
- Portfolio data lives in `src/config/work.ts` (shared by desktop and phone). Phone cards never show the client metrics.
- Images on phones: use the `-300w/-400w/-600w.webp` variants (concept thumbs `*_preview-400w.webp`, `inex-logo.webp`).
- `/inex` on phones: case studies swipe, deliverable lists, filter pills and the partnership block hidden.
- Contact is WhatsApp-first: `MobileActionBar` (WhatsApp + Call) on phones; the floating chat bubble is desktop-only.
- ₹ figures only from real data (hero "Sprint MVPs from ₹1.5 lakh" = lowest budget band in `ContactForm`).

- Theme: light is the default (`index.html` inline script adds `.dark` only if `localStorage.theme === 'dark'`). `history.scrollRestoration = 'manual'` so pages open at the top. Never use `scrollIntoView` for in-section UI (it scrolls the page); scroll the row container instead.

### 6. Products (studio-built)
- Data in `src/config/products.ts`; pages `/products`, `/products/:slug` (X-Notch, X-Dock — Windows, **in development**).
- No store links, prices or download numbers until real. CTA = "Notify me on WhatsApp". Mocks are CSS illustrations, labelled as such.

### 7. Featured services & motion system
- AI Automation + SaaS Development: data in `src/config/services.ts`, pages `/services/:slug` (`ai-automation`, `software-saas`) with a sticky Apple-style local nav, home bands via `home/ServiceSpotlight.tsx`. Only offers GRAVIT confirmed; only price shown is the real "Sprint MVPs from ₹1.5 lakh".
- Diagrams (`components/services/Diagrams.tsx`) are illustrations, CSS-animated, labelled as such.
- Scroll reveal: add `data-reveal` (+ `style={{'--i': n}}` to stagger). One global observer (`lib/useReveal.ts`), no GSAP; content stays visible without JS and under reduced motion. Do not put `data-reveal` on `.gsap-*` elements.
- Touch: `.tap` (press scale), `.swipe-fade` (edge fade on swipe rows).

### 8. Mockups & interaction kit
- Hero stage = `home/HeroFilm.tsx`: 16:9 brand film (`public/assets/film/gravit-hero-720.mp4` 1.9 MB desktop / `-480.mp4` 1.1 MB phones, chosen by width; `hero-poster.webp`). Muted autoplay (motion-allowed), pauses off-screen, Play/Pause + sound toggle; desktop GSAP pin grows it on scroll.
- `home/DeviceHero.tsx` (laptop + phone with real sites, chip auto-advance) is kept but no longer on Home.
- Screenshots in `public/assets/mockups/{slug}-{phone|desktop}.webp` are real captures; refresh with `scripts/capture-mockups.mjs` (needs headless Chrome on :9223 + dev server on :3001).
- Primitives in `components/ui/Interactive.tsx`: `PhoneFrame`, `LaptopFrame` (live-scroll), `Tilt`, `SwipeRow` (snap + dots + active slide), `Expandable` (tap to open).
- Concept-demo photos may be used decoratively (approved); `IndustryStrip` marquee uses the `-400w` versions.
- `/work` uses `WorkShowcase` (clients as laptop+phone rows, demos as `BrowserFrame` grid that scrolls on hover). `/services` tiles carry no SLA/latency/Lighthouse guarantees.

### 9. Brand film & kinetic motion
- The film plays in the hero (see §8). `home/FilmStory.tsx` (after Work) is now the kinetic statement only: "The internet evolved. Most websites didn't. So we rebuilt them." (per-word blur-in, `.kinetic-line/.kinetic-word`) + CTA.
- Motion borrowed from the film, kept neutral (no indigo glow, no italic serif): hero lines blur into focus (CSS on phones, GSAP `filter` on desktop); `.logo-ring` dotted ring around the logo in `CtaPanel`.
- Unused now: the vertical v2 film `gravit-beyond-websites-720.mp4` + `poster.webp` (kept in `public/assets/film/`).

### 10. Copy & anti-slop rules
- Plain, specific sentences. No em dashes in UI copy. No two-beat "X. Y." headlines with a grey second clause (exception: the hero tagline). Avoid filler: "end to end", "under one roof", "scale from day one", "seamless", "cutting-edge".
- No decorative visuals that don't show real work: no glow blobs, code-snippet tiles, abstract diagrams, icon rows. No fake-feeling UI: auto-advancing carousels, "01 / 07" counters, progress rails.
- Brand-film stills: `public/assets/film/still-ai-flow.webp` (workflow nodes only). Do NOT use film frames that show the "Pulse" dashboard (MRR ₹4.2L, real client names as paying customers) or the "Little Stars Academy · AI assistant" chat: they pair invented figures with real clients.

---

## Technology Stack & Conventions
- **Framework**: React 19 + React DOM 19
- **Build Tool**: Vite 6 (ESM)
- **Language**: TypeScript (`tsconfig.json` ES2022)
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`) + `@theme` tokens in `src/index.css`
- **Routing**: `react-router-dom` v7
- **Icons**: `lucide-react`
- **Backend / Integrations**: `@supabase/supabase-js`, Web3Forms API, WhatsApp direct link
- **State Management**: `zustand` (minimal, scroll and UI state)
- **Forms**: `react-hook-form` + `zod`

### Core Primitives (`src/components/ui/`)
- `Button`: Primary, Secondary, Outline, Ghost, Ember variants with accessible focus rings and loading states.
- `Badge`: Technical metadata, status pings (`live`, `beta`, `prototype`), ownership indicators (`client`, `product`, `opensource`).
- `Card`: Structured surface container (`default`, `canvas`, `space`, `interactive`).
- `SectionHeading`: Standardized eyebrow (Space Mono) + headline + optional Instrument Serif accent + subtitle.
- `Divider`: Minimal structural rule with optional mono label.
- `Input`, `Select`, `Textarea`: High-contrast, accessible form controls with explicit error and helper text.
- `Container`: Responsive max-width wrapper with unified padding.
- `ProjectCard`: Standard portfolio entry with ownership, status, tech tags, and UI screenshot.
- `ServiceCard`: Capability card with deliverables list and action link.
- `ProductPreviewCard`: Dedicated showcase card for studio-built software.

---

## Target Route Map
```text
/                         Homepage
/work                     Selected work / portfolio index
/work/:slug               Individual case study
/services                 Services overview
/services/websites        Websites & Web Experiences
/services/applications    Application Engineering
/services/software-saas   Software & SaaS Development
/services/ai-automation   AI & Automation
/services/product-design  Product Design & UX Engineering
/services/interactive     Interactive Experiences & Prototypes
/products                 GRAVIT-owned apps & products
/products/:slug           Product detail page
/open-source              Open-source repositories
/demos                    Interactive standalone browser demo catalogue
/demos/:domain/:slug      Demo detail & sandboxed iframe launch wrapper
/games                    Games & creative technology experiments
/studio                   About GRAVIT (Identity, philosophy, two-track model)
/process                  5-stage engineering workflow
/contact                  Project enquiry & scoping
/style-guide              Internal component & design system showcase
```

---

## Standard Commands
- `npm run dev`: Launch local development server on port 3000.
- `npm run build`: Production build to `dist/`.
- `npm run preview`: Preview production build locally.
- `npm run lint`: Run TypeScript type-check (`tsc --noEmit`).

---

## Quality Gates & Verification Checklist
Before completing any phase or submitting UI changes:
1. **Verification**: Run `npm run build` and ensure zero build errors.
2. **Accessibility**: Visible focus-visible rings (`#FF6A39`, the one place Ember always appears), WCAG AA contrast ratio (> 4.5:1), semantic landmark headings.
3. **Responsive**: Check layouts across 390px (mobile), 768px (tablet), and 1440px (desktop). Zero horizontal scroll overflow.
4. **Motion Safety**: Respect `prefers-reduced-motion` across all animations and transitions.
5. **Truthfulness**: Zero invented metrics, testimonials, or dead links.

## graphify

This project has a knowledge graph at graphify-out/ with god nodes, community structure, and cross-file relationships.

Rules:
- Start with graphify-out/MAP.md (compact ~700-token map: entry chain, hubs, communities to files, token workflow).
- For codebase questions, first run `graphify query "<question>"` when graphify-out/graph.json exists. Use `graphify path "<A>" "<B>"` for relationships and `graphify explain "<concept>"` for focused concepts. These return a scoped subgraph, usually much smaller than GRAPH_REPORT.md or raw grep output.
- If graphify-out/wiki/index.md exists, use it for broad navigation instead of raw source browsing.
- Read graphify-out/GRAPH_REPORT.md only for broad architecture review or when query/path/explain do not surface enough context.
- After modifying code, run `graphify update .` to keep the graph current (AST-only, no API cost).
