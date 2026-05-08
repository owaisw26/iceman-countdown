# Iceman Countdown

Static single-page countdown site for Drake's `Iceman`, releasing May 15, 2026.

## Run Locally

Open `index.html` directly in a browser, or serve the folder with any static file server.

## Update The Release Date

The countdown target is defined in `scripts/countdown.js`:

```js
const RELEASE_DATE = new Date('2026-05-15T00:00:00');
```

Update that value if the release date changes. The current value counts down to midnight on May 15, 2026 in the visitor's local timezone.

## Project Structure

- `index.html` contains the single page, no-JS fallback, and frost SVG template.
- `styles/` contains design tokens, layout, typography, effects, timer, and badge styles.
- `scripts/countdown.js` contains native JavaScript countdown logic with exported pure helpers.
- `assets/frost-corner.svg` stores the standalone frost corner artwork.

## Verification

- `node --check scripts/countdown.js`
- `node -e "const c=require('./scripts/countdown.js'); const r=c.getRemainingTime(new Date('2026-05-14T23:59:58').getTime(), c.RELEASE_DATE); console.log(JSON.stringify({pad:c.pad(7), r, released:c.getRemainingTime(new Date('2026-05-15T00:00:00').getTime(), c.RELEASE_DATE)}));"`
- Static checks confirmed one deferred countdown script, no missing `assets/og-card.png` reference, template-based frost SVG reuse, and token-only colour values outside `styles/tokens.css`.

Automated browser and Lighthouse checks were not run because no local Playwright, Puppeteer, Chromium, or Lighthouse tooling is installed in this workspace.

<!-- /* Phase 7 complete */ -->
