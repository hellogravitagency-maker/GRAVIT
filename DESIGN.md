# Design System: GRAVIT | Digital Product Engineering Studio
**Project ID:** GRAVIT-main  
**Reference Document:** `src/index.css` & `AGENTS.md`

## 1. Design Philosophy
**Less decoration. More intention.**

GRAVIT operates at the intersection of editorial publishing, Apple clarity, Linear interface precision, and systems engineering. Every visual decision must be justified. If removing an element doesn't hurt the experience, it should be removed.

**Tone:** Product-Led Precision & Editorial Resonance.
- Primary: Structured / High Legibility
- Secondary: Technical / Utilitarian

**Differentiation Anchor:** "If screenshotted with the logo removed, a sophisticated product buyer would recognize it by its balanced typographic scale, structural border language, disciplined surface alternation, and refusal to decorate."

---

## 2. Color Palette & Surface Tokens

### Brand Foundations
* **Space (#0A0A0F) — `--gravit-space`:** Deep ground, dark mode foundation, primary dark surface.
* **Canvas (#E9E8E1) — `--gravit-canvas`:** Warm Studio Canvas, secondary neutral surface, editorial warmth.
* **Nova (#F8F8F0) — `--gravit-nova`:** Crisp Nova light ground, primary light mode surface.
* **Ember (#FF6A39) — `--gravit-ember`:** Sharp Ember accent: CTAs, active states, focus rings, status pings.

### Surface Alternation System
Sections alternate purposefully between surface classes:
- `.surface-nova`: Crisp light ground with calm clarity.
- `.surface-canvas`: Warm tactile paper tone for capabilities and structured cards.
- `.surface-space`: Technical obsidian tone for code windows, developer tools, and atelier CTAs.

**Ember Accent Rule:** Ember is an intentional accent—never apply it indiscriminately to every heading, border, and badge.

---

## 3. Typography Hierarchy

* **Primary Interface & Body (`--font-sans`):** **Geist** (optical sizing), with fallback to **Inter**. Configured with `text-wrap: balance` for headings and `text-wrap: pretty` for body paragraphs.
* **Editorial Accent (`--font-serif`):** **Instrument Serif** italic. Used selectively for single focal words (e.g. *"clarity"*, *"software precision"*). Never use for entire headlines.
* **Technical Metadata & Code (`--font-mono`):** **Space Mono**. Used for indices, status telemetry, technology tags, and SLA markers. Never for body paragraphs.

---

## 4. Component Rules

* **Buttons:** Solid rounded-full pills (`rounded-full`). `bg-primary text-background` for primary actions; `bg-[#FF6A39] text-white` for Ember CTAs; `border border-border text-primary` for secondary actions. Visible focus ring in Ember with 3px offset.
* **Cards & Bento Tiles:** Clean structural borders (`border border-border-subtle`), subtle radii (`rounded-2xl` to `rounded-[28px]`), restrained hover elevations without noisy drop shadows.
* **Navigation:** Floating pill (`Navbar.tsx`) with dynamic scroll-direction visibility (hides on scroll down past 150px, reveals on scroll up) and accessible mobile drawer with body scroll locking.
* **Badges:** Standardized status indicators (`src/components/ui/Badge.tsx`) with animated radar pings for live deployments.

---

## 5. Motion Philosophy

* **Lenis Smooth Scroll:** Synchronized with the GSAP ticker for 60fps momentum scrolling on desktop.
* **GSAP SplitText:** Masked line-rises on headings; scrubbed word lighting in the manifesto section.
* **Motion Guardrail:** All heavy pins and parallax scrolls are restricted to desktop (`≥768px`) and strictly respect `prefers-reduced-motion`.
* **Side-Card Optimization:** In the 3D Hero Carousel, only the centered card animates; side cards pause CSS keyframes and desaturate (`grayscale(1) brightness(0.7)`).

---

## 6. Copy Standards & Anti-Patterns

**Forbidden:**
- ❌ Automotive campaign imagery (e.g., Porsche GT3 RS) or irrelevant poster compositions.
- ❌ Unverified claims, fake metrics, or fabricated client testimonials.
- ❌ Dead links, inert cards, and fake buttons.
- ❌ Clichéd buzzwords: "Transform your brand", "Innovative solutions", "Cutting-edge", "Seamless", "Leverage".

**Preferred Register:**
Short, declarative, specific, product-led. Write as if every word costs money.
