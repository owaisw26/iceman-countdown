/* Native countdown logic for the Iceman countdown. */

(function initCountdownModule(global) {
  const RELEASE_DATE = new Date('2026-05-15T00:00:00');
  const DAY_MS = 86_400_000;
  const HOUR_MS = 3_600_000;
  const MINUTE_MS = 60_000;
  const SECOND_MS = 1_000;
  const SNOWFALL_COUNT = 72;
  const SNOW_TRAIL_MAX = 90;
  const SNOW_TRAIL_MIN_INTERVAL = 18;
  let intervalId;
  let snowfallStarted = false;
  let snowTrailStarted = false;

  function pad(n) {
    return String(n).padStart(2, '0');
  }

  function getRemainingTime(now = Date.now(), releaseDate = RELEASE_DATE) {
    const diff = releaseDate.getTime() - now;

    if (diff <= 0) {
      return {
        days: 0,
        hours: 0,
        mins: 0,
        secs: 0,
        isReleased: true
      };
    }

    return {
      days: Math.floor(diff / DAY_MS),
      hours: Math.floor((diff % DAY_MS) / HOUR_MS),
      mins: Math.floor((diff % HOUR_MS) / MINUTE_MS),
      secs: Math.floor((diff % MINUTE_MS) / SECOND_MS),
      isReleased: false
    };
  }

  function writeText(id, value) {
    const node = document.getElementById(id);

    if (node) {
      node.textContent = pad(value);
    }
  }

  function tickDigits() {
    if (!global.document) {
      return;
    }

    global.document.querySelectorAll('.timer-num').forEach((node) => {
      node.classList.remove('ticked');
      void node.offsetWidth;
      node.classList.add('ticked');
    });
  }

  function showReleasedState(timer) {
    timer.outerHTML = '<p class="ice-heading out-now" data-text="OUT NOW">OUT NOW</p>';
  }

  function updateDOM() {
    if (!global.document) {
      return getRemainingTime();
    }

    const remaining = getRemainingTime();
    const timer = global.document.querySelector('.timer-wrap');

    if (remaining.isReleased) {
      if (intervalId) {
        clearInterval(intervalId);
        intervalId = undefined;
      }

      if (timer) {
        showReleasedState(timer);
      }

      return remaining;
    }

    writeText('t-days', remaining.days);
    writeText('t-hrs', remaining.hours);
    writeText('t-min', remaining.mins);
    writeText('t-sec', remaining.secs);
    tickDigits();

    return remaining;
  }

  function cloneFrostCorners() {
    if (!global.document) {
      return;
    }

    const tpl = global.document.getElementById('frost-svg');
    const page = global.document.querySelector('.ice-page');

    if (!tpl || !page) {
      return;
    }

    ['tl', 'tr', 'bl', 'br'].forEach((pos) => {
      const clone = tpl.content.cloneNode(true);
      const svg = clone.querySelector('svg');

      if (svg) {
        svg.classList.add('frost-corner', pos);
        svg.setAttribute('aria-hidden', 'true');
      }

      page.prepend(clone);
    });
  }

  function randomInRange(min, max) {
    return Math.random() * (max - min) + min;
  }

  function shouldShowSnowMotion() {
    if (!global.document) {
      return false;
    }

    if (!global.matchMedia) {
      return true;
    }

    return !global.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function shouldShowSnowTrail() {
    if (!shouldShowSnowMotion()) {
      return false;
    }

    if (!global.matchMedia) {
      return true;
    }

    return global.matchMedia('(pointer: fine)').matches;
  }

  function createSnowfallLayer() {
    let layer = global.document.querySelector('.snowfall-layer');

    if (!layer) {
      layer = global.document.createElement('div');
      layer.className = 'snowfall-layer';
      layer.setAttribute('aria-hidden', 'true');
      global.document.body.append(layer);
    }

    return layer;
  }

  function createSnowflake() {
    const flake = global.document.createElement('span');
    const size = randomInRange(2, 7);
    const drift = randomInRange(-90, 90);
    const duration = randomInRange(9, 18);
    const delay = randomInRange(-18, 0);

    flake.className = 'snowflake';
    flake.style.setProperty('--snow-left', `${randomInRange(0, 100).toFixed(2)}vw`);
    flake.style.setProperty('--snow-size', `${size.toFixed(1)}px`);
    flake.style.setProperty('--snow-drift', `${drift.toFixed(1)}px`);
    flake.style.setProperty('--snow-duration', `${duration.toFixed(2)}s`);
    flake.style.setProperty('--snow-delay', `${delay.toFixed(2)}s`);
    flake.style.setProperty('--snow-opacity', randomInRange(0.35, 0.9).toFixed(2));
    flake.style.setProperty('--snow-scale', randomInRange(0.7, 1.35).toFixed(2));

    return flake;
  }

  function startSnowfall() {
    if (snowfallStarted || !shouldShowSnowMotion()) {
      return;
    }

    const layer = createSnowfallLayer();

    snowfallStarted = true;

    while (layer.children.length < SNOWFALL_COUNT) {
      layer.append(createSnowflake());
    }
  }

  function createSnowTrailLayer() {
    let layer = global.document.querySelector('.snow-trail-layer');

    if (!layer) {
      layer = global.document.createElement('div');
      layer.className = 'snow-trail-layer';
      layer.setAttribute('aria-hidden', 'true');
      global.document.body.append(layer);
    }

    return layer;
  }

  function trimSnowTrail(layer) {
    while (layer.children.length > SNOW_TRAIL_MAX) {
      layer.firstElementChild.remove();
    }
  }

  function spawnSnowParticle(layer, x, y) {
    const particle = global.document.createElement('span');
    const size = randomInRange(4, 10);
    const drift = randomInRange(-34, 34);
    const fall = randomInRange(18, 58);
    const duration = randomInRange(900, 1600);

    particle.className = 'snow-particle';
    particle.style.setProperty('--snow-x', `${x + randomInRange(-6, 6)}px`);
    particle.style.setProperty('--snow-y', `${y + randomInRange(-6, 6)}px`);
    particle.style.setProperty('--snow-size', `${size}px`);
    particle.style.setProperty('--snow-drift', `${drift}px`);
    particle.style.setProperty('--snow-fall', `${fall}px`);
    particle.style.setProperty('--snow-duration', `${duration}ms`);
    particle.style.setProperty('--snow-opacity', randomInRange(0.65, 1).toFixed(2));
    particle.addEventListener('animationend', () => particle.remove(), { once: true });

    layer.append(particle);
    trimSnowTrail(layer);
  }

  function startSnowTrail() {
    if (snowTrailStarted || !shouldShowSnowTrail()) {
      return;
    }

    const layer = createSnowTrailLayer();
    let lastSpawn = 0;

    snowTrailStarted = true;

    global.document.addEventListener('pointermove', (event) => {
      const now = global.performance ? global.performance.now() : Date.now();

      if (now - lastSpawn < SNOW_TRAIL_MIN_INTERVAL) {
        return;
      }

      lastSpawn = now;
      spawnSnowParticle(layer, event.clientX, event.clientY);
      spawnSnowParticle(layer, event.clientX, event.clientY);
    });
  }

  function startCountdown() {
    cloneFrostCorners();
    startSnowfall();
    startSnowTrail();
    updateDOM();
    intervalId = global.setInterval(updateDOM, SECOND_MS);
  }

  const api = {
    RELEASE_DATE,
    pad,
    getRemainingTime,
    updateDOM,
    startCountdown,
    startSnowfall,
    startSnowTrail
  };

  global.IcemanCountdown = api;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }

  if (global.document) {
    global.document.addEventListener('DOMContentLoaded', startCountdown);
  }
})(typeof window !== 'undefined' ? window : globalThis);

/* Phase 6 complete */
