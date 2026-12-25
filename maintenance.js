(function () {
  'use strict';

  // The construction page is the default public state. The preview flag is
  // intentionally session-scoped so a developer does not accidentally expose
  // the unfinished app to ordinary visitors on a shared machine.
  const root = document.documentElement;
  if (root.classList.contains('uff-maintenance-preview')) return;
  const snow = document.querySelector('.maintenance-snow');
  if (!snow) return;
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const count = reduced ? 16 : 64;
  for (let i = 0; i < count; i += 1) {
    const flake = document.createElement('i');
    flake.style.setProperty('--left', `${(Math.random() * 100).toFixed(2)}%`);
    flake.style.setProperty('--size', `${(Math.random() * 4 + 2).toFixed(1)}px`);
    flake.style.setProperty('--alpha', (Math.random() * .55 + .25).toFixed(2));
    flake.style.setProperty('--blur', `${(Math.random() * 1.2).toFixed(1)}px`);
    flake.style.setProperty('--duration', `${(Math.random() * 12 + 12).toFixed(1)}s`);
    flake.style.setProperty('--delay', `${(Math.random() * -20).toFixed(1)}s`);
    flake.style.setProperty('--drift', `${(Math.random() * 180 - 90).toFixed(0)}px`);
    snow.appendChild(flake);
  }
})();

