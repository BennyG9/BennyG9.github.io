/* ==========================================================
   gallery.js, shared by projects.html and experience.html
   You should never need to edit this file. It:
   - shows one entry at a time
   - builds the thumbnail strip from your <article class="entry"> blocks
   - turns an entry with 2+ items in .media into an image slider
   ========================================================== */
(function () {
  'use strict';

  var gallery = document.querySelector('[data-gallery]');
  if (!gallery) return;
  var entries = Array.prototype.slice.call(gallery.querySelectorAll('.entry'));
  if (!entries.length) return;

  document.documentElement.classList.add('js');

  var stage = gallery.querySelector('.entries');
  var thumbsEl = gallery.querySelector('.thumbs');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var chevL = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>';
  var chevR = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>';

  function text(el) { return el ? el.textContent.replace(/\s+/g, ' ').trim() : ''; }
  function initials(s) {
    return s.split(' ').filter(Boolean).slice(0, 2).map(function (w) { return w.charAt(0); }).join('').toUpperCase();
  }
  function stopMedia(entry) {
    Array.prototype.forEach.call(entry.querySelectorAll('iframe'), function (f) { f.src = f.src; });
  }

  /* ---- sliders ---- */
  entries.forEach(function (entry, n) {
    if (!entry.id) entry.id = 'entry-' + (n + 1);
    var media = entry.querySelector('.media');
    if (!media) return;
    var slides = Array.prototype.slice.call(media.children);
    if (!slides.length) { media.parentNode.removeChild(media); return; }

    var index = 0;
    var dots = [];
    function show(i) {
      index = (i + slides.length) % slides.length;
      slides.forEach(function (s, k) { s.classList.toggle('is-current', k === index); });
      dots.forEach(function (d, k) { d.setAttribute('aria-current', String(k === index)); });
    }

    if (slides.length > 1) {
      var prev = document.createElement('button');
      prev.type = 'button'; prev.className = 'ctl slide-btn prev';
      prev.setAttribute('aria-label', 'Previous image'); prev.innerHTML = chevL;
      var next = document.createElement('button');
      next.type = 'button'; next.className = 'ctl slide-btn next';
      next.setAttribute('aria-label', 'Next image'); next.innerHTML = chevR;
      var dotWrap = document.createElement('div');
      dotWrap.className = 'ctl dots';
      slides.forEach(function (_, k) {
        var d = document.createElement('button');
        d.type = 'button';
        d.setAttribute('aria-label', 'Show image ' + (k + 1) + ' of ' + slides.length);
        d.addEventListener('click', function () { show(k); });
        dots.push(d); dotWrap.appendChild(d);
      });
      prev.addEventListener('click', function () { show(index - 1); });
      next.addEventListener('click', function () { show(index + 1); });
      media.appendChild(prev); media.appendChild(next); media.appendChild(dotWrap);
    }
    show(0);
  });

  /* ---- thumbnail strip ---- */
  var thumbs = entries.map(function (entry) {
    var title = text(entry.querySelector('h2'));
    var meta = text(entry.querySelector('.meta'));
    var src = entry.getAttribute('data-thumb');
    if (!src) {
      var first = entry.querySelector('.media img');
      src = first ? first.getAttribute('src') : '';
    }

    var b = document.createElement('button');
    b.type = 'button'; b.className = 'thumb'; b.setAttribute('data-target', entry.id);

    var box = document.createElement('span');
    box.className = 'thumb-img';
    if (src) {
      var im = document.createElement('img');
      im.src = src; im.alt = ''; im.loading = 'lazy';
      box.appendChild(im);
    } else {
      box.classList.add('ph');
      box.textContent = initials(title);
    }
    var t = document.createElement('span'); t.className = 'thumb-title'; t.textContent = title;
    var m = document.createElement('span'); m.className = 'thumb-meta'; m.textContent = meta;

    b.appendChild(box); b.appendChild(t); b.appendChild(m);
    if (thumbsEl) thumbsEl.appendChild(b);
    return b;
  });

  /* ---- selecting an entry ---- */
  function select(id, fromUser) {
    var target = entries.filter(function (e) { return e.id === id; })[0] || entries[0];
    entries.forEach(function (e) {
      var on = e === target;
      if (!on && e.classList.contains('is-active')) stopMedia(e);
      e.classList.toggle('is-active', on);
    });
    thumbs.forEach(function (b) {
      b.setAttribute('aria-current', String(b.getAttribute('data-target') === target.id));
    });
    if (fromUser) {
      history.replaceState(null, '', '#' + target.id);
      if (stage && stage.getBoundingClientRect().top < 0) {
        stage.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
      }
    }
  }

  thumbs.forEach(function (b, i) {
    b.addEventListener('click', function () { select(b.getAttribute('data-target'), true); });
    b.addEventListener('keydown', function (ev) {
      var step = ev.key === 'ArrowRight' ? 1 : ev.key === 'ArrowLeft' ? -1 : 0;
      if (!step) return;
      ev.preventDefault();
      var nb = thumbs[(i + step + thumbs.length) % thumbs.length];
      nb.focus();
      select(nb.getAttribute('data-target'), true);
    });
  });

  window.addEventListener('hashchange', function () { select(location.hash.slice(1), false); });
  select(location.hash.slice(1), false);
})();
