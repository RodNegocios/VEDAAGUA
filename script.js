(() => {
  'use strict';

  const $ = (selector, root = document) => root.querySelector(selector);
  const all = (selector, root = document) => [...root.querySelectorAll(selector)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const canObserve = 'IntersectionObserver' in window;
  const header = $('.site-header');
  const menu = $('.mobile-nav');
  const menuToggle = $('.menu-toggle');
  $('#year').textContent = new Date().getFullYear();

  function setMenu(open) {
    menu.classList.toggle('open', open);
    menu.inert = !open;
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  }
  menuToggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  menu.addEventListener('click', event => {
    if (event.target.closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.classList.contains('open')) {
      setMenu(false);
      menuToggle.focus();
    }
  });

  // DriftWall adaptado para o site estático. Dois grupos idênticos formam um ciclo.
  function initDriftWall() {
    const hero = $('.hero');
    const wall = $('.drift-wall', hero);
    const plane = $('.drift-plane', wall);
    const toggle = $('.drift-toggle', hero);
    const finePointer = matchMedia('(hover: hover) and (pointer: fine) and (min-width: 721px)');
    let inView = true;
    let paused = false;
    let pointerFrame = 0;

    all('.drift-set', plane).forEach(group => group.after(group.cloneNode(true)));
    wall.classList.add('is-ready');

    function resetTilt() {
      cancelAnimationFrame(pointerFrame);
      pointerFrame = 0;
      plane.style.removeProperty('--dx');
      plane.style.removeProperty('--dy');
    }

    function sync() {
      const running = inView && !document.hidden && !paused && !reduced.matches;
      wall.classList.toggle('is-running', running);
      toggle.hidden = reduced.matches;
      toggle.classList.toggle('paused', paused);
      toggle.setAttribute('aria-label', paused ? 'Retomar carrossel de imagens' : 'Pausar carrossel de imagens');
      document.body.classList.toggle('hero-in-view', inView);
      if (!running || !finePointer.matches) resetTilt();
    }

    toggle.addEventListener('click', () => {
      paused = !paused;
      sync();
    });
    document.addEventListener('visibilitychange', sync);
    reduced.addEventListener?.('change', sync);
    finePointer.addEventListener?.('change', sync);
    if (canObserve) {
      const observer = new IntersectionObserver(entries => {
        inView = entries[entries.length - 1].isIntersecting;
        sync();
      });
      observer.observe(hero);
    }

    hero.addEventListener('pointermove', event => {
      if (!finePointer.matches || !wall.classList.contains('is-running') || pointerFrame) return;
      pointerFrame = requestAnimationFrame(() => {
        const rect = hero.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - .5;
        const y = (event.clientY - rect.top) / rect.height - .5;
        plane.style.setProperty('--dx', (x * 5).toFixed(2) + 'deg');
        plane.style.setProperty('--dy', (-y * 4).toFixed(2) + 'deg');
        pointerFrame = 0;
      });
    }, { passive: true });
    hero.addEventListener('pointerleave', resetTilt);
    sync();
  }
  initDriftWall();

  if (canObserve) {
    const reveals = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-visible');
        reveals.unobserve(entry.target);
      }
    }, { threshold: .12, rootMargin: '0px 0px -20px 0px' });
    document.documentElement.classList.add('js');
    all('.reveal').forEach(el => reveals.observe(el));
  }

  const cards = all('.stack-card');
  let ticking = false;
  function update() {
    header.classList.toggle('is-scrolled', window.scrollY > 16);
    const animate = !reduced.matches && window.innerWidth > 600;
    cards.forEach((card, i) => {
      const next = cards[i + 1];
      if (!next) return;
      const range = Math.min(450, card.offsetHeight * .65);
      const top = next.getBoundingClientRect().top;
      const progress = animate ? Math.max(0, Math.min(1, (110 + range - top) / range)) : 0;
      card.style.transform = progress ? 'scale(' + (1 - progress * .042).toFixed(4) + ')' : '';
      card.style.filter = progress ? 'brightness(' + (1 - progress * .08).toFixed(3) + ')' : '';
    });
    ticking = false;
  }
  function scheduleUpdate() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(update);
  }
  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 880) setMenu(false);
    scheduleUpdate();
  }, { passive: true });
  reduced.addEventListener?.('change', scheduleUpdate);
  update();
})();
