/* ============================================================
   JajanYuk — UI Motion
   Parallax hero, pinned sections, horizontal scroll rail & reveal.

   Prinsip performa:
   - 1 listener scroll (passive) + requestAnimationFrame → maks 1 update per frame
   - Hanya menulis transform/opacity (dijalankan GPU, tanpa reflow)
   - Hanya bekerja saat tab Beranda aktif & elemennya terlihat
   - Tidak menyentuh logika app (script.js); hanya membaca DOM yang sudah dirender
   - prefers-reduced-motion → semua efek gerak dimatikan, konten tetap bisa diakses
============================================================ */
(function () {
  'use strict';

  var doc = document;
  var root = doc.documentElement;
  var reduceMQ = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  var reduced = reduceMQ.matches;

  var $ = function (sel, ctx) { return (ctx || doc).querySelector(sel); };
  var clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; };

  var header = $('.header');
  var beranda = $('#tab-beranda');
  var hero = $('#jyHero');
  var pin = $('#jyHowTo');
  var grid = $('#productGrid');

  var headerH = 0;
  var vh = window.innerHeight;

  /* ---------- Tinggi header (untuk offset elemen sticky) ---------- */
  function measureHeader() {
    headerH = header ? header.offsetHeight : 0;
    vh = window.innerHeight;
    root.style.setProperty('--jy-header-h', headerH + 'px');
  }

  function berandaActive() { return !!beranda && beranda.classList.contains('active'); }

  /* ============================================================
     1. PARALLAX HERO
  ============================================================ */
  function updateHero() {
    if (!hero) return;
    var r = hero.getBoundingClientRect();
    if (r.bottom < 0 || r.top > vh) return; // di luar layar → lewati
    // 0 = hero di posisi awal, 1 = hero sudah lewat di bawah header
    var p = clamp((headerH - r.top) / (r.height || 1), 0, 1);
    hero.style.setProperty('--jy-p', p.toFixed(4));
  }

  /* ============================================================
     2. PINNED + HORIZONTAL SCROLL ("Cara Pesan")
     Section menempel; scroll vertikal diterjemahkan jadi geser horizontal.
  ============================================================ */
  var pinSticky = pin && $('.jy-pin-sticky', pin);
  var pinViewport = pin && $('.jy-pin-viewport', pin);
  var pinTrack = pin && $('#jyPinTrack', pin);
  var pinBar = $('#jyPinBar');
  var pinNow = $('#jyPinNow');
  var pinTotalEl = $('#jyPinTotal');
  var pinSteps = pinTrack ? pinTrack.children : [];
  var pinDistance = 0;   // jarak geser horizontal maksimum (px)
  var pinActive = false; // apakah mode pinned dipakai
  var pinLastStep = -1;

  function layoutPin() {
    if (!pin || !pinTrack || !berandaActive()) return;
    if (pinTotalEl) pinTotalEl.textContent = pinSteps.length;

    // Reset dulu supaya ukuran asli bisa diukur
    pin.classList.remove('is-pinned');
    pin.style.height = '';
    pinTrack.style.transform = '';

    var dist = pinTrack.scrollWidth - pinViewport.clientWidth;
    var room = vh - headerH;
    // Pinned hanya bila: gerak diizinkan, memang ada yang perlu digeser,
    // dan layar cukup tinggi (HP landscape → pakai geser manual biasa)
    pinActive = !reduced && dist > 24 && room >= 380;
    pin.classList.toggle('is-static', !pinActive);
    if (!pinActive) { pinDistance = 0; setPinStep(0, 0); return; }

    pin.classList.add('is-pinned');
    pinDistance = dist;
    // Tinggi wrapper = tinggi area sticky + jarak geser (mapping 1:1 scroll → geser)
    pin.style.height = (pinSticky.offsetHeight + pinDistance) + 'px';
    updatePin();
  }

  function setPinStep(idx, p) {
    if (pinBar) pinBar.style.transform = 'scaleX(' + p.toFixed(4) + ')';
    if (idx === pinLastStep) return;
    pinLastStep = idx;
    if (pinNow) pinNow.textContent = idx + 1;
    for (var i = 0; i < pinSteps.length; i++) pinSteps[i].classList.toggle('is-current', i === idx);
  }

  function updatePin() {
    if (!pinActive) return;
    var r = pin.getBoundingClientRect();
    if (r.bottom < 0 || r.top > vh) return;
    var total = pin.offsetHeight - pinSticky.offsetHeight;
    var p = total > 0 ? clamp((headerH - r.top) / total, 0, 1) : 0;
    pinTrack.style.transform = 'translate3d(' + (-p * pinDistance).toFixed(1) + 'px,0,0)';
    setPinStep(Math.min(pinSteps.length - 1, Math.round(p * (pinSteps.length - 1))), p);
  }

  // Mode statis (scroll manual): update indikator berdasarkan posisi geser
  if (pinViewport) {
    pinViewport.addEventListener('scroll', function () {
      if (pinActive) return;
      var max = pinViewport.scrollWidth - pinViewport.clientWidth;
      var p = max > 0 ? pinViewport.scrollLeft / max : 0;
      setPinStep(Math.round(p * (pinSteps.length - 1)), p);
    }, { passive: true });
  }

  /* ============================================================
     3. HORIZONTAL RAIL "Menu Pilihan"
     Dibangun dari kartu di #productGrid (dirender oleh script.js),
     klik diteruskan ke detail produk asli.
  ============================================================ */
  var railSection = $('#jyRailSection');
  var rail = $('#jyRail');
  var RAIL_MAX = 10;

  function productIdOf(card) {
    var on = card.getAttribute('onclick') || '';
    var m = on.match(/openProductDetail\(\s*['"]([^'"]+)['"]/);
    return m ? m[1] : (card.dataset.id || card.dataset.pid || '');
  }

  function buildRail() {
    if (!rail || !grid) return;
    var cards = grid.querySelectorAll('.product-card');
    var frag = doc.createDocumentFragment();
    var count = 0;
    for (var i = 0; i < cards.length && count < RAIL_MAX; i++) {
      var c = cards[i];
      if (c.classList.contains('unavailable')) continue;
      var nameEl = $('.product-card-name', c);
      if (!nameEl) continue;
      var priceEl = $('.product-card-price', c);
      var img = $('img', c);

      var item = doc.createElement('button');
      item.type = 'button';
      item.className = 'jy-rail-card';
      item.dataset.idx = i;
      item.dataset.pid = productIdOf(c);

      var media = doc.createElement('div');
      media.className = 'jy-rail-media';
      if (img && img.getAttribute('src')) {
        var im = doc.createElement('img');
        im.src = img.getAttribute('src');
        im.alt = '';
        im.loading = 'lazy';
        im.decoding = 'async';
        media.appendChild(im);
      } else {
        media.textContent = '🍽️';
      }
      var body = doc.createElement('div');
      body.className = 'jy-rail-body';
      var n = doc.createElement('div');
      n.className = 'jy-rail-name';
      n.textContent = nameEl.textContent.trim();
      var pr = doc.createElement('div');
      pr.className = 'jy-rail-price';
      pr.textContent = priceEl ? priceEl.textContent.trim() : '';
      body.appendChild(n);
      body.appendChild(pr);
      item.appendChild(media);
      item.appendChild(body);
      frag.appendChild(item);
      count++;
    }
    rail.textContent = '';
    rail.appendChild(frag);
    // Rail hanya berguna bila ada cukup menu
    railSection.hidden = count < 3;
    updateRailNav();
  }

  if (rail) {
    rail.addEventListener('click', function (e) {
      var item = e.target.closest('.jy-rail-card');
      if (!item) return;
      if (item.dataset.pid && typeof window.openProductDetail === 'function') {
        window.openProductDetail(item.dataset.pid);
        return;
      }
      var card = grid.querySelectorAll('.product-card')[+item.dataset.idx];
      if (card) card.click();
    });
    rail.addEventListener('scroll', function () { schedule(updateRailNav); }, { passive: true });
  }

  function updateRailNav() {
    if (!rail || !railSection) return;
    var max = rail.scrollWidth - rail.clientWidth;
    railSection.classList.toggle('at-start', rail.scrollLeft <= 4);
    railSection.classList.toggle('at-end', rail.scrollLeft >= max - 4);
  }

  doc.addEventListener('click', function (e) {
    var b = e.target.closest('[data-jy-rail]');
    if (b && rail) {
      rail.scrollBy({ left: +b.dataset.jyRail * rail.clientWidth * 0.8, behavior: reduced ? 'auto' : 'smooth' });
      return;
    }
    // Tombol "scroll ke section" (Lihat Menu, Cara pesan, Kembali ke atas)
    var s = e.target.closest('[data-jy-scroll]');
    if (s) {
      var t = $(s.dataset.jyScroll);
      if (!t) return;
      var y = t.getBoundingClientRect().top + window.pageYOffset - headerH - 8;
      var top = Math.max(0, y), startY = window.pageYOffset;
      window.scrollTo({ top: top, behavior: reduced ? 'auto' : 'smooth' });
      // Beberapa in-app browser (mis. WhatsApp) mengabaikan smooth scroll → lompat langsung bila halaman tidak bergerak
      if (!reduced && Math.abs(top - startY) > 2) {
        setTimeout(function () {
          if (Math.abs(window.pageYOffset - startY) < 2) window.scrollTo(0, top);
        }, 400);
      }
    }
  });

  /* ============================================================
     4. REVEAL kartu produk saat masuk layar (IntersectionObserver, tanpa scroll handler)
  ============================================================ */
  var revealIO = (!reduced && 'IntersectionObserver' in window) ? new IntersectionObserver(function (entries) {
    for (var i = 0; i < entries.length; i++) {
      var en = entries[i], el = en.target;
      if (en.isIntersecting) {
        if (el.classList.contains('jy-pre')) {
          el.style.transitionDelay = (el.dataset.jyDelay || 0) + 'ms';
          el.classList.remove('jy-pre');
          // bersihkan delay setelah muncul agar hover tetap responsif
          setTimeout(function (n) { n.style.transitionDelay = ''; }.bind(null, el), 700);
        }
        revealIO.unobserve(el);
      } else if (!el.classList.contains('jy-pre')) {
        // Kartu di bawah layar → sembunyikan dulu, muncul saat di-scroll
        el.classList.add('jy-pre');
      }
    }
  }, { rootMargin: '0px 0px -6% 0px' }) : null;

  function observeReveal() {
    if (!revealIO || !grid) return;
    var cards = grid.querySelectorAll('.product-card:not([data-jy-seen])');
    for (var i = 0; i < cards.length; i++) {
      cards[i].setAttribute('data-jy-seen', '');
      // Kartu yang sudah terlihat (atau tab lain aktif) tampil langsung tanpa animasi
      if (!berandaActive() || cards[i].getBoundingClientRect().top < vh) continue;
      cards[i].dataset.jyDelay = (i % 4) * 60; // stagger per baris
      revealIO.observe(cards[i]);
    }
  }

  /* ============================================================
     5. Hint geser untuk nav tab (fade di tepi bila bisa di-scroll)
  ============================================================ */
  var nav = $('.nav');
  function updateNavFade() {
    if (!nav) return;
    var max = nav.scrollWidth - nav.clientWidth;
    nav.classList.toggle('jy-fade-l', max > 2 && nav.scrollLeft > 2);
    nav.classList.toggle('jy-fade-r', max > 2 && nav.scrollLeft < max - 2);
  }
  if (nav) {
    nav.addEventListener('scroll', function () { schedule(updateNavFade); }, { passive: true });
    // Tab admin muncul/hilang setelah login/logout → lebar isi nav berubah
    if ('MutationObserver' in window) {
      new MutationObserver(function () { schedule(updateNavFade); })
        .observe(nav, { subtree: true, attributes: true, attributeFilter: ['class', 'style'] });
    }
  }

  /* ============================================================
     Scheduler: gabungkan semua update ke 1 frame
  ============================================================ */
  var queued = [];
  var rafId = 0;
  function schedule(fn) {
    if (queued.indexOf(fn) === -1) queued.push(fn);
    if (!rafId) rafId = requestAnimationFrame(flush);
  }
  function flush() {
    rafId = 0;
    var q = queued; queued = [];
    for (var i = 0; i < q.length; i++) q[i]();
  }

  function onScroll() {
    if (reduced || !berandaActive()) return;
    updateHero();
    updatePin();
  }
  window.addEventListener('scroll', function () { schedule(onScroll); }, { passive: true });

  function relayout() {
    measureHeader();
    layoutPin();
    updateNavFade();
    updateRailNav();
    onScroll();
  }
  var resizeT = 0;
  window.addEventListener('resize', function () {
    clearTimeout(resizeT);
    resizeT = setTimeout(function () { schedule(relayout); }, 120);
  }, { passive: true });

  // Tinggi header berubah (mis. tab admin muncul / font selesai dimuat)
  if ('ResizeObserver' in window) {
    var ro = new ResizeObserver(function () { schedule(relayout); });
    if (header) ro.observe(header);
    if (pinViewport) ro.observe(pinViewport); // juga terpicu saat tab Beranda muncul (display none → block)
  }

  // Pindah tab → hitung ulang saat Beranda aktif
  if (beranda && 'MutationObserver' in window) {
    new MutationObserver(function () { if (berandaActive()) schedule(relayout); })
      .observe(beranda, { attributes: true, attributeFilter: ['class'] });
  }

  // Produk dirender ulang oleh script.js (realtime) → bangun ulang rail & reveal
  var gridT = 0;
  if (grid && 'MutationObserver' in window) {
    new MutationObserver(function () {
      clearTimeout(gridT);
      gridT = setTimeout(function () { buildRail(); observeReveal(); schedule(relayout); }, 80);
    }).observe(grid, { childList: true });
  }

  // Pengaturan "kurangi animasi" diubah saat halaman terbuka
  var onReduceChange = function (e) {
    reduced = e.matches;
    root.classList.toggle('jy-motion', !reduced);
    if (reduced && hero) hero.style.removeProperty('--jy-p');
    schedule(relayout);
  };
  if (reduceMQ.addEventListener) reduceMQ.addEventListener('change', onReduceChange);
  else if (reduceMQ.addListener) reduceMQ.addListener(onReduceChange);

  /* ============================================================
     6. POPUP INFO QRIS (GoPay)
     Muncul saat user biasa pertama kali membuka tab QRIS dalam sesi browser ini
     (sessionStorage → muncul lagi setelah browser/tab ditutup & dibuka kembali).
  ============================================================ */
  var qrisTab = $('#tab-qris');
  var qrisModal = $('#qrisInfoModal');
  var QRIS_SEEN_KEY = 'jajanyuk_qris_info_seen';
  var qrisShownThisLoad = false;
  var lastFocus = null;
  var closeT = 0;

  function qrisSeen() {
    if (qrisShownThisLoad) return true;
    try { return sessionStorage.getItem(QRIS_SEEN_KEY) === '1'; } catch (e) { return false; }
  }
  function isAdmin() {
    var b = $('#adminBadge');
    return !!b && b.classList.contains('is-admin');
  }

  function openQrisInfo() {
    if (!qrisModal || qrisSeen() || isAdmin()) return;
    qrisShownThisLoad = true;
    try { sessionStorage.setItem(QRIS_SEEN_KEY, '1'); } catch (e) {}
    clearTimeout(closeT);
    lastFocus = doc.activeElement;
    qrisModal.hidden = false;
    // Paksa layout dulu supaya transisi zoom-in benar-benar berjalan dari keadaan awal
    void qrisModal.offsetWidth;
    qrisModal.classList.add('is-open');
    var ok = $('.jy-modal-ok', qrisModal);
    if (ok) setTimeout(function () { ok.focus({ preventScroll: true }); }, 60);
  }

  function closeQrisInfo() {
    if (!qrisModal || qrisModal.hidden || !qrisModal.classList.contains('is-open')) return;
    qrisModal.classList.remove('is-open');
    // Sembunyikan setelah animasi zoom-out selesai
    closeT = setTimeout(function () { qrisModal.hidden = true; }, 240);
    if (lastFocus && lastFocus.focus) { try { lastFocus.focus({ preventScroll: true }); } catch (e) {} }
  }

  if (qrisModal) {
    qrisModal.addEventListener('click', function (e) {
      if (e.target.closest('[data-jy-close]')) closeQrisInfo();
    });
    doc.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !qrisModal.hidden) closeQrisInfo();
    });
  }

  function checkQrisTab() {
    if (qrisTab && qrisTab.classList.contains('active')) {
      // jeda singkat agar animasi pindah tab selesai dulu
      setTimeout(function () { if (qrisTab.classList.contains('active')) openQrisInfo(); }, 280);
    }
  }
  if (qrisTab && 'MutationObserver' in window) {
    new MutationObserver(checkQrisTab).observe(qrisTab, { attributes: true, attributeFilter: ['class'] });
  }

  root.classList.toggle('jy-motion', !reduced);
  checkQrisTab(); // bila aplikasi langsung terbuka di tab QRIS
  buildRail();
  observeReveal();
  relayout();
  if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(function () { schedule(relayout); });
})();
