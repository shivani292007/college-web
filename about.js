/* ============================================================
   STAR COLLEGE — about.js
   Premium University About Page Scripts
   ============================================================ */

'use strict';

/* ──────────────────────────────────────────────
   1. NAVBAR — scroll behaviour + hamburger
────────────────────────────────────────────── */
(function initNavbar() {
  const navbar    = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.querySelector('.nav-links');

  // Scroll shrink
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
    updateBackToTop();
  }, { passive: true });

  // Hamburger toggle
  hamburger && hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    hamburger.classList.toggle('open');
  });

  // Close on nav link click (mobile)
  navLinks && navLinks.addEventListener('click', (e) => {
    if (e.target.tagName === 'A') {
      navLinks.classList.remove('open');
      hamburger && hamburger.classList.remove('open');
    }
  });
})();


/* ──────────────────────────────────────────────
   2. HERO PARTICLES
────────────────────────────────────────────── */
(function initParticles() {
  const container = document.getElementById('particles');
  if (!container) return;

  const count = window.innerWidth < 600 ? 20 : 50;

  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'particle';

    const size    = Math.random() * 3 + 1;
    const x       = Math.random() * 100;
    const y       = Math.random() * 100;
    const dur     = (Math.random() * 6 + 5).toFixed(1) + 's';
    const delay   = (Math.random() * 8).toFixed(1) + 's';
    const opacity = (Math.random() * 0.5 + 0.1).toFixed(2);

    Object.assign(p.style, {
      width:  size + 'px',
      height: size + 'px',
      left:   x + '%',
      top:    y + '%',
      '--dur':   dur,
      '--delay': delay,
      opacity,
    });

    container.appendChild(p);
  }
})();


/* ──────────────────────────────────────────────
   3. SCROLL REVEAL
────────────────────────────────────────────── */
(function initReveal() {
  const selectors = '.reveal-up, .reveal-left, .reveal-right';
  const targets   = document.querySelectorAll(selectors);

  if (!targets.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Respect any animation-delay already set via inline style
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  targets.forEach(el => observer.observe(el));
})();


/* ──────────────────────────────────────────────
   4. OVERVIEW TABS
────────────────────────────────────────────── */
(function initTabs() {
  const buttons  = document.querySelectorAll('.tab-btn');
  const contents = document.querySelectorAll('.tab-content');

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      buttons.forEach(b => b.classList.remove('active'));
      contents.forEach(c => c.classList.remove('active'));

      btn.classList.add('active');
      const target = document.getElementById('tab-' + btn.dataset.tab);
      if (target) target.classList.add('active');
    });
  });
})();


/* ──────────────────────────────────────────────
   5. ANIMATED COUNTERS
────────────────────────────────────────────── */
(function initCounters() {
  const statNums = document.querySelectorAll('.stat-num');
  if (!statNums.length) return;

  function easeOutExpo(t) {
    return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
  }

  function animateCounter(el) {
    const target   = parseInt(el.dataset.target, 10);
    const duration = target > 5000 ? 2400 : target > 500 ? 2000 : 1600;
    const start    = performance.now();

    function update(now) {
      const elapsed  = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased    = easeOutExpo(progress);
      const current  = Math.floor(eased * target);

      // Format with commas for large numbers
      el.textContent = current >= 1000
        ? current.toLocaleString()
        : current;

      if (progress < 1) requestAnimationFrame(update);
      else el.textContent = target >= 1000
        ? target.toLocaleString()
        : target;
    }

    requestAnimationFrame(update);
  }

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });

  statNums.forEach(el => counterObserver.observe(el));
})();


/* ──────────────────────────────────────────────
   6. BACK TO TOP
────────────────────────────────────────────── */
(function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();

function updateBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;
  btn.classList.toggle('visible', window.scrollY > 400);
}


/* ──────────────────────────────────────────────
   7. SMOOTH ACTIVE SECTION HIGHLIGHT in NAV
────────────────────────────────────────────── */
(function initSectionHighlight() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.classList.toggle(
            'active',
            link.getAttribute('href') === '#' + entry.target.id
          );
        });
      }
    });
  }, { threshold: 0.35 });

  sections.forEach(s => observer.observe(s));
})();


/* ──────────────────────────────────────────────
   8. VM CARD PARALLAX GLOW on mouse move
────────────────────────────────────────────── */
(function initGlowParallax() {
  const cards = document.querySelectorAll('.vm-card, .stat-item, .ach-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect  = card.getBoundingClientRect();
      const x     = ((e.clientX - rect.left) / rect.width  - 0.5) * 20;
      const y     = ((e.clientY - rect.top)  / rect.height - 0.5) * 20;

      card.style.transform = `perspective(600px) rotateY(${x * 0.4}deg) rotateX(${-y * 0.4}deg) translateY(-6px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
})();


/* ──────────────────────────────────────────────
   9. HERO TITLE LETTER STAGGER (on load)
────────────────────────────────────────────── */
(function initHeroLetters() {
  // Lightweight — just ensures particles are visually ready
  document.documentElement.classList.add('js-loaded');
})();


/* ──────────────────────────────────────────────
   10. TIMELINE — animate line progress on scroll
────────────────────────────────────────────── */
(function initTimelineLine() {
  const line = document.querySelector('.timeline-line');
  if (!line) return;

  const timeline = document.querySelector('.timeline');
  if (!timeline) return;

  function updateLine() {
    const rect     = timeline.getBoundingClientRect();
    const viewH    = window.innerHeight;
    const progress = Math.min(Math.max((viewH - rect.top) / (rect.height + viewH), 0), 1);

    line.style.background = `linear-gradient(
      180deg,
      #c9a84c 0%,
      #c9a84c ${progress * 100}%,
      rgba(201,168,76,.15) ${progress * 100}%,
      rgba(201,168,76,.05) 100%
    )`;
  }

  window.addEventListener('scroll', updateLine, { passive: true });
  updateLine();
})();


/* ──────────────────────────────────────────────
   11. VALUE CARDS — ripple effect on click
────────────────────────────────────────────── */
(function initRipple() {
  const cards = document.querySelectorAll('.value-card, .why-card, .campus-card');

  cards.forEach(card => {
    card.addEventListener('click', function(e) {
      const existing = this.querySelector('.ripple-el');
      if (existing) existing.remove();

      const rect   = this.getBoundingClientRect();
      const size   = Math.max(rect.width, rect.height) * 2;
      const x      = e.clientX - rect.left - size / 2;
      const y      = e.clientY - rect.top  - size / 2;

      const ripple = document.createElement('span');
      ripple.className = 'ripple-el';

      Object.assign(ripple.style, {
        position: 'absolute',
        width:    size + 'px',
        height:   size + 'px',
        left:     x + 'px',
        top:      y + 'px',
        borderRadius: '50%',
        background: 'rgba(201,168,76,.12)',
        transform: 'scale(0)',
        animation: 'rippleAnim 0.6s ease-out forwards',
        pointerEvents: 'none',
        zIndex: '0',
      });

      this.style.position = 'relative';
      this.style.overflow = 'hidden';
      this.appendChild(ripple);

      setTimeout(() => ripple.remove(), 700);
    });
  });

  // Inject keyframes
  if (!document.getElementById('ripple-style')) {
    const style = document.createElement('style');
    style.id = 'ripple-style';
    style.textContent = `
      @keyframes rippleAnim {
        to { transform: scale(1); opacity: 0; }
      }
    `;
    document.head.appendChild(style);
  }
})();


/* ──────────────────────────────────────────────
   12. STICKY NAV: close open mobile menu on resize
────────────────────────────────────────────── */
window.addEventListener('resize', () => {
  if (window.innerWidth > 900) {
    document.querySelector('.nav-links')?.classList.remove('open');
    document.getElementById('hamburger')?.classList.remove('open');
  }
}, { passive: true });


/* ──────────────────────────────────────────────
   13. SMOOTH SCROLL for anchor links
────────────────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offsetTop = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: offsetTop, behavior: 'smooth' });
    }
  });
});


/* ──────────────────────────────────────────────
   14. ACHIEVEMENT CARDS — staggered entrance
────────────────────────────────────────────── */
(function initAchievementStagger() {
  const cards = document.querySelectorAll('.ach-card');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('revealed');
        }, i * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  // ach-cards are also .reveal-up so observer already covers them;
  // this adds a stagger per-card beyond the CSS delay
  cards.forEach(card => observer.observe(card));
})();


/* ──────────────────────────────────────────────
   15. FOOTER year update
────────────────────────────────────────────── */
(function updateFooterYear() {
  const els = document.querySelectorAll('[data-year]');
  const year = new Date().getFullYear();
  els.forEach(el => el.textContent = year);
})();