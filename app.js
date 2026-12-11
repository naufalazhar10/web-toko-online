/* Nins'Kitchen — app.js
   Berisi semua perilaku halaman publik (Phase 1).
   Struktur: helper → komponen → kerangka halaman → modul per halaman. */
(function () {
  'use strict';

  var NK = window.NK;
  if (!NK) return;

  var page = document.body.getAttribute('data-page') || '';
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var GENERAL_WA = "Halo Nins'Kitchen! Saya mau tanya-tanya soal kue dan pesanan.";

  /* ================================================================== *
   * Helper kecil
   * ================================================================== */

  function $(selector, root) {
    return (root || document).querySelector(selector);
  }

  function $$(selector, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(selector));
  }

  function esc(value) {
    return NK.escapeHTML(value);
  }

  function money(value) {
    return NK.formatIDR(value);
  }

  function catName(categoryId) {
    var category = NK.getCategory(categoryId);
    return category ? category.name : '';
  }

  function truncate(text, length) {
    var value = String(text || '');
    return value.length > length ? value.slice(0, length - 1).trim() + '…' : value;
  }

  /* ================================================================== *
   * Ikon garis (inline SVG, tanpa paket ikon)
   * ================================================================== */

  var ICON = {
    cart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2.5 3h2.2l2.2 11.1a1.8 1.8 0 0 0 1.8 1.4h8.6a1.8 1.8 0 0 0 1.8-1.4L21 7H6"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M16.2 16.2 21 21"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg>',
    arrowUpRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
    minus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12.5 9.5 18 20 6.5"/></svg>',
    info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.6v.2"/></svg>',
    truck: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6.5h10.5v9H3zM13.5 10H18l3 3v2.5h-7.5z"/><circle cx="7" cy="18" r="1.6"/><circle cx="17" cy="18" r="1.6"/></svg>',
    chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 12.2c0 4.1-3.8 7.4-8.5 7.4-1 0-2-.15-2.9-.43L4 20.5l1.35-4.2A7 7 0 0 1 3.5 12.2C3.5 8.1 7.3 4.8 12 4.8s8.5 3.3 8.5 7.4Z"/></svg>',
    wallet: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 8.5A2.5 2.5 0 0 1 6 6h11.5A2.5 2.5 0 0 1 20 8.5v8A2.5 2.5 0 0 1 17.5 19H6a2.5 2.5 0 0 1-2.5-2.5z"/><path d="M3.5 9.5h17M16 13.5h1.5"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s6.5-5.5 6.5-11a6.5 6.5 0 1 0-13 0C5.5 15.5 12 21 12 21Z"/><circle cx="12" cy="10" r="2.4"/></svg>',
    leaf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 19c0-8 5-13 14-13 0 9-5 14-14 13Z"/><path d="M5 19c2.5-4 5.5-6.5 9-8.5"/></svg>',
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10.5 12 4l8 6.5V19a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19Z"/><path d="M9.5 20.5v-6h5v6"/></svg>',
    spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.5c.7 4.4 3.6 7.3 8 8-4.4.7-7.3 3.6-8 8-.7-4.4-3.6-7.3-8-8 4.4-.7 7.3-3.6 8-8Z"/></svg>',
    trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M9 7V4.8h6V7M6.5 7l.8 12.2A1.8 1.8 0 0 0 9.1 21h5.8a1.8 1.8 0 0 0 1.8-1.8L17.5 7"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.1" cy="6.9" r="1" fill="currentColor" stroke="none"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg>'
  };

  /* ================================================================== *
   * Ilustrasi placeholder per kategori
   * ================================================================== */

  var ART = {
    'kue-basah': '<svg viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M30 92h60"/><path d="M38 89V62a22 9 0 0 1 44 0v27"/><path d="M38 68c4.5 5.5 10 5.5 14.5 0s10-5.5 14.5 0 10 5.5 14.5 0"/><path d="M50 49V41M60 46V35M70 49V41"/></svg>',
    'kue-kering': '<svg viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="40" y="42" width="40" height="10" rx="3"/><path d="M43 52h34v28a10 10 0 0 1-10 10H53a10 10 0 0 1-10-10Z"/><circle cx="54" cy="66" r="2"/><circle cx="66" cy="70" r="2.4"/><circle cx="58" cy="79" r="2.2"/></svg>',
    makanan: '<svg viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M30 60h60l-6.5 21A12 12 0 0 1 72 89.5H48A12 12 0 0 1 36.5 81Z"/><path d="M30 60h60"/><path d="M52 92h16"/><path d="M45 50c0-4 4-5.5 4-9.5M60 47c0-4 4-5.5 4-9.5M75 50c0-4 4-5.5 4-9.5"/></svg>',
    paket: '<svg viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M40 54h40v38H40z"/><rect x="35" y="43" width="50" height="11" rx="2"/><path d="M60 43v49"/><path d="M60 43c0-8-4-12-9-10s-1 10 9 10Z"/><path d="M60 43c0-8 4-12 9-10s1 10-9 10Z"/></svg>',
    dapur: '<svg viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M34 66h52v16a12 12 0 0 1-12 12H46a12 12 0 0 1-12-12Z"/><path d="M30 66h60"/><path d="M34 74H25M86 74h9"/><path d="M48 56V46M60 54V40M72 56V46"/></svg>',
    ramadan: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z"/><path d="M17.5 4.2v2.6M16.2 5.5h2.6"/></svg>'
  };

  var ART_SIZE = {
    ramadan: '0 0 24 24'
  };

  /* ================================================================== *
   * Placeholder gambar & kartu produk
   * ================================================================== */

  function placeholderHTML(product, options) {
    var opts = options || {};
    var categoryId = product ? product.categoryId : opts.category;
    var name = product ? product.name : '';
    var art = ART[categoryId] || ART['kue-basah'];
    var viewBox = ART_SIZE[categoryId] || '0 0 120 120';
    var label = opts.label || (name ? 'Foto ' + name + ' segera hadir' : 'Foto segera hadir');
    var classes = 'ph' + (opts.className ? ' ' + opts.className : '');

    return '<div class="' + classes + '" role="img" aria-label="' + esc(label) + '">' +
      '<span class="ph__frame" aria-hidden="true"></span>' +
      (opts.chip ? '<span class="ph__chip">' + esc(opts.chip) + '</span>' : '') +
      '<span class="ph__art">' + art.replace('viewBox="0 0 120 120"', 'viewBox="' + viewBox + '"') + '</span>' +
      '<span class="ph__note" aria-hidden="true">Foto segera hadir</span>' +
      '</div>';
  }

  function mediaHTML(product, options) {
    if (product && product.image) {
      return '<img class="ph__photo" src="' + esc(product.image) + '" alt="' + esc('Foto ' + product.name) + '" loading="lazy" decoding="async">';
    }
    return placeholderHTML(product, options);
  }

  function stockBadge(product) {
    if (product.stock === 'soldout') {
      return '<span class="badge badge--out">Habis</span>';
    }
    if (product.stock === 'limited') {
      return '<span class="badge badge--low">Stok terbatas · sisa ' + esc(NK.maxQty(product)) + '</span>';
    }
    return '<span class="badge badge--ok">Tersedia</span>';
  }

  function addButton(product, options) {
    var opts = options || {};
    var reason = NK.blockReason(product);
    var label = 'Tambah';
    if (product.stock === 'soldout') label = 'Habis';
    else if (!NK.isStoreOpen()) label = 'Toko sedang tutup';
    else if (product.ramadan && !NK.isRamadanActive()) label = 'Koleksi tidak aktif';

    return '<button type="button" class="btn btn--sm ' + (reason ? 'btn--muted' : 'btn--primary') + '"' +
      (reason ? ' disabled aria-disabled="true"' : ' data-add="' + esc(product.id) + '"') +
      ' aria-label="' + esc(label + ' — ' + product.name) + '">' + esc(label) + '</button>';
  }

  function productCardHTML(product, index) {
    var href = 'produk.html?id=' + encodeURIComponent(product.id);
    var delay = Math.min(index || 0, 6) * 60;

    return '<article class="pcard reveal" style="--d:' + delay + 'ms">' +
      '<a class="pcard__media" href="' + href + '" tabindex="-1" aria-hidden="true">' +
        '<span class="pcard__badges">' + stockBadge(product) +
          (product.ramadan && NK.isRamadanActive() ? '<span class="badge badge--ramadan">Ramadan</span>' : '') +
        '</span>' +
        mediaHTML(product) +
      '</a>' +
      '<div class="pcard__body">' +
        '<span class="pcard__cat">' + esc(catName(product.categoryId)) + '</span>' +
        '<h3><a href="' + href + '">' + esc(product.name) + '</a></h3>' +
        '<p class="pcard__desc">' + esc(product.description) + '</p>' +
        '<div class="pcard__foot">' +
          '<span class="price">' + money(product.price) + ' <em>/ ' + esc(product.unit) + '</em></span>' +
          addButton(product, { compact: true }) +
        '</div>' +
      '</div>' +
    '</article>';
  }

  /* ================================================================== *
   * Toast (aria-live)
   * ================================================================== */

  function toast(message, variant) {
    var region = document.getElementById('toast-region');
    if (!region) return;
    var node = document.createElement('div');
    node.className = 'toast' + (variant ? ' toast--' + variant : '');
    node.innerHTML = '<span class="toast__icon">' + (variant === 'warn' ? ICON.info : ICON.check) + '</span><p></p>';
    node.querySelector('p').textContent = message;
    region.appendChild(node);

    window.requestAnimationFrame(function () {
      node.classList.add('is-in');
    });

    window.setTimeout(function () {
      node.classList.remove('is-in');
      window.setTimeout(function () {
        if (node.parentNode) node.parentNode.removeChild(node);
      }, 320);
    }, 3800);

    while (region.children.length > 3) {
      region.removeChild(region.firstElementChild);
    }
  }

  /* ================================================================== *
   * Keranjang
   * ================================================================== */

  function refreshCartCount() {
    var count = NK.cartCount();
    $$('[data-cart-count]').forEach(function (node) {
      node.textContent = count > 99 ? '99+' : String(count);
      node.hidden = count === 0;
    });
  }

  function addToCart(id, qty) {
    var product = NK.getProduct(id);
    if (!product) {
      toast('Produk tidak ditemukan.', 'warn');
      return false;
    }

    var reason = NK.blockReason(product);
    if (reason) {
      toast(reason, 'warn');
      return false;
    }

    var limit = NK.maxQty(product);
    if (limit <= 0) {
      toast('Stok ' + product.name + ' sedang habis.', 'warn');
      return false;
    }

    var amount = Math.max(1, Math.floor(Number(qty) || 1));
    var cart = NK.getCart();
    var line = null;
    cart.items.forEach(function (item) {
      if (item.id === product.id) line = item;
    });

    var current = line ? line.qty : 0;
    if (current >= limit) {
      toast('Stok ' + product.name + ' tinggal ' + limit + '.', 'warn');
      return false;
    }

    var next = Math.min(current + amount, limit);
    var clamped = current + amount > limit;

    if (line) line.qty = next;
    else cart.items.push({ id: product.id, qty: next });

    NK.saveCart(cart);
    refreshCartCount();

    if (clamped) {
      toast('Jumlah disesuaikan dengan stok tersisa (' + limit + ').', 'warn');
    } else {
      toast(product.name + ' masuk keranjang.');
    }
    return true;
  }

  /* ================================================================== *
   * Header, navigasi, footer
   * ================================================================== */

  function isActive(key) {
    if (key === 'katalog') return page === 'katalog' || page === 'produk';
    return page === key;
  }

  function navItems() {
    var items = [
      { key: 'home', label: 'Beranda', href: 'index.html' },
      { key: 'katalog', label: 'Katalog', href: 'katalog.html' }
    ];
    if (NK.isRamadanActive()) {
      items.push({ key: 'ramadan', label: 'Ramadan', href: 'ramadan.html' });
    }
    items.push(
      { key: 'tentang', label: 'Tentang', href: 'tentang.html' },
      { key: 'cara-pesan', label: 'Cara Pesan', href: 'cara-pesan.html' },
      { key: 'kontak', label: 'Kontak', href: 'kontak.html' }
    );
    return items;
  }

  var drawerController = null;

  function renderHeader() {
    var host = document.getElementById('site-header');
    if (!host) return;

    var settings = NK.getSettings();
    var open = NK.isStoreOpen();
    var announce = '';

    if (!open) {
      announce = '<div class="announce announce--closed"><span class="announce__dot" aria-hidden="true"></span>' +
        '<span><strong>Toko sedang tutup.</strong> Katalog tetap bisa dijelajahi, ya.</span>' +
        '<a href="kontak.html">Info</a></div>';
    } else if (settings.promoActive && settings.promoText) {
      announce = '<div class="announce"><span class="announce__dot" aria-hidden="true"></span>' +
        '<span>' + esc(settings.promoText) + '</span>' +
        '<a href="katalog.html">Belanja</a></div>';
    }

    var links = navItems().map(function (item) {
      var active = isActive(item.key);
      return '<a class="nav__link' + (active ? ' is-active' : '') + '" href="' + item.href + '"' +
        (active ? ' aria-current="page"' : '') + '>' + item.label + '</a>';
    }).join('');

    host.innerHTML =
      '<header class="site-header">' +
        announce +
        '<div class="container masthead">' +
          '<a class="brand" href="index.html" aria-label="Nins&#39;Kitchen — Beranda">' +
            '<span class="brand__mark" aria-hidden="true">N</span>' +
            '<span class="brand__name">Nins&#39;Kitchen</span>' +
          '</a>' +
          '<nav class="nav" aria-label="Navigasi utama">' + links + '</nav>' +
          '<div class="header-actions">' +
            '<a class="cart-link" href="keranjang.html" aria-label="Keranjang belanja">' +
              ICON.cart +
              '<span class="cart-count" data-cart-count hidden>0</span>' +
            '</a>' +
            '<button class="icon-btn menu-btn" type="button" aria-label="Buka menu" aria-expanded="false" aria-controls="navDrawer" data-drawer-open>' +
              ICON.menu +
            '</button>' +
          '</div>' +
        '</div>' +
      '</header>';
  }

  function renderDrawer() {
    var links = navItems().map(function (item, index) {
      var active = isActive(item.key);
      return '<a class="drawer__link' + (active ? ' is-active' : '') + '" href="' + item.href + '"' +
        (active ? ' aria-current="page"' : '') + '>' +
        '<span class="drawer__num">0' + (index + 1) + '</span>' +
        '<span>' + item.label + '</span>' +
        (active ? '<span class="drawer__dot" aria-hidden="true"></span>' : '') +
      '</a>';
    }).join('');

    var wrap = document.createElement('div');
    wrap.innerHTML =
      '<div class="drawer" id="navDrawer" hidden>' +
        '<div class="drawer__scrim" data-drawer-close></div>' +
        '<aside class="drawer__panel" role="dialog" aria-modal="true" aria-label="Menu navigasi">' +
          '<div class="drawer__head">' +
            '<a class="brand" href="index.html" aria-label="Nins&#39;Kitchen — Beranda">' +
              '<span class="brand__mark" aria-hidden="true">N</span>' +
              '<span class="brand__name">Nins&#39;Kitchen</span>' +
            '</a>' +
            '<button class="icon-btn" type="button" aria-label="Tutup menu" data-drawer-close>' + ICON.close + '</button>' +
          '</div>' +
          '<nav class="drawer__nav" aria-label="Navigasi seluler">' + links + '</nav>' +
          '<div class="drawer__foot">' +
            '<a class="btn btn--primary btn--wide" href="keranjang.html">' +
              ICON.cart + '<span>Keranjang</span><span class="cart-count cart-count--inline" data-cart-count hidden>0</span>' +
            '</a>' +
            '<a class="btn btn--ghost btn--wide" data-wa="' + esc(GENERAL_WA) + '">' + ICON.whatsapp + '<span>WhatsApp</span></a>' +
            '<p class="drawer__note">Balasan di jam yang wajar, ya.</p>' +
          '</div>' +
        '</aside>' +
      '</div>';

    document.body.appendChild(wrap.firstElementChild);
    drawerController = initDrawer();
  }

  function initDrawer() {
    var drawer = document.getElementById('navDrawer');
    var trigger = $('[data-drawer-open]');
    if (!drawer || !trigger) return null;

    var panel = $('.drawer__panel', drawer);
    var closeButtons = $$('[data-drawer-close]', drawer);
    var lastFocus = null;
    var hideTimer = null;

    function focusables() {
      return $$('a[href], button:not([disabled])', panel).filter(function (el) {
        return el.offsetParent !== null;
      });
    }

    function open() {
      window.clearTimeout(hideTimer);
      lastFocus = document.activeElement;
      drawer.hidden = false;
      document.body.classList.add('is-drawer-open');
      trigger.setAttribute('aria-expanded', 'true');
      window.requestAnimationFrame(function () {
        drawer.classList.add('is-open');
      });
      var closeBtn = $('[aria-label="Tutup menu"]', drawer);
      if (closeBtn) closeBtn.focus();
      document.addEventListener('keydown', onKeydown);
    }

    function close() {
      drawer.classList.remove('is-open');
      document.body.classList.remove('is-drawer-open');
      trigger.setAttribute('aria-expanded', 'false');
      document.removeEventListener('keydown', onKeydown);
      hideTimer = window.setTimeout(function () {
        drawer.hidden = true;
      }, 280);
      if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
    }

    function onKeydown(event) {
      if (event.key === 'Escape') {
        event.preventDefault();
        close();
        return;
      }
      if (event.key !== 'Tab') return;
      var list = focusables();
      if (!list.length) return;
      var first = list[0];
      var last = list[list.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    trigger.addEventListener('click', open);
    closeButtons.forEach(function (btn) {
      btn.addEventListener('click', close);
    });
    $$('a', drawer).forEach(function (link) {
      link.addEventListener('click', function () {
        if (!drawer.hidden) close();
      });
    });

    return { open: open, close: close };
  }

  function renderFooter() {
    var host = document.getElementById('site-footer');
    if (!host) return;

    var settings = NK.getSettings();
    var year = new Date().getFullYear();
    var igHandle = String(settings.instagram || '').replace(/^@/, '');
    var igUrl = 'https://instagram.com/' + encodeURIComponent(igHandle);

    var ramadanLink = NK.isRamadanActive()
      ? '<li><a href="ramadan.html">Koleksi Ramadan</a></li>'
      : '';

    host.innerHTML =
      '<footer class="site-footer">' +
        '<div class="container">' +
          '<div class="footer__grid">' +
            '<div class="footer__brand">' +
              '<a class="brand brand--footer" href="index.html">' +
                '<span class="brand__mark" aria-hidden="true">N</span>' +
                '<span class="brand__name">Nins&#39;Kitchen</span>' +
              '</a>' +
              '<p class="footer__blurb">Kue basah dan kue kering buatan rumah, dibuat dalam batch kecil setelah pesanan masuk. Dari dapur kecil, untuk meja-meja hangat di sekitarnya.</p>' +
              '<div class="footer__social">' +
                '<a class="footer__social-link" href="' + esc(NK.waLink(GENERAL_WA)) + '" target="_blank" rel="noopener" aria-label="WhatsApp Nins&#39;Kitchen">' + ICON.whatsapp + '</a>' +
                '<a class="footer__social-link" href="' + esc(igUrl) + '" target="_blank" rel="noopener" aria-label="Instagram Nins&#39;Kitchen">' + ICON.instagram + '</a>' +
              '</div>' +
            '</div>' +
            '<div>' +
              '<h2 class="footer__title">Jelajahi</h2>' +
              '<ul class="footer__links">' +
                '<li><a href="index.html">Beranda</a></li>' +
                '<li><a href="katalog.html">Katalog</a></li>' +
                ramadanLink +
                '<li><a href="tentang.html">Tentang kami</a></li>' +
              '</ul>' +
            '</div>' +
            '<div>' +
              '<h2 class="footer__title">Bantuan</h2>' +
              '<ul class="footer__links">' +
                '<li><a href="cara-pesan.html">Cara pesan</a></li>' +
                '<li><a href="keranjang.html">Keranjang</a></li>' +
                '<li><a href="cara-pesan.html#faq">Pertanyaan umum</a></li>' +
                '<li><a href="kontak.html">Kontak</a></li>' +
              '</ul>' +
            '</div>' +
            '<div>' +
              '<h2 class="footer__title">Kontak</h2>' +
              '<ul class="footer__links footer__links--contact">' +
                '<li><a href="' + esc(NK.waLink(GENERAL_WA)) + '" target="_blank" rel="noopener">' + ICON.whatsapp + '<span>' + esc(NK.formatPhone(settings.whatsapp)) + '</span></a></li>' +
                '<li><a href="' + esc(igUrl) + '" target="_blank" rel="noopener">' + ICON.instagram + '<span>' + esc(settings.instagram) + '</span></a></li>' +
              '</ul>' +
              '<p class="footer__note">Pesanan diantar lewat kurir online. Ongkir dikonfirmasi via WhatsApp.</p>' +
            '</div>' +
          '</div>' +
          '<div class="footer__bottom">' +
            '<p>© ' + year + ' Nins&#39;Kitchen. Dibuat di dapur rumah.</p>' +
            '<p class="footer__bottom-links"><a href="kontak.html">Kontak</a><a class="footer__admin" href="admin.html">Admin</a></p>' +
          '</div>' +
        '</div>' +
      '</footer>';
  }

  /* ================================================================== *
   * Status toko, tautan WhatsApp, reveal
   * ================================================================== */

  function applyWaLinks(root) {
    $$('[data-wa]', root || document).forEach(function (el) {
      var message = el.getAttribute('data-wa') || GENERAL_WA;
      el.setAttribute('href', NK.waLink(message));
      el.setAttribute('target', '_blank');
      el.setAttribute('rel', 'noopener');
    });
  }

  function applyStoreStatus() {
    var open = NK.isStoreOpen();

    $$('[data-store-pill]').forEach(function (node) {
      node.classList.toggle('is-closed', !open);
      node.innerHTML = '<span class="status-dot" aria-hidden="true"></span>' + (open ? 'Menerima pesanan' : 'Sedang tutup');
    });

    $$('[data-store-status]').forEach(function (node) {
      node.textContent = open ? 'Buka' : 'Tutup';
    });

    $$('[data-closed-notice]').forEach(function (node) {
      node.hidden = open;
    });

    $$('[data-open-only]').forEach(function (node) {
      node.hidden = !open;
    });
  }

  function initHeaderScroll() {
    var slot = document.getElementById('site-header');
    if (!slot) return;
    var header = $('.site-header', slot);
    if (!header) return;

    function update() {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    }
    update();
    window.addEventListener('scroll', update, { passive: true });
  }

  var revealObserver = null;

  function initReveal(root) {
    var nodes = $$('.reveal:not(.is-visible)', root || document);
    if (!nodes.length) return;

    if (reduceMotion || !('IntersectionObserver' in window)) {
      nodes.forEach(function (node) { node.classList.add('is-visible'); });
      return;
    }

    if (!revealObserver) {
      revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        });
      }, { rootMargin: '0px 0px -6% 0px', threshold: 0.08 });
    }

    nodes.forEach(function (node) { revealObserver.observe(node); });
  }

  function initCommon() {
    var settings = NK.getSettings();
    document.body.classList.toggle('is-store-closed', !NK.isStoreOpen());

    renderHeader();
    renderDrawer();
    renderFooter();

    refreshCartCount();
    applyWaLinks();
    applyStoreStatus();
    hydrateClosedNotices();
    initHeaderScroll();
    initReveal();

    $$('[data-wa-general]').forEach(function (el) {
      el.setAttribute('href', NK.waLink(GENERAL_WA));
      el.setAttribute('target', '_blank');
      el.setAttribute('rel', 'noopener');
    });

    document.documentElement.style.setProperty('--wa-number', "'" + NK.formatPhone(settings.whatsapp) + "'");
  }

  /* ================================================================== *
   * Tambah ke keranjang (delegasi global)
   * ================================================================== */

  document.addEventListener('click', function (event) {
    var btn = event.target.closest('[data-add]');
    if (!btn) return;
    event.preventDefault();

    var qty = Number(btn.getAttribute('data-qty') || 1);
    var qtySource = btn.getAttribute('data-qty-from');
    if (qtySource) {
      var input = $(qtySource);
      if (input) qty = Number(input.value) || 1;
    }
    addToCart(btn.getAttribute('data-add'), qty);
  });

  window.addEventListener('storage', function (event) {
    if (event.key === NK.KEYS.cart) refreshCartCount();
  });

  /* ================================================================== *
   * Beranda
   * ================================================================== */

  function initHome() {
    var heroProduct = NK.getProduct('bolu-pandan');
    if (heroProduct) {
      $$('[data-hero-name]').forEach(function (node) {
        node.textContent = heroProduct.name;
      });
      $$('[data-hero-price]').forEach(function (node) {
        node.textContent = money(heroProduct.price) + ' / ' + heroProduct.unit;
      });
      var heroMedia = $('[data-hero-media]');
      if (heroMedia) {
        heroMedia.innerHTML = mediaHTML(heroProduct, { className: 'ph--hero', chip: heroProduct.name });
      }
    }

    var featuredHost = $('[data-featured]');
    if (featuredHost) {
      var featured = NK.getProducts().filter(function (product) {
        return product.featured;
      }).slice(0, 4);
      featuredHost.innerHTML = featured.map(productCardHTML).join('');
    }

    $$('[data-cat-count]').forEach(function (node) {
      var categoryId = node.getAttribute('data-cat-count');
      var count = NK.getProducts({ category: categoryId }).length;
      node.textContent = count ? count + ' pilihan' : 'Belum tersedia';
    });

    var teaser = $('[data-ramadan-teaser]');
    if (teaser) teaser.hidden = !NK.isRamadanActive();
  }

  /* ================================================================== *
   * Katalog
   * ================================================================== */

  function initCatalog() {
    var grid = $('[data-catalog-grid]');
    if (!grid) return;

    var search = $('[data-catalog-search]');
    var clearBtn = $('[data-catalog-clear]');
    var empty = $('[data-catalog-empty]');
    var countEl = $('[data-catalog-count]');
    var ramadanPill = $('[data-ramadan-pill]');
    var pills = $$('[data-cat-filter]');
    var state = { q: '', cat: 'all' };
    var timer = null;

    var params = new URLSearchParams(window.location.search);
    var initialCat = params.get('kategori');
    if (initialCat === 'ramadan' && NK.isRamadanActive()) {
      state.cat = 'ramadan';
    } else if (initialCat && NK.getCategory(initialCat)) {
      state.cat = initialCat;
    }

    if (ramadanPill) ramadanPill.hidden = !NK.isRamadanActive();

    function matches(product) {
      if (state.cat === 'ramadan') {
        if (!product.ramadan) return false;
      } else if (state.cat !== 'all' && product.categoryId !== state.cat) {
        return false;
      }
      if (state.q && product.name.toLowerCase().indexOf(state.q.toLowerCase()) === -1) return false;
      return true;
    }

    function render() {
      var all = NK.getProducts();
      var list = all.filter(matches);

      grid.innerHTML = list.map(productCardHTML).join('');

      if (empty) {
        empty.hidden = list.length > 0;
        var message = $('[data-empty-msg]', empty);
        if (message) {
          message.textContent = state.q
            ? 'Belum ada yang cocok dengan “' + state.q + '”. Coba kata lain, atau lihat semua pilihan.'
            : 'Belum ada produk di kategori ini untuk saat ini.';
        }
      }

      if (countEl) {
        countEl.textContent = list.length
          ? 'Menampilkan ' + list.length + ' dari ' + all.length + ' pilihan'
          : 'Tidak ada hasil';
      }

      if (clearBtn) clearBtn.hidden = !state.q;

      pills.forEach(function (pill) {
        var value = pill.getAttribute('data-cat-filter');
        var on = value === state.cat;
        pill.classList.toggle('is-active', on);
        pill.setAttribute('aria-pressed', on ? 'true' : 'false');
      });

      initReveal(grid);
    }

    if (search) {
      search.addEventListener('input', function () {
        window.clearTimeout(timer);
        var value = search.value;
        timer = window.setTimeout(function () {
          state.q = value.trim();
          render();
        }, 180);
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        if (search) {
          search.value = '';
          search.focus();
        }
        state.q = '';
        render();
      });
    }

    pills.forEach(function (pill) {
      pill.addEventListener('click', function () {
        state.cat = pill.getAttribute('data-cat-filter');
        render();
      });
    });

    var resetBtn = $('[data-empty-reset]');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        state.q = '';
        state.cat = 'all';
        if (search) search.value = '';
        if (clearBtn) clearBtn.hidden = true;
        render();
      });
    }

    render();
  }

  /* ================================================================== *
   * Detail produk
   * ================================================================== */

  function productWaMessage(product, qty) {
    return "Halo Nins'Kitchen! Saya mau pesan " + product.name + ' (' + product.unit + ') — ' +
      money(product.price) + '.\n\nJumlah: ' + qty +
      '\n\nApakah stoknya masih tersedia? Terima kasih.';
  }

  function initProduct() {
    var params = new URLSearchParams(window.location.search);
    var product = params.get('id') ? NK.getProduct(params.get('id')) : null;
    var view = $('[data-product-view]');
    var invalid = $('[data-product-invalid]');
    var relatedSection = $('[data-related]');

    if (!product) {
      if (view) view.hidden = true;
      if (invalid) invalid.hidden = false;
      if (relatedSection) relatedSection.hidden = true;
      document.body.classList.remove('has-sticky');
      document.title = "Produk tidak ditemukan — Nins'Kitchen";
      return;
    }

    if (view) view.hidden = false;
    if (invalid) invalid.hidden = true;
    document.title = product.name + " — Nins'Kitchen";

    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', truncate(product.description, 155));

    var reason = NK.blockReason(product);
    var limit = NK.maxQty(product);
    var active = NK.isRamadanActive();

    $$('[data-product-category]').forEach(function (node) {
      node.textContent = catName(product.categoryId);
    });
    $$('[data-product-name]').forEach(function (node) {
      node.textContent = product.name;
    });

    var priceEl = $('[data-product-price]');
    if (priceEl) {
      priceEl.innerHTML = money(product.price) + ' <em>/ ' + esc(product.unit) + '</em>';
    }

    var descEl = $('[data-product-desc]');
    if (descEl) descEl.textContent = product.description;

    var mediaEl = $('[data-product-media]');
    if (mediaEl) mediaEl.innerHTML = mediaHTML(product, { className: 'ph--product' });

    var stockEl = $('[data-product-stock]');
    if (stockEl) {
      stockEl.innerHTML = stockBadge(product) +
        (product.ramadan && active ? '<span class="badge badge--ramadan">Ramadan</span>' : '');
    }

    var crumbs = $('[data-product-crumbs]');
    if (crumbs) {
      crumbs.innerHTML = '<li><a href="index.html">Beranda</a></li>' +
        '<li><a href="katalog.html">Katalog</a></li>' +
        '<li aria-current="page">' + esc(product.name) + '</li>';
    }

    var ramadanNotice = $('[data-product-ramadan-notice]');
    if (ramadanNotice) ramadanNotice.hidden = !(product.ramadan && !active);

    var qtyInput = $('#product-qty');
    var stepButtons = $$('[data-qty-step]');
    var addBtn = $('[data-product-add]');
    var stickyPrice = $('[data-sticky-price]');
    var stickyAdd = $('[data-sticky-add]');
    var stockNote = $('[data-product-stock-note]');

    if (qtyInput) {
      qtyInput.max = String(Math.max(1, limit));
      if (limit <= 0) qtyInput.disabled = true;
    }

    if (stockNote) {
      if (product.stock === 'limited' && limit > 0) {
        stockNote.textContent = 'Tersisa ' + limit + ' ' + product.unit + ' — jumlah di keranjang otomatis dibatasi.';
        stockNote.hidden = false;
      } else if (product.stock === 'soldout') {
        stockNote.textContent = 'Stok habis untuk saat ini. Coba lagi nanti, ya.';
        stockNote.hidden = false;
      } else {
        stockNote.hidden = true;
      }
    }

    if (addBtn) {
      addBtn.disabled = reason !== '';
      if (reason) {
        addBtn.classList.add('btn--muted');
        addBtn.textContent = reason === 'Toko sedang tutup' ? 'Toko sedang tutup'
          : reason === 'Habis' ? 'Habis'
          : 'Koleksi tidak aktif';
        addBtn.setAttribute('aria-label', reason + ' — ' + product.name);
      } else {
        addBtn.setAttribute('data-add', product.id);
        addBtn.setAttribute('data-qty-from', '#product-qty');
      }
    }

    if (stickyPrice) stickyPrice.textContent = money(product.price);
    if (stickyAdd) {
      if (reason) {
        stickyAdd.disabled = true;
        stickyAdd.classList.add('btn--muted');
        stickyAdd.textContent = reason === 'Toko sedang tutup' ? 'Toko sedang tutup' : 'Tidak tersedia';
      } else {
        stickyAdd.setAttribute('data-add', product.id);
        stickyAdd.setAttribute('data-qty-from', '#product-qty');
      }
    }

    function refreshSteps() {
      if (!qtyInput) return;
      var current = Number(qtyInput.value) || 1;
      stepButtons.forEach(function (button) {
        var step = Number(button.getAttribute('data-qty-step')) || 0;
        button.disabled = step < 0 ? current <= 1 : current >= Math.max(1, limit);
      });
    }

    function setQty(next) {
      if (!qtyInput) return;
      var safeMax = Math.max(1, limit);
      var value = Math.max(1, Math.min(safeMax, Math.floor(Number(next) || 1)));
      qtyInput.value = String(value);
      refreshSteps();
    }

    refreshSteps();

    stepButtons.forEach(function (button) {
      button.addEventListener('click', function () {
        var step = Number(button.getAttribute('data-qty-step')) || 0;
        setQty((Number(qtyInput.value) || 1) + step);
      });
    });

    if (qtyInput) {
      qtyInput.addEventListener('input', function () {
        var digits = String(qtyInput.value).replace(/[^\d]/g, '');
        if (!digits) return;
        if (Number(digits) > Math.max(1, limit)) setQty(digits);
      });
      qtyInput.addEventListener('change', function () {
        setQty(qtyInput.value);
      });
      qtyInput.addEventListener('blur', function () {
        setQty(qtyInput.value);
      });
    }

    var waBtn = $('[data-product-wa]');
    if (waBtn) {
      var directLabel = $('[data-wa-direct-label]', waBtn);
      if (reason) {
        waBtn.classList.add('is-disabled');
        waBtn.removeAttribute('href');
        waBtn.setAttribute('aria-disabled', 'true');
        waBtn.setAttribute('role', 'button');
        waBtn.setAttribute('tabindex', '0');
        if (directLabel) directLabel.textContent = 'Tanya via WhatsApp';
      } else {
        waBtn.setAttribute('href', NK.waLink(productWaMessage(product, 1)));
        waBtn.setAttribute('target', '_blank');
        waBtn.setAttribute('rel', 'noopener');
      }
      waBtn.addEventListener('click', function (event) {
        if (reason) {
          event.preventDefault();
          toast(reason, 'warn');
          return;
        }
        waBtn.setAttribute('href', NK.waLink(productWaMessage(product, Number(qtyInput ? qtyInput.value : 1) || 1)));
      });
      waBtn.addEventListener('keydown', function (event) {
        if (reason && (event.key === 'Enter' || event.key === ' ')) {
          event.preventDefault();
          toast(reason, 'warn');
        }
      });
    }

    document.body.classList.add('has-sticky');
    var stickyBar = $('[data-sticky]');
    if (stickyBar) stickyBar.classList.add('is-active');

    if (relatedSection) {
      var related = NK.getProducts({ category: product.categoryId }).filter(function (item) {
        return item.id !== product.id;
      }).slice(0, 3);
      var relatedGrid = $('[data-related-grid]');
      if (related.length && relatedGrid) {
        relatedSection.hidden = false;
        relatedGrid.innerHTML = related.map(productCardHTML).join('');
      } else {
        relatedSection.hidden = true;
      }
    }
  }

  /* ================================================================== *
   * Keranjang
   * ================================================================== */

  function initCartPage() {
    var host = $('[data-cart-lines]');
    if (!host) return;

    var content = $('[data-cart-content]');
    var empty = $('[data-cart-empty]');
    var closed = !NK.isStoreOpen();

    function resolved() {
      return NK.getCart().items.map(function (item) {
        return { item: item, product: NK.getProduct(item.id) };
      }).filter(function (entry) {
        return !!entry.product;
      });
    }

    function lineHTML(entry) {
      var product = entry.product;
      var qty = entry.item.qty;
      var max = NK.maxQty(product);
      var href = 'produk.html?id=' + encodeURIComponent(product.id);
      var stockText = product.stock === 'limited'
        ? 'Sisa ' + max
        : (product.stock === 'soldout' ? 'Habis' : '');

      return '<article class="cart-line">' +
        '<a class="cart-line__media" href="' + href + '" tabindex="-1" aria-hidden="true">' + mediaHTML(product) + '</a>' +
        '<div class="cart-line__info">' +
          '<span class="pcard__cat">' + esc(catName(product.categoryId)) + '</span>' +
          '<h2 class="cart-line__title"><a href="' + href + '">' + esc(product.name) + '</a></h2>' +
          '<p class="cart-line__meta">' + money(product.price) + ' · ' + esc(product.unit) + '</p>' +
          '<div class="cart-line__controls">' +
            '<div class="qty qty--sm" role="group" aria-label="Jumlah ' + esc(product.name) + '">' +
              '<button type="button" data-cart-dec="' + esc(product.id) + '" aria-label="Kurangi jumlah ' + esc(product.name) + '"' + (qty <= 1 ? ' disabled' : '') + '>' + ICON.minus + '</button>' +
              '<input type="text" inputmode="numeric" value="' + qty + '" data-cart-qty="' + esc(product.id) + '" aria-label="Jumlah ' + esc(product.name) + '">' +
              '<button type="button" data-cart-inc="' + esc(product.id) + '" aria-label="Tambah jumlah ' + esc(product.name) + '"' + (qty >= max ? ' disabled' : '') + '>' + ICON.plus + '</button>' +
            '</div>' +
            (stockText ? '<span class="cart-line__stock">' + esc(stockText) + '</span>' : '') +
            '<button type="button" class="text-btn" data-cart-remove="' + esc(product.id) + '">Hapus</button>' +
          '</div>' +
        '</div>' +
        '<div class="cart-line__side">' +
          '<span class="cart-line__total">' + money(product.price * qty) + '</span>' +
          '<span class="cart-line__unit">' + qty + ' × ' + money(product.price) + '</span>' +
        '</div>' +
      '</article>';
    }

    function render() {
      var items = resolved();
      var hasItems = items.length > 0;

      if (content) content.hidden = !hasItems;
      if (empty) empty.hidden = hasItems;
      if (!hasItems) return;

      host.innerHTML = items.map(lineHTML).join('');

      var subtotal = NK.cartSubtotal(items.map(function (entry) {
        return { id: entry.product.id, qty: entry.item.qty };
      }));

      var subtotalEl = $('[data-cart-subtotal]');
      if (subtotalEl) subtotalEl.textContent = money(subtotal);

      var totalEl = $('[data-cart-total]');
      if (totalEl) totalEl.textContent = money(subtotal);

      var countEl = $('[data-cart-item-count]');
      if (countEl) {
        var count = items.reduce(function (sum, entry) { return sum + entry.item.qty; }, 0);
        countEl.textContent = count + ' item';
      }

      var checkoutLink = $('[data-checkout-link]');
      var checkoutLabel = $('[data-checkout-label]');
      if (checkoutLink) {
        checkoutLink.classList.toggle('is-disabled', closed);
        checkoutLink.setAttribute('aria-disabled', closed ? 'true' : 'false');
        if (closed && checkoutLabel) checkoutLabel.textContent = 'Toko sedang tutup';
        else if (checkoutLabel) checkoutLabel.textContent = 'Lanjut ke checkout';
      }

      initReveal(host);
    }

    function updateQty(id, next) {
      var cart = NK.getCart();
      var product = NK.getProduct(id);
      var line = null;
      cart.items.forEach(function (item) {
        if (item.id === id) line = item;
      });
      if (!line || !product) return;

      var max = NK.maxQty(product);
      if (max <= 0) {
        cart.items = cart.items.filter(function (item) { return item.id !== id; });
        NK.saveCart(cart);
        refreshCartCount();
        render();
        toast(product.name + ' dihapus karena stok habis.', 'warn');
        return;
      }

      var requested = Math.floor(Number(next));
      if (!isFinite(requested)) requested = 1;
      var qty = Math.max(1, Math.min(max, requested));

      if (qty !== requested) {
        toast('Jumlah disesuaikan dengan stok tersisa (' + max + ').', 'warn');
      }

      line.qty = qty;
      NK.saveCart(cart);
      refreshCartCount();
      render();
    }

    host.addEventListener('click', function (event) {
      var inc = event.target.closest('[data-cart-inc]');
      var dec = event.target.closest('[data-cart-dec]');
      var remove = event.target.closest('[data-cart-remove]');

      if (inc) {
        var id = inc.getAttribute('data-cart-inc');
        updateQty(id, NK.cartQty(id) + 1);
      } else if (dec) {
        var decId = dec.getAttribute('data-cart-dec');
        updateQty(decId, NK.cartQty(decId) - 1);
      } else if (remove) {
        var removeId = remove.getAttribute('data-cart-remove');
        var product = NK.getProduct(removeId);
        var cart = NK.getCart();
        cart.items = cart.items.filter(function (item) { return item.id !== removeId; });
        NK.saveCart(cart);
        refreshCartCount();
        render();
        toast((product ? product.name : 'Produk') + ' dihapus dari keranjang.', 'warn');
      }
    });

    host.addEventListener('change', function (event) {
      var input = event.target.closest('[data-cart-qty]');
      if (!input) return;
      updateQty(input.getAttribute('data-cart-qty'), input.value);
    });

    var checkoutLink = $('[data-checkout-link]');
    if (checkoutLink) {
      checkoutLink.addEventListener('click', function (event) {
        if (closed) {
          event.preventDefault();
          toast('Toko sedang tutup', 'warn');
        }
      });
    }

    render();
  }

  /* ================================================================== *
   * Checkout
   * ================================================================== */

  function toISODate(date) {
    var month = String(date.getMonth() + 1).padStart(2, '0');
    var day = String(date.getDate()).padStart(2, '0');
    return date.getFullYear() + '-' + month + '-' + day;
  }

  function initCheckout() {
    var form = $('[data-checkout-form]');
    if (!form) return;

    var main = $('[data-checkout-main]');
    var empty = $('[data-checkout-empty]');
    var success = $('[data-checkout-success]');
    var submitBtn = $('[data-checkout-submit]');
    var dateInput = $('#order-date');
    var lastMessage = '';
    var minDate = new Date();
    minDate.setHours(0, 0, 0, 0);
    minDate.setDate(minDate.getDate() + 2);

    if (dateInput) {
      dateInput.min = toISODate(minDate);
    }
    var dateHint = $('[data-date-hint]');
    if (dateHint) {
      dateHint.textContent = 'Paling cepat ' + NK.formatDateID(toISODate(minDate)) + ', karena kue dibuat setelah pesanan masuk.';
    }

    function resolvedItems() {
      return NK.getCart().items.map(function (item) {
        return { item: item, product: NK.getProduct(item.id) };
      }).filter(function (entry) {
        return !!entry.product;
      });
    }

    function subtotal() {
      return NK.cartSubtotal(NK.getCart());
    }

    function voucherState() {
      var cart = NK.getCart();
      if (!cart.voucher) return { code: null, ok: false, discount: 0 };
      var check = NK.validateVoucher(cart.voucher, subtotal());
      if (!check.ok) {
        return { code: cart.voucher, ok: false, discount: 0, error: check.error };
      }
      return { code: check.code, ok: true, discount: check.discount };
    }

    function totals() {
      var sub = subtotal();
      var voucher = voucherState();
      var discount = voucher.ok ? voucher.discount : 0;
      return {
        subtotal: sub,
        voucher: voucher.ok ? voucher.code : null,
        discount: discount,
        total: Math.max(0, sub - discount)
      };
    }

    function availabilityIssue() {
      var cart = NK.getCart();
      var items = resolvedItems();
      if (!items.length) return 'Keranjangmu masih kosong.';

      for (var i = 0; i < items.length; i++) {
        var entry = items[i];
        var product = entry.product;
        if (product.stock === 'soldout') {
          return product.name + ' sudah habis. Hapus atau sesuaikan jumlahnya di keranjang.';
        }
        if (product.ramadan && !NK.isRamadanActive()) {
          return product.name + ' termasuk koleksi Ramadan yang sedang tidak aktif.';
        }
        if (entry.item.qty > NK.maxQty(product)) {
          return 'Jumlah ' + product.name + ' melebihi stok tersisa (' + NK.maxQty(product) + '). Sesuaikan di keranjang.';
        }
      }
      if (!cart.items.length) return 'Keranjangmu masih kosong.';
      return '';
    }

    function setFieldError(id, message) {
      var input = document.getElementById(id);
      if (!input) return;
      var field = input.closest('.field');
      var error = $('[data-error-for="' + id + '"]');
      if (field) field.classList.toggle('is-invalid', !!message);
      if (error) {
        error.textContent = message || '';
        error.hidden = !message;
      }
      input.setAttribute('aria-invalid', message ? 'true' : 'false');
    }

    function collect() {
      return {
        nama: ($('#order-name') || {}).value ? $('#order-name').value.trim() : '',
        wa: ($('#order-wa') || {}).value ? $('#order-wa').value.trim() : '',
        alamat: ($('#order-address') || {}).value ? $('#order-address').value.trim() : '',
        tanggal: ($('#order-date') || {}).value || '',
        waktu: ($('#order-time') || {}).value || '',
        catatan: ($('#order-note') || {}).value ? $('#order-note').value.trim() : ''
      };
    }

    function validate(values) {
      var invalid = [];
      var waDigits = values.wa.replace(/[^\d]/g, '');

      if (values.nama.length < 2) {
        setFieldError('order-name', 'Tulis nama penerima, minimal 2 karakter.');
        invalid.push('order-name');
      } else {
        setFieldError('order-name', '');
      }

      if (waDigits.length < 9 || waDigits.length > 15) {
        setFieldError('order-wa', 'Nomor WhatsApp belum valid. Contoh: 0812 3456 7890.');
        invalid.push('order-wa');
      } else {
        setFieldError('order-wa', '');
      }

      if (values.alamat.length < 10) {
        setFieldError('order-address', 'Tulis alamat lengkap, minimal 10 karakter, supaya kurir tidak tersesat.');
        invalid.push('order-address');
      } else {
        setFieldError('order-address', '');
      }

      var chosen = NK.parseDateInput(values.tanggal);
      if (!chosen) {
        setFieldError('order-date', 'Pilih tanggal pengiriman.');
        invalid.push('order-date');
      } else if (chosen.getTime() < minDate.getTime()) {
        setFieldError('order-date', 'Paling cepat ' + NK.formatDateID(toISODate(minDate)) + '.');
        invalid.push('order-date');
      } else {
        setFieldError('order-date', '');
      }

      if (!values.waktu) {
        setFieldError('order-time', 'Pilih waktu pengiriman.');
        invalid.push('order-time');
      } else {
        setFieldError('order-time', '');
      }

      return invalid;
    }

    function buildOrderMessage(values, items, sum) {
      var lines = [];
      lines.push("Halo Nins'Kitchen! Saya mau pesan:");
      lines.push('');
      items.forEach(function (entry, index) {
        var product = entry.product;
        var qty = entry.item.qty;
        lines.push((index + 1) + '. ' + product.name + ' — ' + qty + ' × ' + money(product.price) +
          ' = ' + money(product.price * qty));
      });
      lines.push('');
      lines.push('Subtotal: ' + money(sum.subtotal));
      if (sum.voucher) {
        lines.push('Voucher ' + sum.voucher + ': −' + money(sum.discount));
      }
      lines.push('Total: ' + money(sum.total));
      lines.push('');
      lines.push('Nama: ' + values.nama);
      lines.push('WhatsApp: ' + values.wa);
      lines.push('Alamat: ' + values.alamat);
      lines.push('Pengiriman: Kurir online (ongkir dikonfirmasi)');
      lines.push('Tanggal: ' + NK.formatDateID(values.tanggal));
      lines.push('Waktu: ' + values.waktu);
      lines.push('Catatan: ' + (values.catatan || '-'));
      return lines.join('\n');
    }

    function renderSummary() {
      var items = resolvedItems();
      var sum = totals();
      var voucher = voucherState();
      var cart = NK.getCart();

      var itemsHost = $('[data-summary-items]');
      if (itemsHost) {
        itemsHost.innerHTML = items.map(function (entry) {
          return '<div class="summary__item">' +
            '<span>' + esc(entry.product.name) + ' <span class="summary__qty">× ' + entry.item.qty + '</span></span>' +
            '<strong>' + money(entry.product.price * entry.item.qty) + '</strong>' +
          '</div>';
        }).join('');
      }

      var subEl = $('[data-summary-subtotal]');
      if (subEl) subEl.textContent = money(sum.subtotal);

      var totalEl = $('[data-summary-total]');
      if (totalEl) totalEl.textContent = money(sum.total);

      var discountRow = $('[data-summary-discount-row]');
      var discountEl = $('[data-summary-discount]');
      if (discountRow) discountRow.hidden = !voucher.ok;
      if (discountEl) discountEl.textContent = '−' + money(voucher.discount);

      var countEl = $('[data-summary-count]');
      if (countEl) {
        var count = items.reduce(function (total, entry) { return total + entry.item.qty; }, 0);
        countEl.textContent = count + ' item';
      }

      var formPanel = $('[data-voucher-form]');
      var appliedPanel = $('[data-voucher-applied]');
      var appliedCode = $('[data-voucher-code]');
      var appliedNote = $('[data-voucher-note]');
      var appliedDiscount = $('[data-voucher-discount]');

      if (cart.voucher) {
        if (formPanel) formPanel.hidden = true;
        if (appliedPanel) appliedPanel.hidden = false;
        if (appliedCode) appliedCode.textContent = cart.voucher;
        if (appliedDiscount) appliedDiscount.textContent = voucher.ok ? '−' + money(voucher.discount) : 'Belum bisa dipakai';
        if (appliedNote) {
          appliedNote.textContent = voucher.ok
            ? 'Voucher berhasil dipakai.'
            : voucher.error || 'Voucher tidak lagi memenuhi syarat.';
          appliedNote.classList.toggle('is-warning', !voucher.ok);
        }
      } else {
        if (formPanel) formPanel.hidden = false;
        if (appliedPanel) appliedPanel.hidden = true;
      }

      var warning = $('[data-stock-warning]');
      var issue = availabilityIssue();
      if (warning) {
        warning.hidden = !issue;
        var warningText = $('[data-stock-warning-text]', warning);
        if (warningText) warningText.textContent = issue;
      }

      if (submitBtn) {
        var closed = !NK.isStoreOpen();
        submitBtn.disabled = closed || !!issue;
        submitBtn.textContent = closed ? 'Toko sedang tutup' : 'Kirim pesanan via WhatsApp';
      }
    }

    var items = resolvedItems();
    if (!items.length) {
      if (main) main.hidden = true;
      if (empty) empty.hidden = false;
      return;
    }
    if (main) main.hidden = false;
    if (empty) empty.hidden = true;
    if (success) success.hidden = true;

    renderSummary();

    /* Voucher */
    var voucherInput = $('#voucher-code');
    var voucherApply = $('[data-voucher-apply]');
    var voucherError = $('[data-voucher-error]');

    function applyVoucher() {
      if (!voucherInput) return;
      var check = NK.validateVoucher(voucherInput.value, subtotal());
      if (!check.ok) {
        if (voucherError) {
          voucherError.textContent = check.error;
          voucherError.hidden = false;
        }
        if (voucherInput.closest('.field')) voucherInput.closest('.field').classList.add('is-invalid');
        voucherInput.setAttribute('aria-invalid', 'true');
        return;
      }
      var cart = NK.getCart();
      cart.voucher = check.code;
      NK.saveCart(cart);
      if (voucherError) voucherError.hidden = true;
      if (voucherInput.closest('.field')) voucherInput.closest('.field').classList.remove('is-invalid');
      voucherInput.setAttribute('aria-invalid', 'false');
      voucherInput.value = '';
      toast('Voucher ' + check.code + ' berhasil dipakai.');
      renderSummary();
    }

    if (voucherApply) voucherApply.addEventListener('click', applyVoucher);
    if (voucherInput) {
      voucherInput.addEventListener('keydown', function (event) {
        if (event.key === 'Enter') {
          event.preventDefault();
          applyVoucher();
        }
      });
      voucherInput.addEventListener('input', function () {
        if (voucherError) voucherError.hidden = true;
        if (voucherInput.closest('.field')) voucherInput.closest('.field').classList.remove('is-invalid');
      });
    }

    var voucherRemove = $('[data-voucher-remove]');
    if (voucherRemove) {
      voucherRemove.addEventListener('click', function () {
        var cart = NK.getCart();
        cart.voucher = null;
        NK.saveCart(cart);
        renderSummary();
        toast('Voucher dilepas.', 'warn');
      });
    }

    /* Hapus error saat pengguna mengetik */
    ['order-name', 'order-wa', 'order-address', 'order-date', 'order-time'].forEach(function (id) {
      var input = document.getElementById(id);
      if (!input) return;
      input.addEventListener('input', function () { setFieldError(id, ''); });
      input.addEventListener('change', function () { setFieldError(id, ''); });
    });

    function showSuccess(values, orderItems, sum) {
      if (!success) return;
      if (main) main.hidden = true;
      success.hidden = false;

      var nameEl = $('[data-success-name]');
      if (nameEl) nameEl.textContent = values.nama;
      var dateEl = $('[data-success-date]');
      if (dateEl) dateEl.textContent = NK.formatDateID(values.tanggal) + ', ' + values.waktu.toLowerCase();
      var totalEl = $('[data-success-total]');
      if (totalEl) totalEl.textContent = money(sum.total);

      var recap = $('[data-success-items]');
      if (recap) {
        recap.innerHTML = orderItems.map(function (entry) {
          return '<div class="summary__item"><span>' + esc(entry.product.name) + ' <span class="summary__qty">× ' + entry.item.qty + '</span></span>' +
            '<strong>' + money(entry.product.price * entry.item.qty) + '</strong></div>';
        }).join('');
      }

      success.setAttribute('tabindex', '-1');
      success.focus({ preventScroll: true });
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    }

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      if (!NK.isStoreOpen()) {
        toast('Toko sedang tutup', 'warn');
        return;
      }

      var issue = availabilityIssue();
      if (issue) {
        toast(issue, 'warn');
        renderSummary();
        return;
      }

      var values = collect();
      var invalid = validate(values);
      if (invalid.length) {
        var first = document.getElementById(invalid[0]);
        if (first) first.focus();
        toast('Ada isian yang perlu dilengkapi.', 'warn');
        return;
      }

      var orderItems = resolvedItems();
      var sum = totals();
      lastMessage = buildOrderMessage(values, orderItems, sum);

      window.open(NK.waLink(lastMessage), '_blank', 'noopener');
      showSuccess(values, orderItems, sum);
    });

    var resendBtn = $('[data-success-resend]');
    if (resendBtn) {
      resendBtn.addEventListener('click', function () {
        if (!lastMessage) return;
        window.open(NK.waLink(lastMessage), '_blank', 'noopener');
      });
    }

    var clearBtn = $('[data-success-clear]');
    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        NK.clearCart();
        refreshCartCount();
        if (success) success.hidden = true;
        if (main) main.hidden = true;
        if (empty) empty.hidden = false;
        toast('Keranjang sudah dikosongkan.');
      });
    }
  }

  /* ================================================================== *
   * Koleksi Ramadan
   * ================================================================== */

  function initRamadan() {
    var settings = NK.getSettings();
    var active = NK.isRamadanActive();
    var off = $('[data-ramadan-off]');
    var on = $('[data-ramadan-on]');

    if (off) off.hidden = active;
    if (on) on.hidden = !active;
    if (!active) return;

    var promoEl = $('[data-ramadan-promo]');
    if (promoEl) {
      promoEl.textContent = settings.promoActive && settings.promoText
        ? settings.promoText
        : 'Pesanan hampers sebaiknya dibuat minimal tiga hari sebelumnya, ya.';
    }

    var groups = [
      { key: 'takjil', eyebrow: 'Sajian berbuka', title: 'Takjil', desc: 'Camilan hangat untuk membuka puasa, dikemas rapi dan siap dibagi.' },
      { key: 'kue-lebaran', eyebrow: 'Untuk meja tamu', title: 'Kue Lebaran', desc: 'Nastar, kastengel, dan kue kering lain yang bikin meja tamu terasa lengkap.' },
      { key: 'hampers', eyebrow: 'Bingkisan', title: 'Hampers', desc: 'Kemasan cantik dengan kartu ucapan — untuk keluarga, rekan, atau tetangga.' },
      { key: 'paket', eyebrow: 'Siap santap', title: 'Paket Ramadan', desc: 'Paket iftar keluarga dan paket berbagi, tinggal hangatkan lalu santap bersama.' }
    ];

    var host = $('[data-ramadan-groups]');
    if (!host) return;

    var html = groups.map(function (group) {
      var list = NK.getProducts({ ramadanGroup: group.key });
      if (!list.length) return '';
      return '<section class="collection">' +
        '<div class="collection__head">' +
          '<div>' +
            '<span class="eyebrow">' + esc(group.eyebrow) + '</span>' +
            '<h2>' + esc(group.title) + '</h2>' +
          '</div>' +
          '<p>' + esc(group.desc) + '</p>' +
        '</div>' +
        '<div class="grid grid--products">' + list.map(productCardHTML).join('') + '</div>' +
      '</section>';
    }).join('');

    host.innerHTML = html ||
      '<p class="collection__empty">Koleksi Ramadan sedang disiapkan. Coba lagi sebentar lagi, ya.</p>';
  }

  /* ================================================================== *
   * Tentang & halaman statis
   * ================================================================== */

  function initTentang() {
    var host = $('[data-kitchen-media]');
    if (host) {
      host.innerHTML = placeholderHTML(null, {
        category: 'dapur',
        className: 'ph--wide',
        label: 'Foto dapur Nins\u2019Kitchen segera hadir'
      });
    }
  }

  function initFaq() {
    var items = $$('[data-faq]');
    if (!items.length) return;

    items.forEach(function (item) {
      var button = $('[data-faq-toggle]', item);
      var panel = $('[data-faq-panel]', item);
      if (!button || !panel) return;

      button.setAttribute('aria-expanded', 'false');
      panel.setAttribute('aria-hidden', 'true');

      button.addEventListener('click', function () {
        var isOpen = button.getAttribute('aria-expanded') === 'true';

        items.forEach(function (other) {
          if (other === item) return;
          var otherBtn = $('[data-faq-toggle]', other);
          var otherPanel = $('[data-faq-panel]', other);
          other.classList.remove('is-open');
          if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
          if (otherPanel) otherPanel.setAttribute('aria-hidden', 'true');
        });

        item.classList.toggle('is-open', !isOpen);
        button.setAttribute('aria-expanded', isOpen ? 'false' : 'true');
        panel.setAttribute('aria-hidden', isOpen ? 'true' : 'false');
      });
    });
  }

  function initKontak() {
    var settings = NK.getSettings();

    $$('[data-contact-phone]').forEach(function (node) {
      node.textContent = NK.formatPhone(settings.whatsapp);
    });
    $$('[data-contact-ig]').forEach(function (node) {
      node.textContent = settings.instagram;
    });

    var igHandle = String(settings.instagram || '').replace(/^@/, '');
    $$('[data-instagram-link]').forEach(function (link) {
      if (igHandle) link.setAttribute('href', 'https://instagram.com/' + encodeURIComponent(igHandle));
    });

    var note = $('[data-hours-note]');
    if (note) {
      note.textContent = NK.isStoreOpen()
        ? 'Hari ini mamah menerima pesanan. Kirim pesan kapan saja — balasan menyusul di jam yang wajar.'
        : settings.closedMessage;
    }
  }

  /* ================================================================== *
   * Teks notifikasi toko dari settings
   * ================================================================== */

  function hydrateClosedNotices() {
    var settings = NK.getSettings();
    $$('[data-closed-title]').forEach(function (node) {
      node.textContent = settings.closedTitle;
    });
    $$('[data-closed-message]').forEach(function (node) {
      node.textContent = settings.closedMessage;
    });
  }

  /* ================================================================== *
   * Mulai
   * ================================================================== */

  initCommon();

  if (page === 'home') initHome();
  else if (page === 'katalog') initCatalog();
  else if (page === 'produk') initProduct();
  else if (page === 'keranjang') initCartPage();
  else if (page === 'checkout') initCheckout();
  else if (page === 'ramadan') initRamadan();
  else if (page === 'tentang') initTentang();
  else if (page === 'cara-pesan') initFaq();
  else if (page === 'kontak') initKontak();

  initReveal();
})();
