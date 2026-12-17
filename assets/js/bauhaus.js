(function () {
  'use strict';

  var root = document.documentElement;
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hasIO = 'IntersectionObserver' in window;

  /* Mobile navigation */
  var toggle = document.querySelector('.menu-toggle');
  var links = document.getElementById('nav-links');
  if (toggle && links) {
    var setOpen = function (open) {
      links.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', toggle.getAttribute(open ? 'data-label-close' : 'data-label-open') || (open ? 'Close menu' : 'Open menu'));
    };
    toggle.addEventListener('click', function () {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });
    links.addEventListener('click', function (e) {
      if (e.target.closest('a')) setOpen(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        toggle.focus();
      }
    });
    document.addEventListener('click', function (e) {
      if (toggle.getAttribute('aria-expanded') === 'true' && !e.target.closest('.topbar')) setOpen(false);
    });
    if (window.matchMedia) {
      var desktop = window.matchMedia('(min-width: 961px)');
      var onChange = function () { if (desktop.matches) setOpen(false); };
      if (desktop.addEventListener) desktop.addEventListener('change', onChange);
      else if (desktop.addListener) desktop.addListener(onChange);
    }
  }

  /* Highlight the nav link of the section in view */
  if (hasIO && links) {
    var navMap = {};
    Array.prototype.forEach.call(links.querySelectorAll('a[href*="#"]'), function (a) {
      var id = a.getAttribute('href').split('#')[1];
      if (id) navMap[id] = a;
    });
    var navIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var a = navMap[entry.target.id];
        if (!a || !entry.isIntersecting) return;
        Object.keys(navMap).forEach(function (k) {
          navMap[k].classList.remove('is-active');
          navMap[k].removeAttribute('aria-current');
        });
        a.classList.add('is-active');
        a.setAttribute('aria-current', 'true');
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(navMap).forEach(function (id) {
      var section = document.getElementById(id);
      if (section) navIO.observe(section);
    });
  }

  /* Honors: switch between the scrolling wall and a static grid of all honors */
  var honors = document.querySelector('[data-honor-wall]');
  var wallToggle = honors && honors.querySelector('.honor-wall-toggle');
  if (wallToggle) {
    wallToggle.addEventListener('click', function () {
      var isStatic = honors.classList.toggle('is-static');
      wallToggle.textContent = wallToggle.getAttribute(isStatic ? 'data-label-flow' : 'data-label-grid');
    });
  }

  /* Reveal on scroll: content is visible by default; hiding only starts once this script runs. */
  var revealEls = document.querySelectorAll('.reveal');
  if (hasIO && !reduceMotion && revealEls.length) {
    root.classList.add('reveal-ready');
    var revealIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        revealIO.unobserve(el);
        el.classList.add('is-visible');
        // Drop the reveal classes afterwards so the element's own hover transitions apply again.
        window.setTimeout(function () { el.classList.remove('reveal', 'is-visible'); }, 600);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    Array.prototype.forEach.call(revealEls, function (el) { revealIO.observe(el); });
  }
})();
