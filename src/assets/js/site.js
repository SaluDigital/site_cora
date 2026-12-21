(function () {
  'use strict';
  var d = document, w = window;
  var $ = function (s, c) { return (c || d).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); };
  var reduce = w.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- cabeçalho: sombra ao rolar ---------- */
  var hdr = $('.hdr');
  if (hdr) {
    var onScroll = function () { hdr.classList.toggle('is-stuck', w.scrollY > 8); };
    w.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------- menu mobile ---------- */
  var burger = $('.burger'), nav = $('#nav'), mq = w.matchMedia('(min-width:1080px)');
  function setNav(open) {
    d.documentElement.classList.toggle('nav-open', open);
    if (burger) {
      burger.setAttribute('aria-expanded', open);
      burger.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    }
  }
  if (burger && nav) {
    burger.addEventListener('click', function () { setNav(!d.documentElement.classList.contains('nav-open')); });
    $$('a', nav).forEach(function (a) { a.addEventListener('click', function () { setNav(false); }); });
    (mq.addEventListener ? mq.addEventListener.bind(mq, 'change') : mq.addListener.bind(mq))(function (e) { if (e.matches) setNav(false); });
  }

  /* ---------- “Agendar atendimento” (dropdown) ---------- */
  var pop = $('[data-pop]');
  if (pop) {
    var pbtn = $('[data-pop-btn]', pop), pmenu = $('.pop__menu', pop);
    var setPop = function (o) { pmenu.hidden = !o; pbtn.setAttribute('aria-expanded', o); };
    pbtn.addEventListener('click', function (e) { e.stopPropagation(); setPop(pmenu.hidden); });
    d.addEventListener('click', function (e) { if (!pop.contains(e.target)) setPop(false); });
    pmenu.addEventListener('click', function () { setPop(false); });
  }

  /* ---------- botão flutuante de WhatsApp ---------- */
  var fab = $('[data-fab]');
  if (fab) {
    var fbtn = $('.fab__btn', fab), fmenu = $('.fab__menu', fab);
    var setFab = function (o) { fab.classList.toggle('open', o); fmenu.hidden = !o; fbtn.setAttribute('aria-expanded', o); };
    fbtn.addEventListener('click', function (e) { e.stopPropagation(); setFab(fmenu.hidden); });
    d.addEventListener('click', function (e) { if (!fab.contains(e.target)) setFab(false); });
  }
  d.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (pop) { $('.pop__menu', pop).hidden = true; $('[data-pop-btn]', pop).setAttribute('aria-expanded', 'false'); }
    if (fab) { fab.classList.remove('open'); $('.fab__menu', fab).hidden = true; $('.fab__btn', fab).setAttribute('aria-expanded', 'false'); }
    setNav(false);
  });

  /* ---------- revelação ao rolar ---------- */
  var rv = $$('.rv');
  if ('IntersectionObserver' in w && !reduce) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -5% 0px' });
    rv.forEach(function (el) { io.observe(el); });
  } else {
    rv.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- inclinação suave do hero (desktop) ---------- */
  var tilt = $('[data-tilt]');
  if (tilt && !reduce && w.matchMedia('(hover:hover) and (min-width:900px)').matches) {
    var hero = tilt.closest('.hero');
    hero.addEventListener('mousemove', function (e) {
      var x = e.clientX / w.innerWidth - 0.5, y = e.clientY / w.innerHeight - 0.5;
      tilt.style.transform = 'perspective(1100px) rotateY(' + (x * 7) + 'deg) rotateX(' + (-y * 5) + 'deg)';
    });
    hero.addEventListener('mouseleave', function () { tilt.style.transform = ''; });
  }

  /* ---------- lightbox da galeria ---------- */
  var lb = $('#lb');
  var shots = $$('[data-lb]');
  if (lb && shots.length && typeof lb.showModal === 'function') {
    var cur = 0, lbImg = $('img', lb), lbCap = $('figcaption', lb);
    var show = function (i) {
      cur = (i + shots.length) % shots.length;
      var s = shots[cur];
      lbImg.src = s.getAttribute('data-src');
      lbImg.alt = $('img', s).alt;
      lbCap.textContent = s.getAttribute('data-cap') || '';
    };
    shots.forEach(function (s, i) { s.addEventListener('click', function () { show(i); lb.showModal(); }); });
    $('[data-lb-close]', lb).addEventListener('click', function () { lb.close(); });
    $('[data-lb-prev]', lb).addEventListener('click', function () { show(cur - 1); });
    $('[data-lb-next]', lb).addEventListener('click', function () { show(cur + 1); });
    lb.addEventListener('click', function (e) { if (e.target === lb) lb.close(); });
    lb.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') show(cur - 1);
      if (e.key === 'ArrowRight') show(cur + 1);
    });
  } else {
    shots.forEach(function (s) { s.style.cursor = 'default'; });
  }

  /* ---------- consentimento de cookies (LGPD) + GTM/GA4 ---------- */
  var KEY = 'cora_cookie_consent';
  var gtmId = d.body.getAttribute('data-gtm');
  var consentBox = $('#consent');
  w.dataLayer = w.dataLayer || [];
  function gtag() { w.dataLayer.push(arguments); }

  function loadGTM() {
    if (w.__coraGTM || !gtmId) return;
    w.__coraGTM = true;
    gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied' });
    gtag('consent', 'update', { analytics_storage: 'granted', ad_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'granted' });
    w.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    var s = d.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtm.js?id=' + encodeURIComponent(gtmId);
    d.head.appendChild(s);
  }
  function stored() { try { return w.localStorage.getItem(KEY); } catch (e) { return null; } }
  function decide(v) {
    try { w.localStorage.setItem(KEY, v); } catch (e) {}
    if (consentBox) consentBox.hidden = true;
    if (v === 'granted') loadGTM();
  }
  var saved = stored();
  if (saved === 'granted') loadGTM();
  else if (!saved && consentBox) consentBox.hidden = false;
  $$('[data-consent]').forEach(function (b) { b.addEventListener('click', function () { decide(b.getAttribute('data-consent')); }); });
  $$('[data-consent-open]').forEach(function (b) { b.addEventListener('click', function () { if (consentBox) { consentBox.hidden = false; $('.btn', consentBox).focus(); } }); });

  /* ---------- eventos de clique no WhatsApp (somente com consentimento) ---------- */
  d.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[data-wa]');
    if (!a || stored() !== 'granted') return;
    var area = a.closest('section[id],header,footer,.fab,.pop,.nav');
    w.dataLayer.push({
      event: 'whatsapp_click',
      wa_service: a.getAttribute('data-wa'),
      wa_section: area ? (area.id || area.className.split(' ')[0]) : '',
      page_path: location.pathname,
      page_title: d.title
    });
  });
})();
