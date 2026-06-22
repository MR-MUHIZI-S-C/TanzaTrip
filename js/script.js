/* ============================================================
   TanzaTrip v2 — Main JavaScript
   Features: Dark mode, Language toggle (EN/SW), Scroll reveal,
             Navbar effects, Form validation, Progress bar
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {
  'use strict';

  /* ----- 1. DOM References ----- */
  const html = document.documentElement;
  const navbar = document.querySelector('.navbar');
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  const darkToggle = document.getElementById('darkToggle');
  const langToggle = document.getElementById('langToggle');
  const scrollProgress = document.getElementById('scrollProgress');
  const backToTop = document.getElementById('backToTop');
  const currentPage = document.body.getAttribute('data-page') || 'home';

  /* ----- 2. Translation Data (English / Swahili) ----- */
  const translations = {
    en: {
      nav: { home: 'Home', about: 'About', requirements: 'Requirements', design: 'Design', evaluation: 'Evaluation', designFinal: 'Final Design', conclusion: 'Conclusion' },
      hero: { badge: 'HCI Case Study 2026', title: 'Tanza', titleSpan: 'Trip', subtitle: 'Explore, compare, and simulate booking tourist destinations across Tanzania — from the plains of Serengeti to the shores of Zanzibar.', cta: 'Explore Project', ctaAlt: 'Learn More' },
      footer: { desc: 'A Human-Computer Interaction case study project exploring usability principles in tourism platform design for Tanzania. Developed by Group 4.', quickLinks: 'Quick Links', members: 'Group 4', rights: 'All rights reserved. Academic HCI Project.' },
      dark: 'Dark', light: 'Light', lang: 'SW', backToTop: 'Back to top', sent: 'Sent!', loading: 'Loading...'
    },
    sw: {
      nav: { home: 'Nyumbani', about: 'Kuhusu', requirements: 'Mahitaji', design: 'Muundo', evaluation: 'Tathmini', designFinal: 'Muundo Mwisho', conclusion: 'Hitimisho' },
      hero: { badge: 'Utafiti wa HCI 2026', title: 'Tanza', titleSpan: 'Trip', subtitle: 'Chunguza, linganisha, na uige usafiri wa vivutyo vya utalii Tanzania — kutoka nyanda za Serengeti hadi fuo za Zanzibar.', cta: 'Chunguza Mradi', ctaAlt: 'Jifunze Zaidi' },
      footer: { desc: 'Mradi wa kimasomo wa HCI unaochunguza kanuni za urahisi wa matumizi katika kubuni jukwaa la utalii la Tanzania. Imeandaliwa na Kundi la 4.', quickLinks: 'Viungo', members: 'Kundi la 4', rights: 'Haki zote zimehifadhiwa. Mradi wa HCI wa Kitasome.' },
      dark: 'Giza', light: 'Mwanga', lang: 'EN', backToTop: 'Rudi Juu', sent: 'Imetumwa!', loading: 'Inapakia...'
    }
  };

  let currentLang = localStorage.getItem('tanzatrip-lang') || 'en';

  /* ----- 3. Language Translation Function ----- */
  function applyLanguage(lang) {
    const t = translations[lang];
    if (!t) return;

    // Update all elements with data-i18n attribute
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      const key = el.getAttribute('data-i18n');
      const keys = key.split('.');
      let val = t;
      keys.forEach(function (k) { if (val) val = val[k]; });
      if (val) {
        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
          el.placeholder = val;
        } else {
          el.textContent = val;
        }
      }
    });

    // Update language toggle button
    if (langToggle) {
      const otherLang = lang === 'en' ? 'SW' : 'EN';
      langToggle.textContent = otherLang;
      langToggle.setAttribute('aria-label', lang === 'en' ? 'Switch to Swahili' : 'Switch to English');
    }

    // Update dark toggle label
    updateDarkToggleLabel();

    // Update back-to-top aria-label
    if (backToTop) {
      backToTop.setAttribute('aria-label', t.backToTop);
      backToTop.title = t.backToTop;
    }

    currentLang = lang;
    localStorage.setItem('tanzatrip-lang', lang);
  }

  /* ----- 4. Language Toggle Event ----- */
  if (langToggle) {
    langToggle.addEventListener('click', function () {
      const newLang = currentLang === 'en' ? 'sw' : 'en';
      applyLanguage(newLang);
    });
  }

  /* ----- 5. Dark Mode ----- */
  function getPreferredTheme() {
    const stored = localStorage.getItem('tanzatrip-theme');
    if (stored) return stored;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function setTheme(theme) {
    if (theme === 'dark') {
      html.setAttribute('data-theme', 'dark');
    } else {
      html.removeAttribute('data-theme');
    }
    localStorage.setItem('tanzatrip-theme', theme);
    updateDarkToggleLabel();
  }

  function updateDarkToggleLabel() {
    if (!darkToggle) return;
    const isDark = html.getAttribute('data-theme') === 'dark';
    const t = translations[currentLang];
    if (t) {
      darkToggle.textContent = isDark ? t.light : t.dark;
      darkToggle.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
    }
    // Toggle icon
    const icon = darkToggle.querySelector('.toggle-icon');
    if (icon) icon.textContent = isDark ? '\u2600' : '\u263E';
  }

  if (darkToggle) {
    darkToggle.addEventListener('click', function () {
      const isDark = html.getAttribute('data-theme') === 'dark';
      setTheme(isDark ? 'light' : 'dark');
    });
  }

  // Apply saved/initial theme
  setTheme(getPreferredTheme());

  /* ----- 6. Mobile Hamburger ----- */
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', function () {
      hamburger.classList.toggle('active');
      navLinks.classList.toggle('open');
      const expanded = hamburger.classList.contains('active');
      hamburger.setAttribute('aria-expanded', expanded);
    });

    // Close menu when a nav link is clicked
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        hamburger.classList.remove('active');
        navLinks.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });

    // Close menu when clicking outside
    document.addEventListener('click', function (e) {
      if (!navbar.contains(e.target) && navLinks.classList.contains('open')) {
        hamburger.classList.remove('active');
        navLinks.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ----- 7. Scroll Progress Bar ----- */
  if (scrollProgress) {
    window.addEventListener('scroll', function () {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      scrollProgress.style.width = progress + '%';
    });
  }

  /* ----- 8. Back to Top Button ----- */
  if (backToTop) {
    window.addEventListener('scroll', function () {
      if (window.pageYOffset > 400) {
        backToTop.classList.add('visible');
      } else {
        backToTop.classList.remove('visible');
      }
    });

    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ----- 9. Scroll Reveal (Intersection Observer) ----- */
  const revealElements = document.querySelectorAll(
    '.fade-in, .fade-in-left, .fade-in-right, .fade-in-up, ' +
    '.card, .usability-card, .stage-card, .member-card, ' +
    '.step-item, .comparison-item, .req-card, .timeline-item, ' +
    '.dest-card, .highlight-box'
  );

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.08,
      rootMargin: '0px 0px -60px 0px'
    });

    revealElements.forEach(function (el) {
      // Ensure element has at least one animation class
      if (!el.classList.contains('fade-in') &&
          !el.classList.contains('fade-in-left') &&
          !el.classList.contains('fade-in-right') &&
          !el.classList.contains('fade-in-up')) {
        el.classList.add('fade-in');
      }
      observer.observe(el);
    });
  } else {
    // Fallback for older browsers
    revealElements.forEach(function (el) {
      el.classList.add('visible');
    });
  }

  /* ----- 10. Active Nav Link Highlighting ----- */
  const navAnchors = document.querySelectorAll('.nav-links a');
  navAnchors.forEach(function (a) {
    const href = a.getAttribute('href');
    if (href) {
      const hrefPage = href.replace('.html', '').replace('./', '').replace(/\/$/, '');
      if (hrefPage === currentPage || (currentPage === 'home' && (href === 'index.html' || href === '/' || href === ''))) {
        a.classList.add('active');
      }
    }
  });

  // Handle index.html active
  const homeLink = document.querySelector('.nav-links a[href="index.html"], .nav-links a[href="./index.html"], .nav-links a[href="/"]');
  if (homeLink && currentPage === 'home') {
    homeLink.classList.add('active');
  }

  /* ----- 11. Navbar Scroll Shadow ----- */
  function updateNavbar() {
    if (window.pageYOffset > 20) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', updateNavbar);
  updateNavbar(); // Initial check

  /* ----- 12. Initial Language Apply ----- */
  applyLanguage(currentLang);

  /* ----- 13. Form Validation ----- */
  const forms = document.querySelectorAll('.needs-validation');
  forms.forEach(function (form) {
    form.addEventListener('submit', function (e) {
      let valid = true;
      const inputs = form.querySelectorAll('.form-control[required]');

      inputs.forEach(function (input) {
        const errorEl = input.parentElement.querySelector('.error-message');
        if (!input.value.trim()) {
          input.classList.add('error');
          if (errorEl) errorEl.classList.add('visible');
          valid = false;
        } else {
          input.classList.remove('error');
          if (errorEl) errorEl.classList.remove('visible');
        }
      });

      if (!valid) {
        e.preventDefault();
        const firstError = form.querySelector('.form-control.error');
        if (firstError) firstError.focus();
      } else {
        // Button loading feedback
        e.preventDefault(); // Stop actual submission for demo
        const btn = form.querySelector('.btn');
        if (btn) {
          const t = translations[currentLang];
          btn.classList.add('btn-loading');
          const originalHTML = btn.innerHTML;
          btn.innerHTML = t.loading || 'Loading...';

          setTimeout(function () {
            btn.classList.remove('btn-loading');
            btn.innerHTML = (t.sent || 'Sent!') + ' \u2713';
            setTimeout(function () {
              btn.innerHTML = originalHTML;
            }, 1500);
          }, 1200);
        }
      }
    });

    // Real-time validation clearing
    form.querySelectorAll('.form-control').forEach(function (input) {
      input.addEventListener('input', function () {
        this.classList.remove('error');
        const errorEl = this.parentElement.querySelector('.error-message');
        if (errorEl) errorEl.classList.remove('visible');
      });
    });
  });

  /* ----- 14. Smooth Scroll for Anchor Links ----- */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId && targetId.length > 1) {
        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });

  /* ----- 15. Console Branding ----- */
  console.log('%c TanzaTrip v2 ', 'background: #2E7D32; color: white; font-size: 1.4rem; padding: 8px 16px; border-radius: 8px; font-weight: bold;');
  console.log('%c HCI Case Study 2026 | Group 4 ', 'font-size: 0.9rem; color: #4CAF50;');
});

/* ----- 16. Booking Simulation (3-Step Form) ----- */
var currentStep = 1;

function nextStep(step) {
  if (!validateStep(step)) return;
  document.querySelector('.form-step.active').classList.remove('active');
  document.querySelector('.step-indicator .step.active').classList.remove('active');
  currentStep = step + 1;
  document.querySelector('.form-step[data-step="' + currentStep + '"]').classList.add('active');
  var indicator = document.querySelectorAll('.step-indicator .step');
  indicator[step - 1].classList.add('done');
  indicator[currentStep - 1].classList.add('active');
  if (currentStep === 3) fillSummary();
}

function prevStep(step) {
  document.querySelector('.form-step.active').classList.remove('active');
  document.querySelector('.step-indicator .step.active').classList.remove('active');
  currentStep = step - 1;
  document.querySelector('.form-step[data-step="' + currentStep + '"]').classList.add('active');
  document.querySelectorAll('.step-indicator .step')[currentStep - 1].classList.add('active');
}

function validateStep(step) {
  var valid = true;
  var formStep = document.querySelector('.form-step[data-step="' + step + '"]');
  var inputs = formStep.querySelectorAll('[required]');
  inputs.forEach(function (input) {
    input.classList.remove('error');
    input.nextElementSibling && input.nextElementSibling.classList && input.nextElementSibling.classList.remove('visible');
    if (!input.value || (input.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value))) {
      input.classList.add('error');
      if (input.nextElementSibling && input.nextElementSibling.classList) {
        var msg = input.type === 'email' ? 'Please enter a valid email.' : 'This field is required.';
        input.nextElementSibling.textContent = msg;
        input.nextElementSibling.classList.add('visible');
      }
      valid = false;
    }
  });
  return valid;
}

function fillSummary() {
  document.getElementById('summaryDestination').textContent = document.getElementById('destination').value;
  document.getElementById('summaryDate').textContent = document.getElementById('checkin').value;
  document.getElementById('summaryGuests').textContent = document.getElementById('guests').value;
  document.getElementById('summaryName').textContent = document.getElementById('fullname').value || '—';
  document.getElementById('summaryEmail').textContent = document.getElementById('email').value || '—';
  document.getElementById('summaryPhone').textContent = document.getElementById('phone').value || '—';
  document.getElementById('summaryRequests').textContent = document.getElementById('requests').value || 'None';
}

(function () {
  var bookingForm = document.getElementById('bookingForm');
  if (!bookingForm) return;
  bookingForm.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!validateStep(3)) return;
    document.getElementById('bookingForm').style.display = 'none';
    document.querySelector('.highlight-box').style.display = 'none';
    document.getElementById('bookingSuccess').style.display = 'block';
  });
})();

function resetBooking() {
  currentStep = 1;
  document.getElementById('bookingForm').style.display = 'block';
  document.querySelector('.highlight-box').style.display = 'block';
  document.getElementById('bookingSuccess').style.display = 'none';
  document.querySelectorAll('.form-step').forEach(function (s) { s.classList.remove('active'); });
  document.querySelector('.form-step[data-step="1"]').classList.add('active');
  document.querySelectorAll('.step-indicator .step').forEach(function (s) { s.classList.remove('active', 'done'); });
  document.querySelector('.step-indicator .step:first-child').classList.add('active');
  document.getElementById('bookingForm').reset();
  window.scrollTo({ top: document.querySelector('.step-indicator').offsetTop - 100, behavior: 'smooth' });
}
