/* ==========================================================================
   ViMag Global Trade — Motion & UI Enhancements
   Additive layer on top of main.js. Safe to remove with enhancements.css.
   ========================================================================== */
(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ------------------------------------------------------------------------
     1. Scroll progress bar
     ------------------------------------------------------------------------ */
  function initScrollProgress() {
    const topBtn = document.getElementById('scroll-top-btn');
    let bar = null;
    if (!prefersReducedMotion) {
      bar = document.createElement('div');
      bar.className = 'scroll-progress';
      bar.setAttribute('aria-hidden', 'true');
      document.body.appendChild(bar);
    }

    let ticking = false;
    function update() {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0;
      if (bar) bar.style.transform = `scaleX(${ratio})`;
      if (topBtn) topBtn.style.setProperty('--p', `${(ratio * 360).toFixed(1)}deg`);
      ticking = false;
    }
    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(update);
        }
      },
      { passive: true }
    );
    window.addEventListener('resize', update);
    update();
  }

  /* ------------------------------------------------------------------------
     2. Hero: cursor spotlight + orb parallax
     ------------------------------------------------------------------------ */
  function initHeroPointer() {
    const hero = document.getElementById('hero');
    if (!hero || prefersReducedMotion || !finePointer) return;
    const spotlight = hero.querySelector('.hero-spotlight');

    let frame = null;
    hero.addEventListener('pointermove', (event) => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = null;
        const rect = hero.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width;
        const y = (event.clientY - rect.top) / rect.height;
        if (spotlight) {
          spotlight.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`);
          spotlight.style.setProperty('--my', `${(y * 100).toFixed(1)}%`);
        }
        hero.style.setProperty('--px', (x - 0.5).toFixed(3));
        hero.style.setProperty('--py', (y - 0.5).toFixed(3));
      });
    });

    hero.addEventListener('pointerleave', () => {
      hero.style.setProperty('--px', '0');
      hero.style.setProperty('--py', '0');
    });
  }

  /* ------------------------------------------------------------------------
     3. Magnetic hero buttons
     ------------------------------------------------------------------------ */
  function initMagneticButtons() {
    if (prefersReducedMotion || !finePointer) return;
    document.querySelectorAll('.hero-ctas .btn').forEach((btn) => {
      btn.addEventListener('pointermove', (event) => {
        const rect = btn.getBoundingClientRect();
        const dx = event.clientX - (rect.left + rect.width / 2);
        const dy = event.clientY - (rect.top + rect.height / 2);
        btn.style.translate = `${(dx * 0.18).toFixed(1)}px ${(dy * 0.28).toFixed(1)}px`;
      });
      btn.addEventListener('pointerleave', () => {
        btn.style.translate = '';
      });
    });
  }

  /* ------------------------------------------------------------------------
     4. Product cards: release entrance animation, then 3D tilt + glare
     ------------------------------------------------------------------------ */
  function initProductCards() {
    const grid = document.getElementById('product-grid');
    if (!grid) return;

    // main.js re-renders cards on every filter change; delegate to survive that.
    grid.addEventListener('animationend', (event) => {
      if (event.animationName !== 'cardEnter') return;
      const card = event.target.closest('.product-card');
      if (card) card.classList.add('is-settled');
    });

    if (prefersReducedMotion || !finePointer) return;

    grid.addEventListener('pointermove', (event) => {
      if (event.pointerType !== 'mouse') return;
      const card = event.target.closest('.product-card.is-settled');
      if (!card) return;
      const rect = card.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width;
      const py = (event.clientY - rect.top) / rect.height;
      card.classList.add('is-tilting');
      card.style.setProperty('--ry', `${((px - 0.5) * 9).toFixed(2)}deg`);
      card.style.setProperty('--rx', `${((0.5 - py) * 7).toFixed(2)}deg`);
      card.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
      card.style.setProperty('--my-px', `${(py * rect.height).toFixed(0)}px`);
    });

    grid.addEventListener('pointerout', (event) => {
      const card = event.target.closest('.product-card');
      if (!card || card.contains(event.relatedTarget)) return;
      card.classList.remove('is-tilting');
      card.style.setProperty('--rx', '0deg');
      card.style.setProperty('--ry', '0deg');
    });
  }

  /* ------------------------------------------------------------------------
     5. Active nav link (scroll-spy)
     ------------------------------------------------------------------------ */
  function initScrollSpy() {
    const links = Array.from(document.querySelectorAll('.nav-desktop .nav-link'));
    if (!links.length) return;

    const targets = links
      .map((link) => ({ link, el: document.querySelector(link.getAttribute('href')) }))
      .filter((item) => item.el);

    let ticking = false;
    function update() {
      ticking = false;
      const line = (document.getElementById('site-header')?.offsetHeight || 76) + 120;
      let current = null;
      targets.forEach((item) => {
        if (item.el.getBoundingClientRect().top <= line) current = item;
      });
      links.forEach((link) => link.classList.toggle('is-active', !!current && current.link === link));
    }

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(update);
        }
      },
      { passive: true }
    );
    update();
  }

  /* ------------------------------------------------------------------------
     6. Count-up numbers in the hero trust strip ("5 Product Verticals", "15 ...")
     ------------------------------------------------------------------------ */
  function countUp(items) {
    const duration = 1500;
    const start = performance.now();
    items.forEach((c) => (c.el.textContent = '0'));
    function tick(now) {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 4);
      items.forEach((c) => (c.el.textContent = String(Math.round(c.target * eased))));
      if (t < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  function watchOnce(el, threshold, callback) {
    if (!el) return;
    if (prefersReducedMotion || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(
      (entries, obs) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          callback();
          obs.disconnect();
        }
      },
      { threshold }
    );
    observer.observe(el);
  }

  function initCounters() {
    // Hero trust strip: wrap the leading number in "5 Product Verticals" / "15 Export-Ready Lines".
    const strip = document.querySelector('.trust-strip');
    if (strip) {
      const items = [];
      strip.querySelectorAll('.trust-value, .trust-label').forEach((el) => {
        const match = el.textContent.match(/^(\d+)(.*)$/s);
        if (!match) return;
        const span = document.createElement('span');
        span.textContent = match[1];
        el.textContent = '';
        el.appendChild(span);
        el.appendChild(document.createTextNode(match[2]));
        items.push({ el: span, target: Number(match[1]) });
      });
      if (items.length) watchOnce(strip, 0.4, () => countUp(items));
    }

    // "By the numbers" band.
    const band = document.querySelector('.stats-band');
    if (band) {
      const items = Array.from(band.querySelectorAll('[data-count]')).map((el) => ({
        el,
        target: Number(el.dataset.count)
      }));
      if (items.length) watchOnce(band, 0.35, () => countUp(items));
    }
  }

  /* ------------------------------------------------------------------------
     7. Mobile: keep the active filter pill in view
     ------------------------------------------------------------------------ */
  function initFilterScroll() {
    const bar = document.getElementById('category-filters');
    if (!bar) return;
    bar.addEventListener('click', (event) => {
      const pill = event.target.closest('.filter-pill');
      if (!pill) return;
      window.setTimeout(() => {
        const left = pill.offsetLeft - (bar.clientWidth - pill.offsetWidth) / 2;
        bar.scrollTo({ left, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      }, 0);
    });
  }

  /* ------------------------------------------------------------------------
     8. Mobile sticky action bar: appears after the hero, hides at the contact form
     ------------------------------------------------------------------------ */
  function initMobileBar() {
    const bar = document.getElementById('mobile-cta-bar');
    const contact = document.getElementById('contact');
    if (!bar) return;

    let ticking = false;
    function update() {
      ticking = false;
      const pastHero = window.scrollY > Math.max(window.innerHeight * 0.7, 420);
      const atContact = contact ? contact.getBoundingClientRect().top < window.innerHeight * 0.6 : false;
      bar.classList.toggle('is-visible', pastHero && !atContact);
    }
    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(update);
        }
      },
      { passive: true }
    );
    window.addEventListener('resize', update);
    update();
  }

  /* ------------------------------------------------------------------------
     Init
     ------------------------------------------------------------------------ */
  initScrollProgress();
  initHeroPointer();
  initMagneticButtons();
  initProductCards();
  initScrollSpy();
  initCounters();
  initFilterScroll();
  initMobileBar();
})();
