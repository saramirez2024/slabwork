# SlabWork Landing Page — Premium UI Upgrade Prompt
## Paste this entire prompt into a new Claude Code session opened inside the `slabwork-landing` folder.

---

## CONTEXT

I have a Next.js landing page for a local service called **SlabWork** — a web design agency that builds professional websites for Houston tradesmen (handymen, painters, plumbers, landscapers, contractors). The codebase is at the root of this folder. Run `npm run dev` to preview on `localhost:3000`.

The landing page is already structured with these sections:
`StickyNav → Hero → Problem → Features → CaseStudy → Contact → Pricing → HowItWorks → TargetAudience → FAQ → FinalCTA → Footer`

It currently looks functional but generic. I want you to upgrade it to feel **bold, professional, and growth-oriented** — think Stripe's authority, John Deere's trustworthiness, and a contractor's handshake. The vibe is: *proven growth for working professionals*. These are tradesmen who want more leads and more money — the design should feel like prosperity, not a construction site.

---

## BRAND IDENTITY TO IMPLEMENT

### Logo
Replace the plain "SLABWORK" text in `sticky-nav.tsx` and `footer.tsx` with a proper logo mark. Build it inline in JSX (no external image files needed). The logo should have:
- A small **upward-trending bar chart icon** with 3 bars ascending left to right, filled with an emerald→mint gradient (use SVG inline). Keep it simple and geometric — just clean rectangles with rounded tops.
- Next to it: the word **"SLAB"** in bold white uppercase (Bebas Neue via `font-heading`), immediately followed by **"WORK"** in an emerald→mint gradient (no space between them, as one wordmark).
- The logo should work at two sizes: `sm` (nav) and `lg` (footer). Accept a `size` prop defaulting to `"sm"`.
- Save as `src/components/ui/logo.tsx` and import it into `sticky-nav.tsx` and `footer.tsx`.

### Color Palette Extension
In `src/app/globals.css`, add these new CSS custom properties inside the `@theme inline` block:
- `--color-emerald-600: #059669`
- `--color-emerald-500: #10B981`
- `--color-emerald-400: #34D399`
- `--color-emerald-300: #6EE7B7`
- `--color-mint-400: #34D399`
- Brand gradient string (for reuse): `linear-gradient(135deg, #059669 0%, #10B981 50%, #34D399 100%)`

**Important:** The existing `--color-orange-accent` and `--color-yellow-accent` vars remain in the CSS (other components may reference them), but all visual accent usage shifts to the emerald system.

### CSS Utility Classes to Add (in globals.css)
**Important:** Before adding any class below, check if it already exists in `globals.css`. Any existing `tw-animate-css` utilities should not be duplicated or overridden. Only add what's genuinely new. In particular, check if `tw-animate-css` already defines a `fadeInUp` keyframe — if it does, use its class name instead of adding the custom one below.

Add these reusable classes:

```css
/* Industrial premium card — dark steel with emerald tint */
.card-industrial {
  background: rgba(36, 36, 36, 0.9);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(16, 185, 129, 0.15);
  border-radius: 12px;
}

/* Gradient border effect — emerald→mint growth accent */
.border-gradient {
  position: relative;
  border-radius: 12px;
}
.border-gradient::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: 12px;
  padding: 1.5px;
  background: linear-gradient(135deg, #059669, #10B981, #34D399);
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  pointer-events: none;
}

/* Gradient text — emerald→mint brand gradient */
.text-gradient {
  background: linear-gradient(135deg, #10B981 0%, #34D399 50%, #6EE7B7 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* Gradient button — emerald with growth-green glow */
.btn-gradient {
  background: linear-gradient(135deg, #059669 0%, #10B981 50%, #34D399 100%);
  background-size: 200% 200%;
  color: #FFFFFF;
  font-weight: 700;
  transition: all 0.3s ease;
  box-shadow: 0 4px 20px rgba(16, 185, 129, 0.3);
}
.btn-gradient:hover {
  background-position: right center;
  box-shadow: 0 6px 30px rgba(16, 185, 129, 0.5);
  transform: translateY(-2px);
}

/* Ambient glow effects */
.glow-emerald { box-shadow: 0 0 30px rgba(16, 185, 129, 0.25); }
.glow-brand { box-shadow: 0 0 40px rgba(16, 185, 129, 0.35), 0 0 80px rgba(52, 211, 153, 0.12); }

/* Ambient background blobs — growth green glow */
.bg-blob-emerald {
  position: absolute;
  width: 500px;
  height: 500px;
  background: radial-gradient(circle, rgba(16, 185, 129, 0.10) 0%, transparent 70%);
  border-radius: 50%;
  filter: blur(60px);
  pointer-events: none;
}
.bg-blob-mint {
  position: absolute;
  width: 350px;
  height: 350px;
  background: radial-gradient(circle, rgba(52, 211, 153, 0.08) 0%, transparent 70%);
  border-radius: 50%;
  filter: blur(80px);
  pointer-events: none;
}

/* Subtle blueprint grid overlay (professional motif) */
.blueprint-grid {
  background-image:
    linear-gradient(rgba(16, 185, 129, 0.04) 1px, transparent 1px),
    linear-gradient(90deg, rgba(16, 185, 129, 0.04) 1px, transparent 1px);
  background-size: 40px 40px;
}

/* Top-edge accent bar — clean growth stripe */
.accent-bar-top::before {
  content: '';
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 60px;
  height: 3px;
  background: linear-gradient(90deg, #059669, #34D399);
  border-radius: 2px;
}

/* Entrance animations — use unique names to avoid tw-animate-css conflicts */
@keyframes slabSlideUp {
  from { opacity: 0; transform: translateY(24px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes slabScaleIn {
  from { opacity: 0; transform: scale(0.95); }
  to { opacity: 1; transform: scale(1); }
}
@keyframes glow-pulse {
  0%, 100% { box-shadow: 0 0 20px rgba(16, 185, 129, 0.25); }
  50% { box-shadow: 0 0 35px rgba(16, 185, 129, 0.45); }
}
.animate-slide-up { animation: slabSlideUp 0.5s ease forwards; }
.animate-scale-in { animation: slabScaleIn 0.4s ease forwards; }
.animate-glow-pulse { animation: glow-pulse 3s ease-in-out infinite; }
.anim-delay-100 { animation-delay: 0.1s; }
.anim-delay-200 { animation-delay: 0.2s; }
.anim-delay-300 { animation-delay: 0.3s; }
.anim-delay-400 { animation-delay: 0.4s; }
.anim-delay-500 { animation-delay: 0.5s; }

/* Respect reduced motion for all custom animations */
@media (prefers-reduced-motion: reduce) {
  .animate-slide-up,
  .animate-scale-in,
  .animate-glow-pulse {
    animation: none !important;
  }
}
```

---

## SPECIFIC COMPONENT UPGRADES

### 1. `src/components/navigation/sticky-nav.tsx`
- Replace the plain "SLABWORK" text with the new `<Logo size="sm" />` component
- The nav already has a sticky/fixed position — keep that, but upgrade the bottom border from `border-concrete-gray` to a gradient: `style={{ borderImage: 'linear-gradient(90deg, transparent, #10B981, transparent) 1' }}`
- Change the "Get Free Mockup" CTA button from flat `bg-orange-accent` to `btn-gradient` class with `rounded-lg`
- Add a subtle glass effect: change the background from `bg-dark` to `bg-dark/90 backdrop-blur-md`

### 2. `src/components/sections/hero.tsx`
- Add two ambient background blobs (absolutely positioned, behind content, `aria-hidden`): one `bg-blob-emerald` top-left offset, one `bg-blob-mint` bottom-right. The section already has `relative overflow-hidden` — keep it.
- The badge ("Built for the trades"): it currently has a solid `bg-orange-accent text-dark` background. **Change it** to `bg-emerald-500/10 text-emerald-400` and wrap in `border-gradient` for a glowing emerald border pill. Keep the Wrench icon.
- Apply `text-gradient` class to the accented text in the h1 — replace `text-orange-accent` with `text-gradient`
- Change the primary CTA button ("Get Your Free Mockup") from flat `bg-orange-accent` to `btn-gradient` class
- Change the secondary/outline CTA ("See Our Work") to: `border border-emerald-500/40 text-emerald-400 hover:bg-emerald-500/10`
- The trust strip items (Houston-Based, Bilingual, etc.): wrap each item in a subtle `card-industrial` with small padding to make them feel like stamped badges rather than plain text

### 3. `src/components/sections/problem.tsx`
- Read this file first. Each problem card currently has `bg-dark` with `border-concrete-gray`.
- Upgrade each card to use `card-industrial` class
- The hover effect already transitions to orange border + glow — update the hover to use emerald: `hover:border-emerald-500/50` and `glow-brand` instead of the orange glow
- Add the `accent-bar-top` class to each card (position: relative is needed) so each card gets a small emerald gradient bar at the top
- The Lucide icons: change from orange to emerald (`text-emerald-500`), and wrap each in a `w-10 h-10 rounded-lg flex items-center justify-center` div with `bg-gradient-to-br from-emerald-500/20 to-emerald-300/20`

### 4. `src/components/sections/features.tsx`
- Read this file first. Same pattern as problem cards.
- Upgrade each feature card to `card-industrial` class
- Add `accent-bar-top` to each card (with position relative)
- Wrap each Lucide icon in the emerald gradient background div (same as problem.tsx), change icon color from orange to `text-emerald-500`
- Keep existing hover effects and Framer Motion animations

### 5. `src/components/sections/case-study.tsx`
- Read this file first. This is a testimonial/proof section with a left image placeholder and right content.
- Wrap the entire section content (the `max-w-6xl` container) in a `border-gradient` container for emphasis
- The left image placeholder (currently `bg-concrete-gray`): add `glow-emerald` shadow and `border border-emerald-500/30`
- The client name (currently `text-orange-accent`): apply `text-gradient` class
- The 3 metrics (Leads, ROI, Bookings): wrap each metric `<p>` in a small `card-industrial` with `p-3 rounded-lg`, and make the bold label use `text-gradient`
- CTA button ("Get the Same Results"): change from `bg-orange-accent` to `btn-gradient`

### 6. `src/components/sections/pricing.tsx`
- Read this file first. The **Professional tier** is the visually prominent one (`md:scale-105`, orange border). Keep it featured and upgrade:
  - Wrap it in `border-gradient` class for a glowing gradient border (replaces the current solid orange border)
  - Add `glow-brand` shadow
  - The "Most Popular" badge: apply `btn-gradient` background
  - Add `animate-glow-pulse` to the card for a subtle pulsing glow
- The Starter and Enterprise cards: use `card-industrial`
- CTA buttons in all tiers: use `btn-gradient`
- Check icons next to features: change from orange to emerald, and wrap each in a tiny `w-5 h-5 rounded-full bg-gradient-to-br from-emerald-500/20 to-emerald-300/20 flex items-center justify-center` circle

### 7. `src/components/sections/how-it-works.tsx`
- Read this file first. This is a 4-step timeline with animated connecting lines.
- Upgrade the icon circles: replace the current `border-2 border-orange-accent` with `border-gradient` class (or apply `btn-gradient` as a background to the circle for a filled gradient look)
- The day labels (Day 1, Day 2-3, etc.): apply `text-gradient` class
- The connecting line: if it's currently a solid color, change it to use `style={{ background: 'linear-gradient(90deg, #059669, #34D399)' }}` for horizontal, or the vertical equivalent
- Each step description area: wrap in `card-industrial` with small padding

### 8. `src/components/sections/contact.tsx`
- Read this file first. This is the contact form.
- Wrap the entire form in a `border-gradient card-industrial` container with generous padding
- Form inputs: on focus, the ring/border should transition to emerald — change from `ring-orange-accent` to `ring-emerald-500/50`
- The submit button: upgrade from flat `bg-orange-accent` to `btn-gradient`
- The WhatsApp/phone links at the bottom: apply `text-gradient` class instead of flat `text-orange-accent`

### 9. `src/components/sections/target-audience.tsx`
- Read this file first. 5 trade-type cards in a responsive grid.
- Upgrade each card to `card-industrial` class
- Wrap each Lucide icon in the emerald gradient background div (same pattern as problem/features), change icon color to `text-emerald-500`
- The hover effect (border transitions to orange): change to `hover:border-emerald-500/50` with `glow-emerald` on hover

### 10. `src/components/sections/final-cta.tsx`
- Read this file first. This is the bottom CTA — make it the boldest section:
  - Add `bg-blob-emerald` and `bg-blob-mint` behind the content (absolutely positioned, `aria-hidden`)
  - Wrap the content in `border-gradient card-industrial` with extra padding (`p-12 md:p-16`)
  - The headline: apply `text-gradient` to the key phrase
  - CTA button: `btn-gradient` with larger padding (`px-10 py-4 text-lg`) and `animate-glow-pulse`
  - Phone/WhatsApp links: apply `text-gradient`

### 11. `src/components/footer.tsx`
- Read this file first. Replace plain "SLABWORK" text with `<Logo size="lg" />`
- Upgrade the top border from `border-concrete-gray` to a gradient `<hr>` with `style={{ background: 'linear-gradient(90deg, transparent, #10B981, transparent)', height: '2px', border: 'none' }}`
- The phone and email text: apply `text-gradient` on hover or as a permanent treatment for the contact info

---

## SECTIONS TO LEAVE AS-IS
The following sections exist but are **not part of this upgrade pass**. Do not modify them:
- `src/components/sections/faq.tsx`

---

## WHAT NOT TO CHANGE
- Do NOT change any section's copy/text content
- Do NOT change page structure or section order
- Do NOT change any routing, form submission logic, or API calls
- Do NOT change `src/app/layout.tsx` font imports
- Do NOT break the Framer Motion animations — work with them, not against them. The staggered children patterns and scroll-triggered reveals should remain intact.
- Do NOT change `package.json` or install new packages — use only what's already installed
- Do NOT duplicate existing CSS — check for any existing animation utilities from `tw-animate-css` before adding similar ones
- Do NOT remove the existing `--color-orange-accent` or `--color-yellow-accent` CSS vars (they may be referenced elsewhere) — just stop using them for visual accents

---

## DESIGN PRINCIPLES TO FOLLOW
- **Dark professional**: Background stays `--color-dark` (#1A1A1A). Cards are `card-industrial` with subtle emerald warmth.
- **Gradient accent system**: Emerald (#059669) → Green (#10B981) → Mint (#34D399). Used on: logo, CTAs, borders, text highlights, icon backgrounds, badges. Think growth, money, and prosperity — not neon or "techy."
- **Glow sparingly**: Only on the most important elements (hero badge, featured pricing card, final CTA, case study wrapper). The glow should feel like understated confidence, not a nightclub.
- **Typography hierarchy**: Headlines use `font-heading` (Bebas Neue) in uppercase. Key phrases get `text-gradient`. Body copy stays `text-text-secondary` (#B0B0B0).
- **Professional motifs**: The `accent-bar-top` on cards adds a subtle emerald stripe. The `blueprint-grid` utility is available for subtle background texture on one section max (e.g., hero or pricing). Keep it tasteful.
- **Consistent border radius**: Cards use `rounded-xl` (12px) — slightly tighter than SaaS sites, more grounded. Buttons use `rounded-lg` (8px). Badges use `rounded-full`.
- **Mobile-first**: This audience checks sites on their phone between jobs. Every upgrade must look great at mobile widths first.

---

## HOW TO WORK
1. Read each file before editing it — don't assume structure
2. Work section by section, starting with: `globals.css` → `logo.tsx` (new) → `sticky-nav.tsx` → `hero.tsx` → `problem.tsx` → `features.tsx` → `case-study.tsx` → `pricing.tsx` → `how-it-works.tsx` → `contact.tsx` → `target-audience.tsx` → `final-cta.tsx` → `footer.tsx`
3. After all changes, run `npm run build` to confirm zero TypeScript/build errors
4. Report which files were changed and what was done to each

---

*This prompt was adapted from the CoachMe premium upgrade system — tailored for SlabWork's trades audience with an emerald→mint growth-oriented gradient palette and professional design motifs.*
