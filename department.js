/* ══════════════════════════════════════════
   STAR COLLEGE – DEPARTMENTS PAGE JS
   ══════════════════════════════════════════ */

'use strict';

/* ─── DOM READY ─── */
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initHamburger();
  initTypewriter();
  initScrollReveal();
  initDeptCards();
  initCounters();
  initGalleryLightbox();
  initBackToTop();
  initSmoothScroll();
});

/* ════════════════════════════════════════════
   1. NAVBAR – scroll effect
════════════════════════════════════════════ */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
}

/* ════════════════════════════════════════════
   2. HAMBURGER MOBILE MENU
════════════════════════════════════════════ */
function initHamburger() {
  const btn   = document.getElementById('hamburger');
  const links = document.getElementById('navLinks');
  if (!btn || !links) return;

  btn.addEventListener('click', () => {
    const open = btn.classList.toggle('open');
    links.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open);
  });

  // Close on link click
  links.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      btn.classList.remove('open');
      links.classList.remove('open');
    });
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!btn.contains(e.target) && !links.contains(e.target)) {
      btn.classList.remove('open');
      links.classList.remove('open');
    }
  });
}

/* ════════════════════════════════════════════
   3. TYPEWRITER EFFECT
════════════════════════════════════════════ */
function initTypewriter() {
  const el = document.getElementById('typewriter');
  if (!el) return;

  const phrases = [
    'Departments of\nEngineering',
    'Seven Pillars of\nExcellence',
    'Knowledge Meets\nInnovation',
    'Your Future Starts\nHere'
  ];

  let phraseIdx = 0;
  let charIdx   = 0;
  let deleting  = false;
  let pauseTimer = null;

  function tick() {
    const phrase = phrases[phraseIdx].replace('\\n', '\n');
    if (deleting) {
      charIdx--;
    } else {
      charIdx++;
    }

    el.innerHTML = phrase.slice(0, charIdx).replace('\n', '<br/>');

    let delay = deleting ? 40 : 70;

    if (!deleting && charIdx === phrase.length) {
      // Pause at end
      delay = 2200;
      deleting = true;
    } else if (deleting && charIdx === 0) {
      deleting = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
      delay = 400;
    }

    pauseTimer = setTimeout(tick, delay);
  }

  // Start after hero animation
  setTimeout(tick, 1200);
}

/* ════════════════════════════════════════════
   4. SCROLL REVEAL (IntersectionObserver)
════════════════════════════════════════════ */
function initScrollReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;

  const obs = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger siblings
        const siblings = Array.from(entry.target.parentElement.querySelectorAll('.reveal'));
        const idx = siblings.indexOf(entry.target);
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, idx * 80);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

  els.forEach(el => obs.observe(el));
}

/* ════════════════════════════════════════════
   5. EXPANDABLE DEPARTMENT CARDS
════════════════════════════════════════════ */
function initDeptCards() {
  const buttons = document.querySelectorAll('.btn-learn');
  if (!buttons.length) return;

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const dept   = btn.dataset.dept;
      const expand = document.getElementById('expand-' + dept);
      if (!expand) return;

      const isOpen = expand.classList.contains('open');

      // Close ALL
      document.querySelectorAll('.dept-expand.open').forEach(panel => {
        panel.classList.remove('open');
      });
      document.querySelectorAll('.btn-learn.open').forEach(b => {
        b.classList.remove('open');
        b.querySelector('.btn-arrow').textContent = '↓';
      });

      if (!isOpen) {
        expand.classList.add('open');
        btn.classList.add('open');
        btn.querySelector('.btn-arrow').textContent = '↑';

        // Smooth scroll into view
        setTimeout(() => {
          expand.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 100);
      }
    });
  });
}

/* ════════════════════════════════════════════
   6. ANIMATED COUNTERS
════════════════════════════════════════════ */
function initCounters() {
  const counters = document.querySelectorAll('.counter-num');
  if (!counters.length) return;

  let started = false;

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !started) {
        started = true;
        counters.forEach(counter => animateCounter(counter));
        obs.disconnect();
      }
    });
  }, { threshold: 0.4 });

  const section = document.querySelector('.counters-section');
  if (section) obs.observe(section);

  function animateCounter(el) {
    const target   = parseInt(el.dataset.target, 10);
    const duration = 1800;
    const stepTime = 16;
    const steps    = Math.ceil(duration / stepTime);
    let current    = 0;

    const easeOut = t => 1 - Math.pow(1 - t, 3);

    let step = 0;
    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      current = Math.round(easeOut(progress) * target);
      el.textContent = current.toLocaleString();
      if (step >= steps) {
        el.textContent = target.toLocaleString();
        clearInterval(timer);
      }
    }, stepTime);
  }
}

/* ════════════════════════════════════════════
   7. GALLERY LIGHTBOX
════════════════════════════════════════════ */
function initGalleryLightbox() {
  const items    = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('lightbox');
  const lbImg    = document.getElementById('lbImg');
  const lbCap    = document.getElementById('lbCaption');
  const lbClose  = document.getElementById('lbClose');
  const lbPrev   = document.getElementById('lbPrev');
  const lbNext   = document.getElementById('lbNext');

  if (!lightbox || !items.length) return;

  let currentIdx = 0;
  const galleryData = Array.from(items).map(item => ({
    src:     item.dataset.src || item.querySelector('img').src,
    caption: item.dataset.caption || ''
  }));

  function openLightbox(idx) {
    currentIdx = (idx + galleryData.length) % galleryData.length;
    lbImg.src  = galleryData[currentIdx].src;
    lbImg.alt  = galleryData[currentIdx].caption;
    lbCap.textContent = galleryData[currentIdx].caption;
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
    setTimeout(() => { lbImg.src = ''; }, 350);
  }

  items.forEach((item, i) => {
    item.addEventListener('click', () => openLightbox(i));
    item.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') openLightbox(i);
    });
    item.setAttribute('tabindex', '0');
    item.setAttribute('role', 'button');
  });

  lbClose.addEventListener('click', closeLightbox);
  lbPrev.addEventListener('click',  () => openLightbox(currentIdx - 1));
  lbNext.addEventListener('click',  () => openLightbox(currentIdx + 1));

  // Keyboard navigation
  document.addEventListener('keydown', e => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape')      closeLightbox();
    if (e.key === 'ArrowLeft')   openLightbox(currentIdx - 1);
    if (e.key === 'ArrowRight')  openLightbox(currentIdx + 1);
  });

  // Click outside image to close
  lightbox.addEventListener('click', e => {
    if (e.target === lightbox) closeLightbox();
  });
}

/* ════════════════════════════════════════════
   8. BACK TO TOP BUTTON
════════════════════════════════════════════ */
function initBackToTop() {
  const btn = document.getElementById('backTop');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 500);
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ════════════════════════════════════════════
   9. SMOOTH SCROLL for anchor links
════════════════════════════════════════════ */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const targetId = link.getAttribute('href').slice(1);
      const target   = document.getElementById(targetId);
      if (target) {
        e.preventDefault();
        const offset = 80; // navbar height
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });
}