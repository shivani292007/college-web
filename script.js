/* ══════════════════════════════════════════════════════
   STAR COLLEGE — script.js
   ══════════════════════════════════════════════════════ */

(function () {
  'use strict';

  /* ── Navbar: scroll effect + hamburger ──────────────── */
  const navbar    = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');
  const backToTop = document.getElementById('backToTop');

  function onScroll() {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
      backToTop.classList.add('visible');
    } else {
      navbar.classList.remove('scrolled');
      backToTop.classList.remove('visible');
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run on load

  hamburger.addEventListener('click', function () {
    const open = navLinks.classList.toggle('open');
    hamburger.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });

  // Close menu on nav-link click
  navLinks.querySelectorAll('.nav-link').forEach(function (link) {
    link.addEventListener('click', function () {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // Close menu on outside click
  document.addEventListener('click', function (e) {
    if (navLinks.classList.contains('open') &&
        !navLinks.contains(e.target) &&
        !hamburger.contains(e.target)) {
      navLinks.classList.remove('open');
      hamburger.classList.remove('open');
      document.body.style.overflow = '';
    }
  });

  /* ── Back to Top ─────────────────────────────────────── */
  backToTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ── Hero Particles ──────────────────────────────────── */
  (function initParticles() {
    const canvas = document.createElement('canvas');
    canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;';
    document.getElementById('particles').appendChild(canvas);

    const ctx = canvas.getContext('2d');
    let W, H, particles = [];
    const COUNT = 80;

    function resize() {
      W = canvas.width  = canvas.offsetWidth;
      H = canvas.height = canvas.offsetHeight;
    }

    window.addEventListener('resize', resize);
    resize();

    function rand(min, max) { return Math.random() * (max - min) + min; }

    function createParticle() {
      return {
        x: rand(0, W),
        y: rand(0, H),
        r: rand(0.4, 1.8),
        vx: rand(-0.2, 0.2),
        vy: rand(-0.35, -0.1),
        alpha: rand(0.1, 0.55),
        gold: Math.random() > 0.65,
      };
    }

    for (let i = 0; i < COUNT; i++) particles.push(createParticle());

    function draw() {
      ctx.clearRect(0, 0, W, H);
      particles.forEach(function (p, i) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -4 || p.x < -4 || p.x > W + 4) {
          particles[i] = createParticle();
          particles[i].y = H + 4;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.gold
          ? `rgba(201,168,76,${p.alpha})`
          : `rgba(255,255,255,${p.alpha})`;
        ctx.fill();
      });
      requestAnimationFrame(draw);
    }
    draw();
  })();

  /* ── Scroll Reveal ───────────────────────────────────── */
  const revealEls = document.querySelectorAll('.reveal-section, .reveal-card');

  const revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealEls.forEach(function (el) { revealObserver.observe(el); });

  /* ── Animated Counters ───────────────────────────────── */
  const statNumbers = document.querySelectorAll('.stat-number');

  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-target'), 10);
    const duration = 1800;
    const startTime = performance.now();

    function update(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target).toLocaleString();
      if (progress < 1) requestAnimationFrame(update);
      else el.textContent = target.toLocaleString();
    }
    requestAnimationFrame(update);
  }

  const counterObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        statNumbers.forEach(animateCounter);
        counterObserver.disconnect();
      }
    });
  }, { threshold: 0.4 });

  const statsSection = document.getElementById('statsSection');
  if (statsSection) counterObserver.observe(statsSection);

  /* ── Testimonials Carousel ───────────────────────────── */
  const track = document.getElementById('testimonialTrack');
  const dots  = document.querySelectorAll('.tdot');
  let currentIdx = 0;
  let autoTimer;

  function goTo(idx) {
    currentIdx = idx;
    const offset = currentIdx * (100 + 2); // 100% + gap in percentage terms
    track.style.transform = `translateX(calc(-${currentIdx * 100}% - ${currentIdx * 24}px))`;
    dots.forEach(function (d, i) {
      d.classList.toggle('active', i === currentIdx);
    });
  }

  dots.forEach(function (dot) {
    dot.addEventListener('click', function () {
      clearInterval(autoTimer);
      goTo(parseInt(this.getAttribute('data-idx'), 10));
      startAuto();
    });
  });

  function startAuto() {
    autoTimer = setInterval(function () {
      goTo((currentIdx + 1) % dots.length);
    }, 5000);
  }

  if (track && dots.length) {
    goTo(0);
    startAuto();
  }

  /* ── Recruiter chips hover stagger ──────────────────── */
  const chips = document.querySelectorAll('.recruiter-chip');
  chips.forEach(function (chip, i) {
    chip.style.transitionDelay = (i * 0.03) + 's';
  });

  /* ── Active nav link on scroll ───────────────────────── */
  const sections = document.querySelectorAll('section[id]');
  const navLinkEls = document.querySelectorAll('.nav-link');

  const activeObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinkEls.forEach(function (link) {
          link.classList.toggle(
            'active',
            link.getAttribute('href') === id + '.html' ||
            (id === 'hero' && link.getAttribute('href') === 'index.html')
          );
        });
      }
    });
  }, { threshold: 0.5 });

  sections.forEach(function (sec) { activeObserver.observe(sec); });

  /* ── Smooth internal anchor links ───────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ── Glassmorphism tilt on feature cards ─────────────── */
  document.querySelectorAll('.feature-card, .dept-card').forEach(function (card) {
    card.addEventListener('mousemove', function (e) {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width  - 0.5;
      const y = (e.clientY - rect.top)  / rect.height - 0.5;
      card.style.transform = `translateY(-6px) rotateX(${-y * 6}deg) rotateY(${x * 6}deg)`;
    });
    card.addEventListener('mouseleave', function () {
      card.style.transform = '';
    });
  });

})();