# Iceman Countdown — Design Spec

> Visual language based on Drake's "What Did I Miss?" single aesthetic.
> Retro CRT / icy blue brutalism.

---

## Colour Palette

```css
/* Core */
--ice-bg-light:     #d6f0ff;
--ice-bg-mid:       #b8e4f9;
--ice-bg-deep:      #a8d8f0;

/* Text & strokes */
--ice-stroke:       rgba(30, 100, 180, 0.70);
--ice-text-primary: #1a5e96;
--ice-text-muted:   #2a7ab5;

/* Surfaces */
--ice-surface:      rgba(255, 255, 255, 0.18);
--ice-border:       rgba(150, 210, 255, 0.50);

/* Shadows / glows */
--ice-shadow:       rgba(255, 255, 255, 0.60);
--ice-ghost:        rgba(100, 180, 230, 0.25);
```

---

## Typography

```css
/* Two fonts only */
@import url('https://fonts.googleapis.com/css2?family=Black+Han+Sans&family=Share+Tech+Mono&display=swap');

--font-display: 'Black Han Sans', sans-serif;   /* headings, timer digits */
--font-mono:    'Share Tech Mono', monospace;    /* labels, badges, metadata */
```

### Usage rules
- **Display font** — titles, large numerals. Always hollow (transparent fill + `-webkit-text-stroke`).
- **Mono font** — ALL CAPS, wide `letter-spacing` (0.25em–0.45em), small sizes (9–13px).
- No other weights. No serif. No system fonts.

---

## Signature Text Effect (hollow outlined letters)

```css
.ice-heading {
  font-family: var(--font-display);
  color: transparent;
  -webkit-text-stroke: 3px var(--ice-stroke);
  text-shadow:
     4px  4px 0 var(--ice-shadow),
    -2px -2px 0 rgba(150, 210, 255, 0.40);
  letter-spacing: 0.08em;
}

/* Ghost / offset duplicate — add via ::after */
.ice-heading::after {
  content: attr(data-text);   /* set data-text="ICEMAN" on the element */
  position: absolute;
  inset: 0;
  color: var(--ice-ghost);
  transform: translate(3px, 3px);
  z-index: -1;
  -webkit-text-stroke: 0;
}
```

---

## Background

```css
.ice-page {
  background: linear-gradient(160deg,
    #b8e4f9 0%,
    #d6f0ff 40%,
    #a8d8f0 70%,
    #cceeff 100%
  );
}
```

### Grid overlay
```css
.ice-page::before {
  content: '';
  position: absolute;
  inset: 0;
  background:
    repeating-linear-gradient(
      0deg,
      rgba(255,255,255,0.08) 0px, rgba(255,255,255,0.08) 1px,
      transparent 1px, transparent 40px
    ),
    repeating-linear-gradient(
      90deg,
      rgba(255,255,255,0.08) 0px, rgba(255,255,255,0.08) 1px,
      transparent 1px, transparent 40px
    );
  pointer-events: none;
}
```

### Scanlines overlay (CRT effect)
```css
.scanlines {
  position: absolute;
  inset: 0;
  background: repeating-linear-gradient(
    to bottom,
    transparent 0px,
    transparent 3px,
    rgba(180, 220, 255, 0.10) 3px,
    rgba(180, 220, 255, 0.10) 4px
  );
  pointer-events: none;
}
```

---

## Countdown Timer Blocks

```css
.timer-num {
  font-family: var(--font-display);
  font-size: clamp(38px, 9vw, 62px);
  color: transparent;
  -webkit-text-stroke: 2px var(--ice-stroke);
  text-shadow: 3px 3px 0 var(--ice-shadow);
  background: var(--ice-surface);
  border: 1.5px solid var(--ice-border);
  border-radius: 8px;
  padding: 6px 12px;
  min-width: 2ch;
  text-align: center;
}

.timer-unit {
  font-family: var(--font-mono);
  font-size: 9px;
  letter-spacing: 0.2em;
  color: var(--ice-text-muted);
  text-transform: uppercase;
  opacity: 0.75;
}

.timer-sep {
  font-family: var(--font-display);
  font-size: 40px;
  color: rgba(30, 100, 180, 0.40);
  line-height: 1;
  margin-bottom: 22px;   /* aligns with digit baseline */
}
```

---

## Badges & Labels

```css
.date-badge {
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.3em;
  color: var(--ice-text-primary);
  background: rgba(255, 255, 255, 0.30);
  border: 1px solid var(--ice-border);
  border-radius: 20px;
  padding: 6px 20px;
  text-transform: uppercase;
}

.label-small {
  font-family: var(--font-mono);
  font-size: 10px–11px;
  letter-spacing: 0.35em–0.45em;
  color: var(--ice-text-muted);
  text-transform: uppercase;
  opacity: 0.85;
}
```

---

## Frost Corner SVG

Paste once per corner, rotate with `transform: scaleX(-1)` / `scaleY(-1)` / `scale(-1,-1)`.
Set `opacity: 0.20–0.30` and `pointer-events: none`.

```svg
<svg width="120" height="120" viewBox="0 0 120 120" fill="none">
  <path d="M0 0 L40 0 L0 40 Z" fill="white"/>
  <path d="M0 0 L70 0 L0 70 Z" fill="white" opacity="0.5"/>
  <path d="M10 0 L10 60 M0 10 L60 10 M0 0 L40 40 M20 0 L0 20"
        stroke="white" stroke-width="1.5" opacity="0.6"/>
  <path d="M30 0 L0 30 M50 0 L0 50"
        stroke="white" stroke-width="0.8" opacity="0.4"/>
</svg>
```

---

## Countdown JS (vanilla)

```js
const RELEASE = new Date('2026-05-15T00:00:00');

function pad(n) { return String(n).padStart(2, '0'); }

function tick() {
  const diff = RELEASE - Date.now();
  if (diff <= 0) { /* show zeros or "out now" */ return; }

  const days  = Math.floor(diff / 86_400_000);
  const hours = Math.floor((diff % 86_400_000) / 3_600_000);
  const mins  = Math.floor((diff % 3_600_000)  /    60_000);
  const secs  = Math.floor((diff %    60_000)  /     1_000);

  document.getElementById('t-days').textContent = pad(days);
  document.getElementById('t-hrs').textContent  = pad(hours);
  document.getElementById('t-min').textContent  = pad(mins);
  document.getElementById('t-sec').textContent  = pad(secs);
}

tick();
setInterval(tick, 1000);
```

---

## HTML Structure Skeleton

```html
<div class="ice-page">
  <div class="scanlines" aria-hidden="true"></div>

  <!-- frost corners -->
  <svg class="frost-corner tl" aria-hidden="true">…</svg>
  <svg class="frost-corner tr" aria-hidden="true">…</svg>
  <svg class="frost-corner bl" aria-hidden="true">…</svg>
  <svg class="frost-corner br" aria-hidden="true">…</svg>

  <!-- header -->
  <p class="label-small">OVO Sound · Republic Records</p>
  <h1 class="ice-heading" data-text="ICEMAN">ICEMAN</h1>
  <p class="label-small" style="letter-spacing:0.25em">Drake — Album IX</p>

  <!-- countdown -->
  <p class="label-small" style="margin-top:2rem">Time left to Iceman</p>
  <div class="timer-wrap">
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

  <div class="date-badge">May 15 · 2026</div>
</div>
```

---

## Design Principles (quick ref)

| Rule | Value |
|---|---|
| Layout | Centred column, `min-height: 100vh` |
| Overflow layers | `position: absolute; inset: 0; pointer-events: none` |
| Corner frost opacity | `0.20–0.30` |
| Only rounded radius | `8px` blocks, `20px` pill badges |
| Scanline stripe height | 4px total (3px clear + 1px tinted) |
| Grid square size | 40px |
| Text stroke width | 3px headings / 2px digits |
