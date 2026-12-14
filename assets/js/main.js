/* Metronova Scintific Research — Site Scripts */
(function () {
  'use strict';

  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* -- Mobile / Drawer Navigation ------------------------------------------ */
  var header = document.querySelector('.site-header');
  var toggle = document.querySelector('.nav__toggle');
  var drawer = document.querySelector('.nav-drawer');
  var backdrop = document.querySelector('.nav-backdrop');

  if (!backdrop) {
    backdrop = document.createElement('div');
    backdrop.className = 'nav-backdrop';
    backdrop.setAttribute('aria-hidden', 'true');
    document.body.appendChild(backdrop);
  }

  var closeMenu = function () {
    if (!header || !header.classList.contains('is-open')) return;
    header.classList.remove('is-open');
    document.body.classList.remove('nav-open');
    if (toggle) toggle.setAttribute('aria-expanded', 'false');
    if (drawer) drawer.setAttribute('aria-hidden', 'true');
  };

  var openMenu = function () {
    if (!header) return;
    header.classList.add('is-open');
    document.body.classList.add('nav-open');
    if (toggle) toggle.setAttribute('aria-expanded', 'true');
    if (drawer) drawer.setAttribute('aria-hidden', 'false');
  };

  if (toggle && header) {
    toggle.addEventListener('click', function () {
      if (header.classList.contains('is-open')) {
        closeMenu();
      } else {
        openMenu();
      }
    });
  }

  if (backdrop) {
    backdrop.addEventListener('click', closeMenu);
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeMenu();
  });

  window.addEventListener('resize', function () {
    if (window.innerWidth > 1080) closeMenu();
  });

  if (drawer) {
    drawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });
  }

  /* -- Active Nav Link ----------------------------------------------------- */
  (function setActiveLink() {
    var path = window.location.pathname.replace(/\/index\.html$/, '/');
    var current = path.split('/').pop() || 'index.html';
    var hash = window.location.hash;

    document.querySelectorAll('.nav__links a, .nav-drawer a').forEach(function (link) {
      var href = link.getAttribute('href') || '';
      var parts = href.split('#');
      var file = parts[0].split('/').pop();
      var linkHash = parts[1] ? '#' + parts[1] : '';

      var isMatch = false;
      if (linkHash && current === file && hash === linkHash) {
        isMatch = true;
      } else if (!linkHash && file === current && !(current === 'industries.html' && hash)) {
        isMatch = true;
      }

      link.classList.toggle('is-active', isMatch);
      if (isMatch) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  })();

  /* -- Scroll Reveal ------------------------------------------------------- */
  var revealEls = document.querySelectorAll('[data-reveal]');
  if (revealEls.length) {
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealEls.forEach(function (el) {
        el.classList.add('is-visible');
      });
    } else {
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            var delay = Number(entry.target.getAttribute('data-reveal-delay') || 0);
            if (delay) {
              setTimeout(function () {
                entry.target.classList.add('is-visible');
              }, delay);
            } else {
              entry.target.classList.add('is-visible');
            }
            observer.unobserve(entry.target);
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -32px 0px' }
      );
      revealEls.forEach(function (el) {
        observer.observe(el);
      });
    }
  }

  /* -- Footer Year --------------------------------------------------------- */
  var yearEl = document.querySelector('[data-year]');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
