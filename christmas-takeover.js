(function () {
  'use strict';

  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const THEME_KEY = 'uff-xmas-theme-v2';
  const route = () => (location.hash || '#/').replace(/^#\/?/, '').split('/')[0] || 'home';
  const themeLinks = () => [...document.querySelectorAll('link[data-xmas-takeover]')];
  const readThemePreference = () => {
    // Christmas is an opt-in event layer. The public site must stay on the
    // normal UFF presentation after a refresh, even for members who visited
    // an old construction/preview URL that left the legacy key behind.
    try { return localStorage.getItem(THEME_KEY) === 'on'; } catch (_) { return false; }
  };
  const writeThemePreference = (enabled) => {
    try { localStorage.setItem(THEME_KEY, enabled ? 'on' : 'off'); } catch (_) { /* best effort */ }
  };

  function removeEventLayers() {
    document.querySelectorAll('.xmas-snow-layer, .xmas-intro, .xmas-broadcast-hero, .xmas-event-chrome').forEach((el) => el.remove());
    document.documentElement.classList.remove('uff-intro-open');
  }

  function setThemeEnabled(enabled) {
    themeLinks().forEach((link) => { link.disabled = !enabled; });
    document.body.setAttribute('data-christmas', enabled ? 'on' : 'off');
    if (!enabled) removeEventLayers();
    return enabled;
  }

  function addSnow() {
    if (document.querySelector('.xmas-snow-layer')) return;
    const layer = document.createElement('div');
    layer.className = 'xmas-snow-layer';
    layer.setAttribute('aria-hidden', 'true');
    const count = reduced ? 18 : 78;
    for (let i = 0; i < count; i += 1) {
      const flake = document.createElement('i');
      flake.className = 'xmas-flake';
      flake.style.setProperty('--size', `${(Math.random() * 4 + 2).toFixed(1)}px`);
      flake.style.setProperty('--alpha', (Math.random() * .55 + .2).toFixed(2));
      flake.style.setProperty('--blur', `${(Math.random() * 1.4).toFixed(1)}px`);
      flake.style.setProperty('--duration', `${(Math.random() * 12 + 12).toFixed(1)}s`);
      flake.style.setProperty('--delay', `${(Math.random() * -24).toFixed(1)}s`);
      flake.style.setProperty('--drift', `${(Math.random() * 180 - 90).toFixed(0)}px`);
      flake.style.left = `${(Math.random() * 100).toFixed(2)}%`;
      layer.appendChild(flake);
    }
    document.body.appendChild(layer);
  }

  function addIntro() {
    let seen = false;
    try { seen = sessionStorage.getItem('uff-xmas-intro-seen') === '1'; } catch (_) { /* storage may be blocked */ }
    if (reduced || seen || document.querySelector('.xmas-intro')) return;
    const intro = document.createElement('section');
    intro.className = 'xmas-intro';
    intro.setAttribute('role', 'dialog');
    intro.setAttribute('aria-label', 'UFF Christmas Edition');
    intro.innerHTML = `
      <div class="xmas-intro__content">
        <img class="xmas-intro__crest" src="logo-main.png" alt="United Flag Football">
        <div class="xmas-intro__eyebrow">UNITED FLAG FOOTBALL</div>
        <div class="xmas-intro__title">CHRISTMAS<br>EDITION</div>
        <div class="xmas-intro__sub">SEASON VIII  ·  LIVE FROM THE WINTER STADIUM</div>
      </div>
      <button class="xmas-intro__skip" type="button">Skip intro</button>`;
    const close = () => {
      try { sessionStorage.setItem('uff-xmas-intro-seen', '1'); } catch (_) { /* best effort */ }
      if (intro.isConnected) intro.remove();
      document.documentElement.classList.remove('uff-intro-open');
    };
    intro.querySelector('.xmas-intro__skip').addEventListener('click', close);
    document.body.appendChild(intro);
    window.setTimeout(close, 3100);
    // Hard safety net: a stalled CSS animation must never leave the league
    // behind an invisible modal or block navigation.
    window.setTimeout(() => {
      if (intro.isConnected) intro.remove();
      document.documentElement.classList.remove('uff-intro-open');
    }, 4200);
  }

  function addControls() {
    const actions = document.querySelector('.head-actions');
    if (!actions || actions.querySelector('.xmas-event-tools')) return;
    const tools = document.createElement('div');
    tools.className = 'xmas-event-tools';
    tools.innerHTML = '<button type="button" data-xmas-snow title="Toggle snowfall">SNOW</button><button type="button" data-xmas-theme title="Toggle Christmas takeover">FX</button>';
    actions.appendChild(tools);
    tools.querySelector('[data-xmas-snow]').addEventListener('click', (event) => {
      const layer = document.querySelector('.xmas-snow-layer');
      const hidden = layer && layer.style.display === 'none';
      if (layer) layer.style.display = hidden ? '' : 'none';
      event.currentTarget.setAttribute('aria-pressed', hidden ? 'false' : 'true');
    });
    tools.querySelector('[data-xmas-theme]').addEventListener('click', () => {
      const enabled = document.body.getAttribute('data-christmas') !== 'off';
      setThemeEnabled(!enabled);
      writeThemePreference(!enabled);
      if (!enabled) window.setTimeout(refresh, 0);
    });
    tools.querySelector('[data-xmas-theme]').setAttribute('aria-pressed', readThemePreference() ? 'true' : 'false');
  }

  function addHero() {
    if (route() !== 'home' || document.querySelector('.xmas-broadcast-hero')) return;
    const app = document.getElementById('app');
    if (!app) return;
    const hero = document.createElement('section');
    hero.className = 'xmas-broadcast-hero';
    hero.setAttribute('aria-label', 'UFF Christmas Takeover');
    hero.innerHTML = `
      <div class="xmas-hero-copy">
        <img class="xmas-hero-crest" src="logo-main.png" alt="United Flag Football crest">
        <div class="xmas-hero-kicker">UNITED FLAG FOOTBALL  /  CHRISTMAS DAY BROADCAST</div>
        <h1>Christmas<br>Takeover</h1>
        <p>The Season VIII league center is live from the winter stadium. Follow every matchup, playoff result, player stat, and award race in one broadcast-ready experience.</p>
        <div class="xmas-hero-meta"><span><strong>VIII</strong>SEASON</span><span><strong>$2K</strong>PRIZE POOL</span><span><strong>LIVE</strong>PLAYOFF RUN</span></div>
      </div>
      <aside class="xmas-hero-broadcast" aria-label="Christmas broadcast information">
        <div class="xmas-hero-broadcast__eyebrow">UFF NETWORK / EVENT DESK</div>
        <strong>WINTER<br>BOWL</strong>
        <small>Season VIII championship coverage<br>from the UFF holiday stadium.</small>
        <div class="xmas-hero-broadcast__line"></div>
        <div class="xmas-hero-broadcast__signal"><i aria-hidden="true"></i> BROADCAST SIGNAL ACTIVE</div>
      </aside>`;
    app.prepend(hero);
    if (!reduced && !hero.dataset.parallaxReady) {
      hero.dataset.parallaxReady = '1';
      hero.addEventListener('pointermove', (event) => {
        const rect = hero.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width - .5).toFixed(3);
        const y = ((event.clientY - rect.top) / rect.height - .5).toFixed(3);
        hero.style.setProperty('--hero-shift-x', `${x * 10}px`);
        hero.style.setProperty('--hero-shift-y', `${y * 8}px`);
      }, { passive: true });
      hero.addEventListener('pointerleave', () => {
        hero.style.setProperty('--hero-shift-x', '0px');
        hero.style.setProperty('--hero-shift-y', '0px');
      }, { passive: true });
    }
  }

  function refresh() {
    addControls();
    if (document.body.getAttribute('data-christmas') === 'off') return removeEventLayers();
    addSnow();
    addHero();
  }

  function start() {
    if (document.documentElement.classList.contains('uff-maintenance-mode') && !window.__UFF_MAINTENANCE_PREVIEW__) return;
    const enabled = readThemePreference();
    setThemeEnabled(enabled);
    refresh();
    // Let the existing router paint the league first. The takeover intro is
    // then layered over a real page instead of racing the async data bootstrap.
    if (enabled) window.setTimeout(addIntro, 1200);
    window.addEventListener('hashchange', () => window.setTimeout(refresh, 80));
    const observer = new MutationObserver(() => {
      if (!document.querySelector('.xmas-event-tools') || (route() === 'home' && !document.querySelector('.xmas-broadcast-hero'))) refresh();
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
})();
