/*!
 * main.js — behaviours for the static match site (vanilla JS, no dependencies).
 * Load it as the first thing inside <body> so the saved theme is applied before first paint.
 *
 *  1. Dark / light theme      (button #themeDarkMode, saved in localStorage "theme")
 *  2. Mobile menu             (button #nav-icon2 opens div#Menut)
 *  3. Match tabs              (li.yesterday / li.Today / li.tomorrow  <->  #HTML1 / #HTML2 / #HTML22)
 *  4. Match status            (.matchDate[data-start][data-end] -> Not / Soon / Live / End)
 *  5. Lazy images             (img.lazy[data-src], loaded with IntersectionObserver)
 *  6. Scroll-to-top           (.UP)
 */
(function () {
  'use strict';

  var doc = document;
  var $ = function (s, r) { return (r || doc).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || doc).querySelectorAll(s)); };
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } }
  };

  /* 1 ─ theme (runs immediately, before the page is painted) */
  if (store.get('theme') === 'darkmode') doc.body.classList.add('darkmode');

  function initTheme() {
    var btn = $('#themeDarkMode');
    if (!btn) return;
    btn.setAttribute('role', 'button');
    btn.setAttribute('tabindex', '0');
    btn.setAttribute('aria-label', 'تبديل الوضع الليلي');
    var toggle = function () {
      var dark = doc.body.classList.toggle('darkmode');
      store.set('theme', dark ? 'darkmode' : 'light');
    };
    btn.addEventListener('click', toggle);
    btn.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
    });
  }

  /* 2 ─ mobile menu */
  function initMenu() {
    var icon = $('#nav-icon2'), menu = $('div#Menut');
    if (!icon || !menu) return;
    icon.setAttribute('role', 'button');
    icon.setAttribute('tabindex', '0');
    icon.setAttribute('aria-label', 'القائمة');
    icon.setAttribute('aria-expanded', 'false');
    var setOpen = function (open) {
      icon.classList.toggle('open', open);
      menu.classList.toggle('open', open);
      icon.setAttribute('aria-expanded', open ? 'true' : 'false');
    };
    icon.addEventListener('click', function () { setOpen(!menu.classList.contains('open')); });
    icon.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setOpen(!menu.classList.contains('open')); }
    });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
    doc.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
    doc.addEventListener('click', function (e) {
      if (menu.classList.contains('open') && !menu.contains(e.target) && !icon.contains(e.target)) setOpen(false);
    });
  }

  /* 3 ─ match tabs */
  function initTabs() {
    var tabs = [
      { li: 'li.yesterday', box: '#HTML1' },
      { li: 'li.Today',     box: '#HTML2' },
      { li: 'li.tomorrow',  box: '#HTML22' }
    ].map(function (t) { return { li: $(t.li), box: $(t.box) }; })
     .filter(function (t) { return t.li && t.box; });
    if (!tabs.length) return;
    var show = function (active) {
      tabs.forEach(function (t) {
        var on = t === active;
        t.li.classList.toggle('open', on);
        t.box.classList.toggle('open', on);
        t.li.setAttribute('aria-selected', on ? 'true' : 'false');
      });
    };
    tabs.forEach(function (t) {
      t.li.setAttribute('role', 'tab');
      t.li.setAttribute('tabindex', '0');
      t.li.addEventListener('click', function () { show(t); });
      t.li.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); show(t); }
      });
    });
    var today = tabs.filter(function (t) { return t.li.classList.contains('Today'); })[0] || tabs[0];
    show(today);
  }

  /* 4 ─ match status */
  var LABELS = { not: 'لم تبدأ', soon: 'تبدأ قريباً', live: 'مباشر الآن', end: 'انتهت' };
  var hourFmt;
  try { hourFmt = new Intl.DateTimeFormat('ar-u-nu-latn', { hour: '2-digit', minute: '2-digit', hour12: false }); } catch (e) { hourFmt = null; }

  function updateMatches() {
    var now = Date.now();
    $$('.containerMatch .matchDate').forEach(function (el) {
      var start = Date.parse(el.getAttribute('data-start'));
      var end = Date.parse(el.getAttribute('data-end'));
      if (isNaN(start)) return;
      if (isNaN(end)) end = start + 2 * 3600 * 1000;
      var card = el.closest('.containerMatch');
      var minsToStart = (start - now) / 60000;
      var state = minsToStart > 60 ? 'not' : minsToStart > 0 ? 'soon' : end > now ? 'live' : 'end';

      var hour = el.parentNode.querySelector('.matchHour');
      if (hour && !hour.textContent) {
        var d = new Date(start);
        hour.textContent = hourFmt ? hourFmt.format(d) : d.toTimeString().slice(0, 5);
      }
      ['not', 'soon', 'live', 'end'].forEach(function (s) {
        el.classList.toggle(s, s === state);
        if (card) card.classList.toggle(s.charAt(0).toUpperCase() + s.slice(1), s === state);
      });
      if (el.textContent !== LABELS[state]) el.textContent = LABELS[state];
    });
  }

  /* 5 ─ lazy images */
  function loadImage(img) {
    var src = img.getAttribute('data-src');
    if (!src) return;
    img.addEventListener('load', function () { img.classList.remove('lazy'); }, { once: true });
    img.addEventListener('error', function () { img.classList.remove('lazy'); }, { once: true });
    img.src = src;
    img.removeAttribute('data-src');
  }
  function initLazy() {
    var imgs = $$('img.lazy[data-src]');
    if (!imgs.length) return;
    if (!('IntersectionObserver' in window)) { imgs.forEach(loadImage); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { io.unobserve(en.target); loadImage(en.target); }
      });
    }, { rootMargin: '300px 0px' });
    imgs.forEach(function (img) { io.observe(img); });
  }

  /* 6 ─ scroll to top */
  function initUp() {
    var up = $('.UP');
    if (!up) return;
    up.setAttribute('role', 'button');
    up.setAttribute('tabindex', '0');
    up.setAttribute('aria-label', 'العودة للأعلى');
    var go = function () {
      var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' });
    };
    up.addEventListener('click', go);
    up.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
  }

  function init() {
    initTheme(); initMenu(); initTabs(); updateMatches(); initLazy(); initUp();
    setInterval(updateMatches, 60000);
  }
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', init); else init();
})();
