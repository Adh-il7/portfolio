/**
 * ================================================================
 * MUHAMMED ADHIL — PREMIUM PORTFOLIO JAVASCRIPT
 * Version: 1.0
 * Author: Custom built
 * ================================================================
 *
 * TABLE OF CONTENTS
 * 1.  Loading Screen
 * 2.  Cursor Glow Effect
 * 3.  Scroll Progress Indicator
 * 4.  AOS Initialization
 * 5.  Typed.js Typing Animation
 * 6.  tsParticles Background
 * 7.  Navbar Scroll Behavior
 * 8.  Active Navigation Highlighting
 * 9.  Dark / Light Theme Toggle
 * 10. Animated Counters (Stats)
 * 11. Animated Skill Bars
 * 12. Skills Category Filter
 * 13. Project Filtering
 * 14. Contact Form Validation
 * 15. Back to Top Button
 * 16. Ripple Effect on Buttons
 * 17. Footer Copyright Year
 * 18. Smooth Scrolling for anchor links
 * 19. Lazy Image Loading Observer
 * ================================================================
 */

'use strict';

/* ----------------------------------------------------------------
   HELPER: Wait for DOM ready
---------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  initAll();
});

function initAll() {
  initLoadingScreen();
  initCursorGlow();
  initScrollProgress();
  initAOS();
  initTyped();
  initParticles();
  initNavbar();
  initActiveNav();
  initThemeToggle();
  initAnimatedCounters();
  initSkillBars();
  initSkillFilter();
  initProjectFilter();
  initContactForm();
  initBackToTop();
  initRippleEffect();
  initFooterYear();
  initLazyImages();
  initSmoothScroll();
}

/* ================================================================
   1. LOADING SCREEN
================================================================ */
function initLoadingScreen() {
  const screen  = document.getElementById('loading-screen');
  const barEl   = document.getElementById('loader-bar');
  if (!screen || !barEl) return;

  let progress = 0;
  const speed  = 18; // ms between ticks
  const step   = 1.4; // progress per tick

  const timer = setInterval(() => {
    progress = Math.min(progress + step, 100);
    barEl.style.width = progress + '%';

    if (progress >= 100) {
      clearInterval(timer);
      setTimeout(() => {
        screen.classList.add('hide');
        // Remove from DOM after transition
        setTimeout(() => screen.remove(), 700);
      }, 300);
    }
  }, speed);
}

/* ================================================================
   2. CURSOR GLOW EFFECT
================================================================ */
function initCursorGlow() {
  const glow = document.getElementById('cursor-glow');
  const dot  = document.getElementById('cursor-dot');
  if (!glow || !dot) return;

  // Disable on touch devices
  if ('ontouchstart' in window) return;

  let mouseX = 0, mouseY = 0;
  let glowX  = 0, glowY  = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.left = mouseX + 'px';
    dot.style.top  = mouseY + 'px';
  });

  // Smooth glow follow using RAF
  function animateGlow() {
    glowX += (mouseX - glowX) * 0.08;
    glowY += (mouseY - glowY) * 0.08;
    glow.style.left = glowX + 'px';
    glow.style.top  = glowY + 'px';
    requestAnimationFrame(animateGlow);
  }
  requestAnimationFrame(animateGlow);

  // Expand dot on hover over interactive elements
  const interactiveSelectors = 'a, button, .skill-card, .project-card, .glass-card, input, textarea';
  document.querySelectorAll(interactiveSelectors).forEach(el => {
    el.addEventListener('mouseenter', () => {
      dot.style.width  = '20px';
      dot.style.height = '20px';
      dot.style.background = 'rgba(79,140,255,0.5)';
    });
    el.addEventListener('mouseleave', () => {
      dot.style.width  = '10px';
      dot.style.height = '10px';
      dot.style.background = 'var(--color-blue)';
    });
  });
}

/* ================================================================
   3. SCROLL PROGRESS INDICATOR
================================================================ */
function initScrollProgress() {
  const bar = document.getElementById('scroll-progress');
  if (!bar) return;

  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const total    = document.documentElement.scrollHeight - window.innerHeight;
    const pct      = total > 0 ? (scrolled / total) * 100 : 0;
    bar.style.width = pct + '%';
    bar.setAttribute('aria-valuenow', Math.round(pct));
  }, { passive: true });
}

/* ================================================================
   4. AOS INITIALIZATION
================================================================ */
function initAOS() {
  if (typeof AOS === 'undefined') return;
  AOS.init({
    duration: 800,
    easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
    once: true,
    offset: 60,
    delay: 0,
  });
}

/* ================================================================
   5. TYPED.JS TYPING ANIMATION
================================================================ */
function initTyped() {
  const el = document.getElementById('typed-text');
  if (!el || typeof Typed === 'undefined') return;

  new Typed('#typed-text', {
    strings: [
      'Computer Science Student',
      'AI Enthusiast',
      'Machine Learning Developer',
      'Problem Solver',
      'Future Software Engineer',
    ],
    typeSpeed:   55,
    backSpeed:   35,
    backDelay:   1800,
    startDelay:  600,
    loop:        true,
    cursorChar:  '|',
    smartBackspace: true,
  });
}

/* ================================================================
   6. TSPARTICLES BACKGROUND
================================================================ */
async function initParticles() {
  if (typeof tsParticles === 'undefined') return;

  const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
  const particleColor = isDark ? '#4F8CFF' : '#4F8CFF';

  await tsParticles.load('tsparticles', {
    fullScreen: { enable: false },
    background: { color: { value: 'transparent' } },
    fpsLimit: 60,
    particles: {
      number: { value: 70, density: { enable: true, area: 800 } },
      color:  { value: particleColor },
      shape:  { type: 'circle' },
      opacity: {
        value: { min: 0.05, max: 0.25 },
        animation: { enable: true, speed: 1.2, sync: false },
      },
      size: {
        value: { min: 1, max: 3.5 },
        animation: { enable: true, speed: 3, sync: false },
      },
      links: {
        enable: true,
        distance: 130,
        color: particleColor,
        opacity: 0.1,
        width: 1,
      },
      move: {
        enable: true,
        speed: 0.8,
        direction: 'none',
        random: true,
        straight: false,
        outModes: { default: 'out' },
      },
    },
    interactivity: {
      events: {
        onHover: { enable: true, mode: 'grab' },
        onClick: { enable: true, mode: 'push' },
        resize:  { enable: true },
      },
      modes: {
        grab:  { distance: 150, links: { opacity: 0.35 } },
        push:  { quantity: 3 },
        repulse: { distance: 100, duration: 0.4 },
      },
    },
    detectRetina: true,
  });
}

/* ================================================================
   7. NAVBAR SCROLL BEHAVIOR
================================================================ */
function initNavbar() {
  const nav = document.getElementById('mainNav');
  if (!nav) return;

  const SCROLL_THRESHOLD = 50;

  const onScroll = () => {
    if (window.scrollY > SCROLL_THRESHOLD) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // Run on load

  // Close mobile menu on nav-link click
  const navLinks = document.querySelectorAll('.nav-link');
  const navCollapse = document.getElementById('navbarNav');
  if (navCollapse) {
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        const bsCollapse = bootstrap.Collapse.getInstance(navCollapse);
        if (bsCollapse) bsCollapse.hide();
      });
    });
  }
}

/* ================================================================
   8. ACTIVE NAVIGATION HIGHLIGHTING
================================================================ */
function initActiveNav() {
  const sections  = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('#navbarNav .nav-link');
  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          link.removeAttribute('aria-current');
        });
        const active = document.querySelector(`#navbarNav .nav-link[href="#${entry.target.id}"]`);
        if (active) {
          active.classList.add('active');
          active.setAttribute('aria-current', 'page');
        }
      }
    });
  }, { rootMargin: '-50% 0px -45% 0px', threshold: 0 });

  sections.forEach(sec => observer.observe(sec));
}

/* ================================================================
   9. DARK / LIGHT THEME TOGGLE
================================================================ */
function initThemeToggle() {
  const btn    = document.getElementById('theme-toggle');
  const icon   = document.getElementById('theme-icon');
  const html   = document.documentElement;
  if (!btn || !icon) return;

  // Load saved preference
  const savedTheme = localStorage.getItem('portfolioTheme') || 'dark';
  applyTheme(savedTheme);

  btn.addEventListener('click', () => {
    const currentTheme = html.getAttribute('data-theme');
    const newTheme     = currentTheme === 'dark' ? 'light' : 'dark';
    applyTheme(newTheme);
    localStorage.setItem('portfolioTheme', newTheme);
  });

  function applyTheme(theme) {
    html.setAttribute('data-theme', theme);
    if (theme === 'dark') {
      icon.className = 'bi bi-moon-stars-fill';
      btn.setAttribute('title', 'Switch to light mode');
    } else {
      icon.className = 'bi bi-sun-fill';
      btn.setAttribute('title', 'Switch to dark mode');
    }
  }
}

/* ================================================================
   10. ANIMATED COUNTERS (STATS)
================================================================ */
function initAnimatedCounters() {
  const counters = document.querySelectorAll('.stat-number[data-count]');
  if (!counters.length) return;

  const animateCounter = (el, target) => {
    const duration = 1800;
    const start    = performance.now();

    const step = (timestamp) => {
      const elapsed  = timestamp - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out quart
      const ease = 1 - Math.pow(1 - progress, 4);
      el.textContent = Math.floor(ease * target);
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target + '+';
    };
    requestAnimationFrame(step);
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = parseInt(entry.target.dataset.count, 10);
        animateCounter(entry.target, target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(el => observer.observe(el));
}

/* ================================================================
   11. ANIMATED SKILL BARS
================================================================ */
function initSkillBars() {
  const bars = document.querySelectorAll('.skill-bar[data-width]');
  if (!bars.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const width = entry.target.dataset.width;
        // Small delay for visual polish
        setTimeout(() => {
          entry.target.style.width = width + '%';
        }, 150);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  bars.forEach(bar => observer.observe(bar));
}

/* ================================================================
   12. SKILLS CATEGORY FILTER
================================================================ */
function initSkillFilter() {
  const tabs  = document.querySelectorAll('.skill-tab-btn');
  const items = document.querySelectorAll('.skill-item');
  if (!tabs.length || !items.length) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // Update active tab
      tabs.forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      const category = tab.dataset.category;

      items.forEach(item => {
        const itemCat = item.dataset.category || '';
        const match   = category === 'all' || itemCat === category;
        item.classList.toggle('hidden', !match);
      });
    });
  });
}

/* ================================================================
   13. PROJECT FILTERING
================================================================ */
function initProjectFilter() {
  const btns  = document.querySelectorAll('.filter-btn');
  const items = document.querySelectorAll('.project-item');
  if (!btns.length || !items.length) return;

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active button
      btns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');

      const filter = btn.dataset.filter;

      items.forEach(item => {
        const cats  = (item.dataset.category || '').split(' ');
        const match = filter === 'all' || cats.includes(filter);

        if (match) {
          item.classList.remove('hidden');
          item.style.animation = 'fadeInUp 0.4s ease forwards';
        } else {
          item.classList.add('hidden');
          item.style.animation = '';
        }
      });
    });
  });
}

/* ================================================================
   14. CONTACT FORM VALIDATION
================================================================ */
function initContactForm() {
  const form       = document.getElementById('contactForm');
  const submitBtn  = document.getElementById('submitBtn');
  const successMsg = document.getElementById('formSuccess');
  if (!form || !submitBtn || !successMsg) return;

  const submitText    = submitBtn.querySelector('.submit-text');
  const submitLoading = submitBtn.querySelector('.submit-loading');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    e.stopPropagation();

    // Clear previous validation
    form.querySelectorAll('.is-invalid').forEach(el => el.classList.remove('is-invalid'));
    form.querySelectorAll('.is-valid').forEach(el => el.classList.remove('is-valid'));

    let isValid = true;

    // Name validation
    const nameInput = document.getElementById('contactName');
    if (!nameInput.value.trim() || nameInput.value.trim().length < 2) {
      markInvalid(nameInput, 'Please enter your full name (at least 2 characters).');
      isValid = false;
    } else {
      markValid(nameInput);
    }

    // Email validation
    const emailInput = document.getElementById('contactEmail');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailInput.value.trim() || !emailRegex.test(emailInput.value.trim())) {
      markInvalid(emailInput, 'Please enter a valid email address.');
      isValid = false;
    } else {
      markValid(emailInput);
    }

    // Subject validation
    const subjectInput = document.getElementById('contactSubject');
    if (!subjectInput.value.trim() || subjectInput.value.trim().length < 3) {
      markInvalid(subjectInput, 'Please enter a subject (at least 3 characters).');
      isValid = false;
    } else {
      markValid(subjectInput);
    }

    // Message validation
    const msgInput = document.getElementById('contactMessage');
    if (!msgInput.value.trim() || msgInput.value.trim().length < 10) {
      markInvalid(msgInput, 'Please enter your message (at least 10 characters).');
      isValid = false;
    } else {
      markValid(msgInput);
    }

    if (!isValid) return;

    // Simulate sending (show loading state)
    setLoading(true);

    // Simulate async request (replace with real fetch/email API)
    await new Promise(resolve => setTimeout(resolve, 1800));

    setLoading(false);
    form.reset();

    // Remove valid states
    form.querySelectorAll('.is-valid').forEach(el => el.classList.remove('is-valid'));

    // Show success message
    successMsg.classList.remove('d-none');
    setTimeout(() => successMsg.classList.add('d-none'), 6000);
  });

  function markInvalid(input, message) {
    input.classList.add('is-invalid');
    const feedback = input.parentElement.querySelector('.invalid-feedback');
    if (feedback) feedback.textContent = message;
  }

  function markValid(input) {
    input.classList.add('is-valid');
  }

  function setLoading(state) {
    if (state) {
      submitBtn.disabled = true;
      submitText.classList.add('d-none');
      submitLoading.classList.remove('d-none');
    } else {
      submitBtn.disabled = false;
      submitText.classList.remove('d-none');
      submitLoading.classList.add('d-none');
    }
  }

  // Real-time validation feedback on input change
  const inputs = form.querySelectorAll('input, textarea');
  inputs.forEach(input => {
    input.addEventListener('input', () => {
      if (input.classList.contains('is-invalid')) {
        if (input.value.trim()) {
          input.classList.remove('is-invalid');
          input.classList.add('is-valid');
        }
      }
    });
  });
}

/* ================================================================
   15. BACK TO TOP BUTTON
================================================================ */
function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;

  const SHOW_AFTER = 400;

  window.addEventListener('scroll', () => {
    if (window.scrollY > SHOW_AFTER) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ================================================================
   16. RIPPLE EFFECT ON BUTTONS
================================================================ */
function initRippleEffect() {
  document.querySelectorAll('.ripple-btn').forEach(btn => {
    btn.addEventListener('click', function (e) {
      const rect    = btn.getBoundingClientRect();
      const size    = Math.max(rect.width, rect.height) * 2;
      const x       = e.clientX - rect.left - size / 2;
      const y       = e.clientY - rect.top  - size / 2;

      const ripple  = document.createElement('span');
      ripple.className = 'ripple-wave';
      ripple.style.cssText = `
        width: ${size}px;
        height: ${size}px;
        left: ${x}px;
        top: ${y}px;
      `;

      btn.appendChild(ripple);
      ripple.addEventListener('animationend', () => ripple.remove());
    });
  });
}

/* ================================================================
   17. FOOTER COPYRIGHT YEAR
================================================================ */
function initFooterYear() {
  const yearEl = document.getElementById('current-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

/* ================================================================
   18. SMOOTH SCROLLING
================================================================ */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href    = this.getAttribute('href');
      const target  = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      const offset = 80; // navbar height
      const top    = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
}

/* ================================================================
   19. LAZY IMAGE LOADING OBSERVER
================================================================ */
function initLazyImages() {
  const images = document.querySelectorAll('img[loading="lazy"]');
  if (!('IntersectionObserver' in window)) return;

  const imgObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.classList.add('img-loaded');
        imgObserver.unobserve(img);
      }
    });
  }, { rootMargin: '50px' });

  images.forEach(img => imgObserver.observe(img));
}
