# Iceman Countdown Build Plan

  ## Summary

  Build the site exactly from iceman-build-plan.md and design_specifications/
  iceman-design-spec.md as a static vanilla HTML/CSS/JS single page under the
  repo root. The implementation will follow Phases 0-7 in order, with a brief
  phase summary after each phase during execution.

  Assume the release target is new Date('2026-05-15T00:00:00'), matching the
  build plan, which counts down to midnight on May 15, 2026 in the visitor’s
  local timezone.

  ## Key Changes

  - Create the Phase 0 scaffold:
    index.html, styles/*.css, scripts/countdown.js, assets/frost-corner.svg,
    and update README.md.
  - Define all design values as --ice-* tokens in styles/tokens.css, including
    required palette/font tokens plus extra size/effect tokens needed to avoid
    magic values in component CSS.
  - Build layered page styling:
    centered .ice-page, tokenized gradient, grid overlay, scanlines, frost
    corners, hollow text, badge styles, timer blocks, mobile styles, and tick
    animation.
  - Assemble accessible HTML:
    semantic <main>, meta tags, no-JS <noscript> release fallback,
    role="timer", and a single frost SVG inside <template id="frost-svg">.
  - Implement native JS only:
    exported pure pad() and getRemainingTime() functions, DOM update on
    DOMContentLoaded, template cloning for four frost corners, interval cleanup
    at release, tick animation class, and post-release OUT NOW state.
  - End each created source file with the required phase completion comment
    using the correct comment syntax for the file type while preserving the
    requested text, e.g. /* Phase 4 complete */ in CSS/JS and <!-- /* Phase 5
    complete */ --> in HTML.

  ## Phase Execution

  - Phase 0: create empty purpose-labeled stubs and correct links/script tags
    only.
  - Phase 1: populate styles/tokens.css with grouped --ice-* custom properties.
  - Phase 2: implement base layout/background and overlay/frost positioning.
  - Phase 3: implement Google Font import, hollow heading fallback, labels, and
    timer units.
  - Phase 4: implement timer CSS and scripts/countdown.js.
  - Phase 5: assemble full index.html and styles/badges.css.
  - Phase 6: add responsive CSS and tick/post-release behavior.
  - Phase 7: run QA checks and document verification results.

  ## Test Plan

  - Static inspection for required files, CSS link order, template reuse, no
    duplicated frost SVG markup, and no external JS dependencies.
  - Browser/dev-server smoke test of the page at desktop and mobile widths.
  - Verify JS-disabled fallback by inspecting HTML and, if possible, loading
    with JavaScript disabled.
  - Verify countdown behavior: normal future state, zero/post-release state, no
    negative numbers, interval cleared.
  - Run Lighthouse mobile performance if tooling is available; target 100 per
    user constraint, and report any blocker if Google Fonts/network conditions
  - No framework or package setup will be added.
  - assets/og-card.png will be removed from meta rather than left as a missing
    placeholder unless an actual asset exists.
  - The implementation should favor the build plan over the older skeleton in
    the design spec where they differ, especially for <template> frost reuse.