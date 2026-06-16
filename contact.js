/* ============================================================
   STAR COLLEGE – Contact Page JavaScript
   Features: Navbar scroll, Mobile menu, Particles, Scroll reveal,
             Form validation, Success popup, FAQ accordion,
             Back to top, Smooth scroll
   ============================================================ */

(function () {
  'use strict';

  /* ── NAVBAR SCROLL ───────────────────────────────────────── */
  const navbar = document.getElementById('navbar');

  function handleNavbarScroll() {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', handleNavbarScroll, { passive: true });
  handleNavbarScroll();

  /* ── MOBILE MENU ─────────────────────────────────────────── */
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');

  hamburger.addEventListener('click', function () {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
    document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
  });

  // Close menu when a link is clicked
  navLinks.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // Close menu on outside click
  document.addEventListener('click', function (e) {
    if (!navbar.contains(e.target)) {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
      document.body.style.overflow = '';
    }
  });

  /* ── HERO PARTICLES ──────────────────────────────────────── */
  function createParticles() {
    const container = document.getElementById('heroParticles');
    if (!container) return;

    const count = window.innerWidth < 600 ? 18 : 36;

    for (let i = 0; i < count; i++) {
      const p = document.createElement('div');
      p.className = 'particle';

      const size    = Math.random() * 3 + 1;
      const left    = Math.random() * 100;
      const delay   = Math.random() * 12;
      const dur     = Math.random() * 10 + 8;

      p.style.cssText = `
        width: ${size}px;
        height: ${size}px;
        left: ${left}%;
        animation-duration: ${dur}s;
        animation-delay: -${delay}s;
        opacity: 0;
      `;
      container.appendChild(p);
    }
  }
  createParticles();

  /* ── SCROLL REVEAL ───────────────────────────────────────── */
  const revealTargets = [
    '.info-card',
    '.dept-card',
    '.faq-item',
    '.social-card',
    '.form-left',
    '.form-right',
    '.cta-content',
    '.section-header',
  ];

  function addRevealClass() {
    revealTargets.forEach(function (sel) {
      document.querySelectorAll(sel).forEach(function (el) {
        if (!el.classList.contains('reveal')) {
          el.classList.add('reveal');
        }
      });
    });
  }
  addRevealClass();

  const revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        // Staggered delay for grid items
        const siblings = Array.from(entry.target.parentElement.children);
        const index    = siblings.indexOf(entry.target);
        const delay    = parseInt(entry.target.dataset.delay || 0, 10) || index * 80;

        setTimeout(function () {
          entry.target.classList.add('visible');
        }, delay);

        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px',
  });

  function observeRevealEls() {
    document.querySelectorAll('.reveal').forEach(function (el) {
      revealObserver.observe(el);
    });
  }
  observeRevealEls();

  /* ── CONTACT FORM VALIDATION ─────────────────────────────── */
  const form = document.getElementById('contactForm');

  const fields = {
    fullName : { el: document.getElementById('fullName'), err: document.getElementById('fullNameError') },
    email    : { el: document.getElementById('email'),    err: document.getElementById('emailError')    },
    phone    : { el: document.getElementById('phone'),    err: document.getElementById('phoneError')    },
    subject  : { el: document.getElementById('subject'),  err: document.getElementById('subjectError')  },
    message  : { el: document.getElementById('message'),  err: document.getElementById('messageError')  },
  };

  function showError(field, msg) {
    field.el.classList.add('error');
    field.err.textContent = msg;
  }

  function clearError(field) {
    field.el.classList.remove('error');
    field.err.textContent = '';
  }

  function validateField(key, value) {
    const field = fields[key];

    switch (key) {
      case 'fullName':
        if (!value.trim()) {
          showError(field, 'Full name is required.'); return false;
        }
        if (value.trim().length < 3) {
          showError(field, 'Please enter your full name.'); return false;
        }
        break;

      case 'email':
        if (!value.trim()) {
          showError(field, 'Email address is required.'); return false;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) {
          showError(field, 'Please enter a valid email address.'); return false;
        }
        break;

      case 'phone':
        if (!value.trim()) {
          showError(field, 'Phone number is required.'); return false;
        }
        if (!/^[\d\s\+\-\(\)]{7,15}$/.test(value.trim())) {
          showError(field, 'Please enter a valid phone number.'); return false;
        }
        break;

      case 'subject':
        if (!value) {
          showError(field, 'Please select a subject.'); return false;
        }
        break;

      case 'message':
        if (!value.trim()) {
          showError(field, 'Message is required.'); return false;
        }
        if (value.trim().length < 20) {
          showError(field, 'Message must be at least 20 characters.'); return false;
        }
        break;

      default:
        break;
    }

    clearError(field);
    return true;
  }

  // Real-time validation
  Object.keys(fields).forEach(function (key) {
    const fieldObj = fields[key];
    const eventType = key === 'subject' ? 'change' : 'input';

    fieldObj.el.addEventListener(eventType, function () {
      validateField(key, fieldObj.el.value);
    });

    fieldObj.el.addEventListener('blur', function () {
      validateField(key, fieldObj.el.value);
    });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    let valid = true;

    Object.keys(fields).forEach(function (key) {
      const ok = validateField(key, fields[key].el.value);
      if (!ok) valid = false;
    });

    if (!valid) return;

    // Simulate submission (with small delay for authenticity)
    const submitBtn = form.querySelector('[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';

    setTimeout(function () {
      submitBtn.disabled = false;
      submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';

      // Reset form
      form.reset();
      Object.keys(fields).forEach(function (key) { clearError(fields[key]); });

      // Show popup
      showPopup();
    }, 1200);
  });

  /* ── SUCCESS POPUP ───────────────────────────────────────── */
  const popup     = document.getElementById('successPopup');
  const closeBtn  = document.getElementById('closePopup');

  function showPopup() {
    popup.classList.add('visible');
    document.body.style.overflow = 'hidden';
  }

  function hidePopup() {
    popup.classList.remove('visible');
    document.body.style.overflow = '';
  }

  closeBtn.addEventListener('click', hidePopup);

  popup.addEventListener('click', function (e) {
    if (e.target === popup) hidePopup();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && popup.classList.contains('visible')) hidePopup();
  });

  /* ── FAQ ACCORDION ───────────────────────────────────────── */
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(function (item) {
    const question = item.querySelector('.faq-question');

    question.addEventListener('click', function () {
      const isOpen = item.classList.contains('open');

      // Close all first
      faqItems.forEach(function (i) {
        i.classList.remove('open');
        i.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
      });

      // Toggle clicked
      if (!isOpen) {
        item.classList.add('open');
        question.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ── BACK TO TOP ─────────────────────────────────────────── */
  const backToTopBtn = document.getElementById('backToTop');

  window.addEventListener('scroll', function () {
    if (window.scrollY > 400) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  }, { passive: true });

  backToTopBtn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ── SMOOTH SCROLL for anchor links ─────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;

      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();
      const offsetTop = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: offsetTop, behavior: 'smooth' });
    });
  });

  /* ── ACTIVE NAV LINK (already set in HTML, but guard) ────── */
  // Ensure contact link stays active
  document.querySelectorAll('.nav-links a').forEach(function (link) {
    if (link.getAttribute('href') === 'contact.html') {
      link.classList.add('active');
    }
  });

})();