// Small enhancements only: every section reads fully without JavaScript.
(function () {
  'use strict';

  var root = document.documentElement;
  root.classList.add('js');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  function clamp(v, lo, hi) { return Math.min(hi, Math.max(lo, v)); }
  function each(list, fn) { Array.prototype.forEach.call(list, fn); }

  /* ---------- Navigation: glass background once scrolled, mobile menu ---------- */
  var nav = document.querySelector('.nav');
  var onScrollNav = function () { if (nav) nav.classList.toggle('scrolled', window.scrollY > 8); };
  onScrollNav();
  window.addEventListener('scroll', onScrollNav, { passive: true });

  var menuBtn = document.querySelector('.menu-btn');
  var links = document.getElementById('nav-links');
  if (menuBtn && links) {
    var setOpen = function (open) {
      links.classList.toggle('open', open);
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.querySelector('.sr-only').textContent = open ? 'Close menu' : 'Open menu';
    };
    menuBtn.addEventListener('click', function () { setOpen(!links.classList.contains('open')); });
    links.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && links.classList.contains('open')) { setOpen(false); menuBtn.focus(); }
    });
  }

  /* ---------- Glass cloud stack: turns slowly, drag to spin, pulls apart on scroll ---------- */
  var stack = document.querySelector('.stack');
  var stage = document.querySelector('.stage');
  var hero = document.querySelector('.hero');
  if (stack && stage && hero) {
    // Give every plate and block four glass sides so it reads as solid from any angle.
    each(stack.querySelectorAll('.box'), function (box) {
      ['n', 'e', 's', 'w'].forEach(function (side) {
        var face = document.createElement('span');
        face.className = 'f f-' + side;
        box.appendChild(face);
      });
    });

    var BASE_RX = 60, BASE_GAP = 64, SPIN = 7; // degrees per second when nobody is touching it
    var rz = -40, rx = BASE_RX, gap = reduceMotion ? BASE_GAP : 6;
    var userRx = 0, hoverRx = 0, vz = 0, auto = 0;
    var drag = null, lastInput = -1e9, inView = true, raf = 0, prev = performance.now();
    var RAD = Math.PI / 180;

    // Soft light from the front right: faces turned toward it glow, others fall into shadow.
    var light = [0.42, 0.91];
    var sheenLight = [0.7071, -0.7071];
    var normals = { n: [0, -1], e: [1, 0], s: [0, 1], w: [-1, 0] };

    var apply = function () {
      var r = rz * RAD, c = Math.cos(r), s = Math.sin(r);
      stack.style.setProperty('--rz', rz.toFixed(2) + 'deg');
      stack.style.setProperty('--rx', rx.toFixed(2) + 'deg');
      stack.style.setProperty('--gap', gap.toFixed(1) + 'px');
      Object.keys(normals).forEach(function (k) {
        var n = normals[k];
        var sx = n[0] * c - n[1] * s, sy = n[0] * s + n[1] * c;
        var b = Math.max(0, sx * light[0] + sy * light[1]);
        stack.style.setProperty('--b-' + k, (0.12 + 0.88 * b).toFixed(3));
      });
      // Keep the highlight on the top faces pointing at the light as the stack turns.
      var lx = sheenLight[0] * c + sheenLight[1] * s;
      var ly = -sheenLight[0] * s + sheenLight[1] * c;
      var angle = Math.atan2(-lx, ly) / RAD;
      stack.style.setProperty('--sheen', angle.toFixed(1) + 'deg');
    };

    var scrollProgress = function () {
      if (reduceMotion) return 0;
      var r = hero.getBoundingClientRect();
      return clamp(-r.top / (r.height * 0.7), 0, 1);
    };

    var frame = function (now) {
      raf = 0;
      var dt = Math.min(0.05, (now - prev) / 1000);
      prev = now;
      var idle = !drag && now - lastInput > 1800;
      auto += ((idle ? 1 : 0) - auto) * 0.03;
      if (!drag) { rz += vz; vz *= 0.94; rz += auto * SPIN * dt; }
      var p = scrollProgress();
      rx += (clamp(BASE_RX + userRx + hoverRx - p * 8, 40, 74) - rx) * (drag ? 0.3 : 0.08);
      gap += (BASE_GAP + p * 60 - gap) * 0.06;
      apply();
      if (inView) raf = requestAnimationFrame(frame);
    };
    var kick = function () {
      if (reduceMotion) { apply(); return; }
      if (!raf) { prev = performance.now(); raf = requestAnimationFrame(frame); }
    };

    stage.addEventListener('pointerdown', function (e) {
      if (e.button !== 0) return;
      drag = { x: e.clientX, y: e.clientY, id: e.pointerId, touch: e.pointerType === 'touch' };
      vz = 0;
      try { stage.setPointerCapture(e.pointerId); } catch (err) {}
      stage.classList.add('grabbing');
      lastInput = performance.now();
    });
    stage.addEventListener('pointermove', function (e) {
      if (!drag || e.pointerId !== drag.id) return;
      var dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      drag.x = e.clientX;
      drag.y = e.clientY;
      rz -= dx * 0.4;
      vz = -dx * 0.4;
      if (!drag.touch) userRx = clamp(userRx - dy * 0.15, -16, 12);
      lastInput = performance.now();
      if (reduceMotion) { rx = clamp(BASE_RX + userRx, 40, 74); apply(); }
    });
    var endDrag = function (e) {
      if (!drag || e.pointerId !== drag.id) return;
      drag = null;
      stage.classList.remove('grabbing');
      lastInput = performance.now();
    };
    stage.addEventListener('pointerup', endDrag);
    stage.addEventListener('pointercancel', endDrag);

    if (finePointer && !reduceMotion) {
      hero.addEventListener('pointermove', function (e) {
        if (drag || e.pointerType !== 'mouse') return;
        var r = hero.getBoundingClientRect();
        hoverRx = -((e.clientY - r.top) / r.height - 0.5) * 8;
      });
      hero.addEventListener('pointerleave', function () { hoverRx = 0; });
    }

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        inView = entries[0].isIntersecting;
        if (inView) kick();
      }).observe(hero);
    }
    kick();

    // A soft light passes down through the layers, one at a time.
    if (!reduceMotion) {
      var plates = Array.prototype.slice.call(stack.querySelectorAll('.plate')).reverse();
      var lit = 0;
      setInterval(function () {
        plates.forEach(function (p, i) { p.classList.toggle('lit', i === lit); });
        lit = (lit + 1) % plates.length;
      }, 2400);
    }
  }

  /* ---------- Cards: a soft spotlight follows the pointer ---------- */
  if (finePointer) {
    each(document.querySelectorAll('.card'), function (card) {
      card.addEventListener('pointermove', function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
        card.style.setProperty('--my', (e.clientY - r.top) + 'px');
      });
    });
  }

  /* ---------- Diagrams: prepare the lines so they can draw themselves ---------- */
  if (!reduceMotion) {
    each(document.querySelectorAll('.diagram svg'), function (svg) {
      var n = 0;
      each(svg.querySelectorAll('.sk rect:not(.dashed), .sk path.draw:not(.dashed)'), function (el) {
        var len = 0;
        try { len = el.getTotalLength(); } catch (err) { len = 0; }
        if (!len) return;
        el.classList.add('drawable');
        el.style.setProperty('--len', len.toFixed(1));
        el.style.setProperty('--d', (0.1 + n * 0.07).toFixed(2) + 's');
        n++;
      });
      svg.style.setProperty('--text-delay', (0.35 + n * 0.07).toFixed(2) + 's');
      svg.classList.add('will-draw');
    });
  } else {
    // SMIL ignores the reduced-motion setting, so stop the travelling packet here.
    each(document.querySelectorAll('.packet animateMotion'), function (a) { a.parentNode.removeChild(a); });
  }

  /* ---------- Reveal on scroll ---------- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    var rio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add('visible');
        rio.unobserve(en.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    each(reveals, function (el) { rio.observe(el); });
  } else {
    each(reveals, function (el) { el.classList.add('visible'); });
  }

  /* ---------- Highlight the section in view ---------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.links a[href^="#"]'));
  var sections = navLinks.map(function (a) { return document.querySelector(a.getAttribute('href')); }).filter(Boolean);
  if ('IntersectionObserver' in window && sections.length) {
    var sio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        navLinks.forEach(function (a) {
          var on = a.getAttribute('href') === '#' + en.target.id;
          a.classList.toggle('active', on);
          if (on) a.setAttribute('aria-current', 'location');
          else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { sio.observe(s); });
  }

  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
