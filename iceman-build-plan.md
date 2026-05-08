# Iceman Countdown — AI Build Prompt & Pipeline Plan

> Paste the contents of `iceman-design-spec.md` wherever you see `{{DESIGN_SPEC}}` below.
> Use this document as your master prompt for Codex, Claude Code, or any agentic coding tool.

---

## Master Prompt (copy → paste into Codex / Claude Code)

```
You are a senior frontend engineer. Your task is to build a production-ready,
single-page countdown website for Drake's album "Iceman" (release: May 15, 2026).

The visual design is fully specified in the attached design schema:

---
{{DESIGN_SPEC}}
---

Follow the pipeline plan below exactly. Work through each phase in order.
Do not skip ahead. After completing each phase, output a brief summary of
what was created before moving to the next.

CONSTRAINTS:
- Vanilla HTML/CSS/JS only (no frameworks unless Phase 5 opts in)
- Zero external JS dependencies — the countdown must run on native JS
- Only two Google Fonts: Black Han Sans, Share Tech Mono
- The frost corner SVG must be reused via a <template> tag, not copy-pasted 4x
- All CSS must use the custom properties (--ice-*) defined in the design spec
- The page must hit 100 Lighthouse performance on mobile
- The site must work with JS disabled (show the release date string as fallback)

OUTPUT FORMAT:
- One file per phase unless instructed otherwise
- Name files exactly as specified in each phase
- End every file with a comment: /* Phase N complete */
```

---

## Pipeline Plan

### Phase 0 — Project Scaffold

**Goal:** Establish folder structure and base files before writing any visual code.

```
iceman/
├── index.html
├── styles/
│   ├── tokens.css        # all --ice-* custom properties
│   ├── base.css          # reset, body, .ice-page layout
│   ├── typography.css    # font imports, .ice-heading, .label-small
│   ├── effects.css       # scanlines, grid overlay, frost corners
│   ├── timer.css         # .timer-wrap, .timer-block, .timer-num, .timer-sep
│   └── badges.css        # .date-badge, .label-small variants
├── scripts/
│   └── countdown.js      # pure countdown logic, no DOM deps at top level
├── assets/
│   └── frost-corner.svg  # standalone SVG for corner ice effect
└── README.md
```

**Instructions for AI:**
1. Create every file listed above as empty stubs with a top comment describing its purpose.
2. In `index.html`, link all CSS files in order (tokens first, base second, rest alphabetical).
3. In `index.html`, defer `countdown.js` via `<script defer src="scripts/countdown.js">`.
4. Do not write any visual code yet.

---

### Phase 1 — Design Tokens

**File:** `styles/tokens.css`

**Goal:** Translate every value from the design spec into CSS custom properties on `:root`.

Required tokens to define:

```css
:root {
  /* colours */
  --ice-bg-light, --ice-bg-mid, --ice-bg-deep;
  --ice-stroke, --ice-text-primary, --ice-text-muted;
  --ice-surface, --ice-border;
  --ice-shadow, --ice-ghost;

  /* typography */
  --font-display: 'Black Han Sans', sans-serif;
  --font-mono: 'Share Tech Mono', monospace;

  /* spacing */
  --timer-gap: 10px;
  --section-gap: 2rem;
  --badge-radius: 20px;
  --block-radius: 8px;

  /* effects */
  --grid-size: 40px;
  --scanline-stripe: 4px;
  --frost-opacity: 0.25;
  --stroke-heading: 3px;
  --stroke-digit: 2px;
}
```

**Instructions for AI:**
- Populate every token with the exact hex / rgba values from the design spec.
- Add a comment group header above each section (colours, typography, spacing, effects).
- Do not add any selectors or rules — tokens only.

---

### Phase 2 — Base Layout & Background

**Files:** `styles/base.css`, `styles/effects.css`

**Goal:** Build the full-page ice background with grid and scanline overlays.

`base.css` must produce:
- `* { box-sizing: border-box; margin: 0; padding: 0; }` reset
- `body` with `min-height: 100vh`, `overflow-x: hidden`
- `.ice-page`: centred flex column, `min-height: 100vh`, gradient background using `--ice-bg-*` tokens, `position: relative`, `overflow: hidden`

`effects.css` must produce:
- `.ice-page::before` — grid overlay using `repeating-linear-gradient`, size from `--grid-size`
- `.scanlines` — absolute fill, scanline stripe using `--scanline-stripe`
- `.frost-corner` — `position: absolute`, `width/height: 120px`, `opacity: var(--frost-opacity)`, `pointer-events: none`
- Corner position variants: `.frost-corner.tl`, `.tr`, `.bl`, `.br` with correct transforms

**Instructions for AI:**
- No hardcoded colour values — reference tokens only.
- The grid and scanlines must stack correctly (z-index: 0 grid, z-index: 1 scanlines, z-index: 2 content).

---

### Phase 3 — Typography & Text Effects

**File:** `styles/typography.css`

**Goal:** Implement the hollow outlined text effect and all label styles.

Must implement:
- `@import` for both Google Fonts
- `.ice-heading` — hollow text via `color: transparent`, `-webkit-text-stroke`, `text-shadow` using tokens, responsive `font-size: clamp(52px, 12vw, 80px)`
- `.ice-heading::after` — ghost offset duplicate, reads text from `data-text` attribute via `content: attr(data-text)`
- `.label-small` — mono font, uppercase, `letter-spacing: 0.35em`, `color: var(--ice-text-muted)`
- `.timer-unit` — mono font, `font-size: 9px`, `letter-spacing: 0.2em`, muted colour, `opacity: 0.75`

**Instructions for AI:**
- The `::after` ghost must be `position: absolute` — add `position: relative` to `.ice-heading`.
- Ensure `-webkit-text-stroke` fallback: wrap in `@supports (-webkit-text-stroke: 1px black)` and provide a solid fallback colour outside it.

---

### Phase 4 — Timer Component

**Files:** `styles/timer.css`, `scripts/countdown.js`

**Goal:** Build the visual timer blocks and the live countdown logic.

`timer.css` must produce:
- `.timer-wrap` — `display: flex`, `align-items: flex-end`, `gap: var(--timer-gap)`
- `.timer-block` — flex column, `align-items: center`, `gap: 4px`
- `.timer-num` — hollow digit style, frosted glass surface (`background: var(--ice-surface)`, `border: 1.5px solid var(--ice-border)`), `border-radius: var(--block-radius)`, `padding: 6px 12px`, `min-width: 2ch`
- `.timer-sep` — display font, large, muted blue, `margin-bottom: 22px` for baseline alignment

`countdown.js` must:
```js
// 1. Define RELEASE_DATE as a const
// 2. Export a pad(n) pure function
// 3. Export a getRemainingTime() pure function that returns { days, hours, mins, secs }
// 4. Define updateDOM() that writes to #t-days, #t-hrs, #t-min, #t-sec
// 5. On DOMContentLoaded: call updateDOM() once, then setInterval(updateDOM, 1000)
// 6. If diff <= 0: replace timer markup with a <p class="label-small">Out now</p>
```

**Instructions for AI:**
- `getRemainingTime` must be a pure function (no DOM access) so it can be unit tested.
- Use `const RELEASE_DATE = new Date('2026-05-15T00:00:00')` — no magic strings elsewhere.
- The interval must be cleared if diff reaches 0 to avoid memory leak.

---

### Phase 5 — HTML Assembly

**File:** `index.html`

**Goal:** Wire all components into the final page with correct semantics and accessibility.

Required structure:
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Countdown to Drake's Iceman — May 15, 2026">
  <title>ICEMAN — Drake</title>
  <!-- CSS links in token → base → typography → effects → timer → badges order -->

  <!-- OG / social meta -->
  <meta property="og:title" content="ICEMAN — Drake">
  <meta property="og:description" content="Dropping May 15, 2026">
  <meta property="og:image" content="assets/og-card.png">  <!-- placeholder -->
  <meta name="theme-color" content="#b8e4f9">
</head>
<body>
  <main class="ice-page">
    <div class="scanlines" aria-hidden="true"></div>

    <!-- frost corners via <template> reuse -->
    <template id="frost-svg">
      <!-- paste frost-corner SVG path data here once -->
    </template>
    <!-- JS will clone and position all 4 corners from the template -->

    <p class="label-small">OVO Sound · Republic Records</p>

    <h1 class="ice-heading" data-text="ICEMAN">ICEMAN</h1>
    <p class="label-small" style="letter-spacing:0.25em; margin-top:0.4rem">
      Drake — Album IX
    </p>

    <p class="label-small" style="margin-top:var(--section-gap)">
      Time left to Iceman
    </p>

    <div class="timer-wrap" role="timer" aria-label="Countdown to Iceman release">
      <div class="timer-block">
        <div class="timer-num" id="t-days">07</div>
        <div class="timer-unit">Days</div>
      </div>
      <span class="timer-sep" aria-hidden="true">:</span>
      <div class="timer-block">
        <div class="timer-num" id="t-hrs">00</div>
        <div class="timer-unit">Hours</div>
      </div>
      <span class="timer-sep" aria-hidden="true">:</span>
      <div class="timer-block">
        <div class="timer-num" id="t-min">00</div>
        <div class="timer-unit">Mins</div>
      </div>
      <span class="timer-sep" aria-hidden="true">:</span>
      <div class="timer-block">
        <div class="timer-num" id="t-sec">00</div>
        <div class="timer-unit">Secs</div>
      </div>
    </div>

    <div class="date-badge" style="margin-top:var(--section-gap)">
      May 15 · 2026
    </div>

    <!-- no-JS fallback -->
    <noscript>
      <p class="label-small" style="margin-top:1rem">Dropping May 15, 2026</p>
    </noscript>
  </main>

  <script defer src="scripts/countdown.js"></script>
  <script>
    // Clone frost corners from template
    const tpl = document.getElementById('frost-svg');
    const page = document.querySelector('.ice-page');
    const positions = ['tl','tr','bl','br'];
    positions.forEach(pos => {
      const clone = tpl.content.cloneNode(true);
      const svg = clone.querySelector('svg');
      svg.classList.add('frost-corner', pos);
      svg.setAttribute('aria-hidden', 'true');
      page.prepend(clone);
    });
  </script>
</body>
</html>
```

---

### Phase 6 — Polish & Responsive

**Goal:** Ensure the site works across all breakpoints and handles edge cases.

**Instructions for AI:**

Mobile (< 480px):
```css
@media (max-width: 480px) {
  .timer-wrap { gap: 6px; }
  .timer-sep  { font-size: 28px; margin-bottom: 18px; }
  .frost-corner { width: 80px; height: 80px; }
}
```

Animation — add a subtle pulse to `.timer-num` on each tick:
```css
@keyframes ice-tick {
  0%   { transform: scale(1); }
  50%  { transform: scale(1.04); }
  100% { transform: scale(1); }
}
.timer-num.ticked {
  animation: ice-tick 0.2s ease-out;
}
```
In `countdown.js`, add/remove the `.ticked` class on each `updateDOM()` call.

Post-release state — when `diff <= 0`, replace the entire timer section with:
```html
<p class="ice-heading" data-text="OUT NOW" style="font-size: clamp(36px,10vw,64px)">
  OUT NOW
</p>
```

---

### Phase 7 — QA Checklist

Before shipping, the AI must verify each item and output a checklist in the terminal:

```
[ ] All CSS custom properties resolve (no undefined var() fallbacks)
[ ] Page renders with JS disabled (noscript fallback visible)
[ ] Countdown reaches 0 cleanly — no negative numbers, interval cleared
[ ] frost corners appear in all 4 corners at correct orientations
[ ] -webkit-text-stroke fallback present for non-WebKit browsers
[ ] <template> clone script runs before countdown.js touches the DOM
[ ] Lighthouse mobile performance >= 95
[ ] No layout shift (CLS = 0) — font-display: swap on Google Fonts import
[ ] og:image placeholder replaced or removed
[ ] README.md documents how to update RELEASE_DATE
```

---

## Quick Reference — File × Phase Map

| File | Phase |
|---|---|
| `styles/tokens.css` | 1 |
| `styles/base.css` | 2 |
| `styles/effects.css` | 2 |
| `styles/typography.css` | 3 |
| `styles/timer.css` | 4 |
| `scripts/countdown.js` | 4 |
| `styles/badges.css` | 5 |
| `index.html` | 5 |
| Responsive + animation | 6 |
| QA | 7 |

---

## Notes for the AI Agent

- Work **one phase at a time**. Do not generate Phase 3 code while writing Phase 1.
- If a value is ambiguous, prefer the design spec over your own judgment.
- Every colour, size, and spacing value must trace back to a `--ice-*` token — no magic numbers in component files.
- The frost corner `<template>` pattern is intentional — do not inline 4 copies of the SVG.
- `countdown.js` must export pure functions even if the page doesn't use ES modules — wrap them so they can be tested in isolation.
