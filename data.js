/* Nins'Kitchen — lapisan data bersama (Phase 1)
   Semua halaman dan (nanti) dashboard admin memakai window.NK ini. */
(function (window) {
  'use strict';

  var KEYS = {
    data: 'ninskitchen_data_v1',
    cart: 'ninskitchen_cart_v1'
  };

  var memory = {};
  var numberFormat = new Intl.NumberFormat('id-ID', { maximumFractionDigits: 0 });

  /* ------------------------------------------------------------------ *
   * Penyimpanan aman (localStorage bisa diblokir di beberapa browser)
   * ------------------------------------------------------------------ */

  function safeRead(key) {
    try {
      var raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch (err) {
      return Object.prototype.hasOwnProperty.call(memory, key) ? memory[key] : null;
    }
  }

  function safeWrite(key, value) {
    memory[key] = value;
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {
      /* tetap jalan dengan salinan di memori */
    }
  }

  function safeRemove(key) {
    delete memory[key];
    try {
      window.localStorage.removeItem(key);
    } catch (err) {
      /* diamkan */
    }
  }

  /* ------------------------------------------------------------------ *
   * Data awal
   * ------------------------------------------------------------------ */

  function seed() {
    return {
      settings: {
        storeStatus: 'open',
        closedTitle: 'Toko sedang tidak menerima pesanan',
        closedMessage: 'Mamah sedang istirahat berjualan. Katalog tetap bisa dijelajahi, ya — kami akan buka lagi segera.',
        whatsapp: '6281234567890',
        instagram: '@ninskitchen',
        promoActive: true,
        promoText: 'Promo pembukaan: potongan 10% dengan kode NINS10.',
        ramadanActive: false,
        adminCode: 'ninskitchen'
      },
      categories: [
        { id: 'kue-basah', name: 'Kue Basah' },
        { id: 'kue-kering', name: 'Kue Kering' },
        { id: 'makanan', name: 'Makanan' },
        { id: 'paket', name: 'Paket & Hampers' }
      ],
      products: [
        {
          id: 'bolu-pandan',
          name: 'Bolu Pandan',
          categoryId: 'kue-basah',
          price: 85000,
          unit: '1 loyang',
          description: 'Bolu lembut beraroma pandan asli, dipanggang perlahan sampai ringan dan moist. Teman minum teh sore yang tidak pernah gagal.',
          image: null,
          stock: 'available',
          stockQty: null,
          featured: true,
          ramadan: false,
          ramadanGroup: null
        },
        {
          id: 'brownies-cokelat',
          name: 'Brownies Cokelat',
          categoryId: 'kue-basah',
          price: 95000,
          unit: '1 box',
          description: 'Brownies fudgy dengan cokelat pekat dan lapisan atas tipis yang renyah. Dipotong tebal, cukup untuk dibagi sekeluarga.',
          image: null,
          stock: 'limited',
          stockQty: 4,
          featured: true,
          ramadan: false,
          ramadanGroup: null
        },
        {
          id: 'lapis-legit',
          name: 'Lapis Legit',
          categoryId: 'kue-basah',
          price: 350000,
          unit: '1 loyang',
          description: 'Lapis demi lapis dipanggang bergantian dengan sabar, wangi butter dan kayu manis. Kue istimewa untuk momen yang istimewa.',
          image: null,
          stock: 'available',
          stockQty: null,
          featured: false,
          ramadan: false,
          ramadanGroup: null
        },
        {
          id: 'nastar-keju',
          name: 'Nastar Keju',
          categoryId: 'kue-kering',
          price: 75000,
          unit: '250 g',
          description: 'Nastar mungil dengan selai nanas masak sendiri dan taburan keju gurih. Manisnya pas, lumer di mulut.',
          image: null,
          stock: 'available',
          stockQty: null,
          featured: true,
          ramadan: false,
          ramadanGroup: null
        },
        {
          id: 'putri-salju',
          name: 'Putri Salju',
          categoryId: 'kue-kering',
          price: 70000,
          unit: '250 g',
          description: 'Kue putri salju yang lembut dengan balutan gula halus seperti salju. Harum butter, bikin susah berhenti.',
          image: null,
          stock: 'soldout',
          stockQty: 0,
          featured: false,
          ramadan: false,
          ramadanGroup: null
        },
        {
          id: 'semprit-cokelat',
          name: 'Semprit Cokelat',
          categoryId: 'kue-kering',
          price: 65000,
          unit: '250 g',
          description: 'Semprit cokelat bertekstur renyah dengan rasa kakao yang hangat. Cocok untuk teman kerja atau oleh-oleh kecil.',
          image: null,
          stock: 'available',
          stockQty: null,
          featured: false,
          ramadan: false,
          ramadanGroup: null
        },
        {
          id: 'risoles-mayo',
          name: 'Risoles Mayo',
          categoryId: 'makanan',
          price: 45000,
          unit: '6 pcs',
          description: 'Risoles isi ayam, sayur, dan saus mayo creamy di dalam kulit tipis yang digoreng renyah. Enak dimakan hangat.',
          image: null,
          stock: 'available',
          stockQty: null,
          featured: false,
          ramadan: false,
          ramadanGroup: null
        },
        {
          id: 'paket-snack-box',
          name: 'Paket Snack Box',
          categoryId: 'paket',
          price: 125000,
          unit: '1 box',
          description: 'Paket snack box berisi aneka kue basah dan kue kering pilihan mamah. Praktis untuk rapat, syukuran, atau acara keluarga.',
          image: null,
          stock: 'limited',
          stockQty: 8,
          featured: true,
          ramadan: false,
          ramadanGroup: null
        },
        {
          id: 'takjil-box',
          name: 'Takjil Box',
          categoryId: 'makanan',
          price: 40000,
          unit: '1 box',
          description: 'Kotak takjil berisi aneka camilan buka puasa: gorengan hangat, kue basah, dan minuman segar. Dikemas rapi, siap dibagi.',
          image: null,
          stock: 'available',
          stockQty: null,
          featured: false,
          ramadan: true,
          ramadanGroup: 'takjil'
        },
        {
          id: 'bingka-kentang',
          name: 'Bingka Kentang',
          categoryId: 'kue-basah',
          price: 80000,
          unit: '1 loyang',
          description: 'Bingka kentang khas Kalimantan, padat lembut dengan wangi santan dan margarin. Manisnya lembut, dipanggang sampai kecokelatan.',
          image: null,
          stock: 'available',
          stockQty: null,
          featured: false,
          ramadan: true,
          ramadanGroup: 'takjil'
        },
        {
          id: 'nastar-kastengel-set',
          name: 'Nastar & Kastengel Set',
          categoryId: 'kue-kering',
          price: 140000,
          unit: '2 × 250 g',
          description: 'Satu set dua kue favorit Lebaran: nastar nanas dan kastengel keju. Dikemas dalam toples cantik, siap jadi hadiah.',
          image: null,
          stock: 'available',
          stockQty: null,
          featured: false,
          ramadan: true,
          ramadanGroup: 'kue-lebaran'
        },
        {
          id: 'kue-lebaran-hampers',
          name: 'Kue Lebaran Hampers',
          categoryId: 'paket',
          price: 275000,
          unit: '1 set',
          description: 'Hampers kue kering pilihan dalam kemasan elegan, lengkap dengan kartu ucapan. Hadiah hangat untuk keluarga dan rekan.',
          image: null,
          stock: 'available',
          stockQty: null,
          featured: false,
          ramadan: true,
          ramadanGroup: 'hampers'
        },
        {
          id: 'paket-iftar-keluarga',
          name: 'Paket Iftar Keluarga',
          categoryId: 'paket',
          price: 150000,
          unit: '4 porsi',
          description: 'Paket iftar untuk 4 porsi: nasi, lauk rumahan, sayur, dan takjil manis. Tinggal hangatkan, langsung santap bersama.',
          image: null,
          stock: 'available',
          stockQty: null,
          featured: false,
          ramadan: true,
          ramadanGroup: 'paket'
        }
      ],
      vouchers: [
        { code: 'NINS10', type: 'percent', value: 10, minSpend: 100000, active: true }
      ]
    };
  }

  var DEFAULTS = seed();

  /* ------------------------------------------------------------------ *
   * Data utama
   * ------------------------------------------------------------------ */

  function getData() {
    var saved = safeRead(KEYS.data);
    if (!saved || typeof saved !== 'object' || Array.isArray(saved)) {
      var fresh = seed();
      safeWrite(KEYS.data, fresh);
      return fresh;
    }

    var merged = {
      settings: Object.assign({}, DEFAULTS.settings, saved.settings || {}),
      categories: Array.isArray(saved.categories) ? saved.categories : DEFAULTS.categories.slice(),
      products: Array.isArray(saved.products) ? saved.products : DEFAULTS.products.slice(),
      vouchers: Array.isArray(saved.vouchers) ? saved.vouchers : DEFAULTS.vouchers.slice()
    };

    /* Kalau ada field setting baru yang belum ada di data lama, simpan
       hasil gabungan. Nilai lama tidak pernah ditimpa. */
    var before = JSON.stringify(saved.settings || {});
    if (before !== JSON.stringify(merged.settings)) {
      safeWrite(KEYS.data, merged);
    }
    return merged;
  }

  function saveData(data) {
    if (!data || typeof data !== 'object') return null;
    var next = {
      settings: Object.assign({}, DEFAULTS.settings, data.settings || {}),
      categories: Array.isArray(data.categories) ? data.categories : DEFAULTS.categories.slice(),
      products: Array.isArray(data.products) ? data.products : DEFAULTS.products.slice(),
      vouchers: Array.isArray(data.vouchers) ? data.vouchers : DEFAULTS.vouchers.slice()
    };
    safeWrite(KEYS.data, next);
    return next;
  }

  function resetData() {
    safeRemove(KEYS.data);
    var fresh = seed();
    safeWrite(KEYS.data, fresh);
    return fresh;
  }

  function getSettings() {
    return getData().settings;
  }

  function getProduct(id) {
    var key = String(id || '');
    var list = getData().products;
    for (var i = 0; i < list.length; i++) {
      if (String(list[i].id) === key) return list[i];
    }
    return null;
  }

  function getCategory(id) {
    var key = String(id || '');
    var list = getData().categories;
    for (var i = 0; i < list.length; i++) {
      if (String(list[i].id) === key) return list[i];
    }
    return null;
  }

  /* ------------------------------------------------------------------ *
   * Utilitas
   * ------------------------------------------------------------------ */

  function formatIDR(n) {
    var num = Number(n);
    if (!isFinite(num)) num = 0;
    return 'Rp ' + numberFormat.format(Math.round(num));
  }

  function escapeHTML(value) {
    return String(value === null || value === undefined ? '' : value).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }

  function uid(prefix) {
    return (prefix || 'nk') + '-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 7);
  }

  function parseDateInput(value) {
    var match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(value || ''));
    if (!match) return null;
    return new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  }

  function formatDateID(value) {
    var date = parseDateInput(value);
    if (!date && Object.prototype.toString.call(value) === '[object Date]') date = value;
    if (!date || isNaN(date.getTime())) return '';
    return new Intl.DateTimeFormat('id-ID', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    }).format(date);
  }

  function normalizePhone(raw) {
    var digits = String(raw || '').replace(/[^\d]/g, '');
    if (!digits) return '';
    if (digits.charAt(0) === '0') digits = '62' + digits.slice(1);
    return digits;
  }

  function formatPhone(raw) {
    var digits = normalizePhone(raw);
    if (!digits) return '';
    return '+' + digits.replace(/(\d{2})(\d{3})(\d{3,4})(\d{3,5})/, '$1 $2-$3-$4');
  }

  function waLink(message) {
    var settings = getSettings();
    return 'https://wa.me/' + normalizePhone(settings.whatsapp) + '?text=' + encodeURIComponent(String(message || ''));
  }

  /* ------------------------------------------------------------------ *
   * Keranjang
   * ------------------------------------------------------------------ */

  function getCart() {
    var saved = safeRead(KEYS.cart);
    var cart = { items: [], voucher: null };

    if (Array.isArray(saved)) {
      cart.items = saved;
    } else if (saved && typeof saved === 'object') {
      if (Array.isArray(saved.items)) cart.items = saved.items;
      if (typeof saved.voucher === 'string' && saved.voucher.trim()) cart.voucher = saved.voucher.trim().toUpperCase();
    }

    var seen = {};
    cart.items = cart.items
      .filter(function (item) {
        if (!item || !item.id) return false;
        var qty = Math.floor(Number(item.qty));
        if (!isFinite(qty) || qty < 1) return false;
        if (seen[item.id]) return false;
        seen[item.id] = true;
        return true;
      })
      .map(function (item) {
        return { id: String(item.id), qty: Math.max(1, Math.floor(Number(item.qty))) };
      });

    return cart;
  }

  function saveCart(cart) {
    var next = cart && typeof cart === 'object' ? cart : { items: [] };
    var items = Array.isArray(next) ? next : next.items;
    var clean = {
      items: (Array.isArray(items) ? items : [])
        .filter(function (item) { return item && item.id && Number(item.qty) > 0; })
        .map(function (item) {
          return { id: String(item.id), qty: Math.max(1, Math.floor(Number(item.qty))) };
        }),
      voucher: next && typeof next.voucher === 'string' && next.voucher.trim() ? next.voucher.trim().toUpperCase() : null
    };
    safeWrite(KEYS.cart, clean);
    return clean;
  }

  function cartCount(input) {
    var cart = input === undefined ? getCart() : input;
    var items = Array.isArray(cart) ? cart : (cart && Array.isArray(cart.items) ? cart.items : []);
    return items.reduce(function (total, item) {
      var qty = Math.floor(Number(item && item.qty));
      return total + (isFinite(qty) && qty > 0 ? qty : 0);
    }, 0);
  }

  function cartSubtotal(input) {
    var cart = input === undefined ? getCart() : input;
    var items = Array.isArray(cart) ? cart : (cart && Array.isArray(cart.items) ? cart.items : []);
    return items.reduce(function (total, item) {
      var product = item && getProduct(item.id);
      if (!product) return total;
      return total + Number(product.price || 0) * Math.max(1, Math.floor(Number(item.qty) || 1));
    }, 0);
  }

  function cartQty(id) {
    var items = getCart().items;
    for (var i = 0; i < items.length; i++) {
      if (items[i].id === String(id)) return items[i].qty;
    }
    return 0;
  }

  function clearCart() {
    safeRemove(KEYS.cart);
    return { items: [], voucher: null };
  }

  /* ------------------------------------------------------------------ *
   * Voucher
   * ------------------------------------------------------------------ */

  function getVoucher(code) {
    var key = String(code || '').trim().toUpperCase();
    if (!key) return null;
    var list = getData().vouchers;
    for (var i = 0; i < list.length; i++) {
      if (String(list[i].code || '').toUpperCase() === key) return list[i];
    }
    return null;
  }

  function validateVoucher(code, subtotal) {
    var raw = String(code || '').trim();
    if (!raw) {
      return { ok: false, error: 'Masukkan kode voucher dulu, ya.' };
    }
    var voucher = getVoucher(raw);
    if (!voucher || voucher.active === false) {
      return { ok: false, error: 'Kode voucher tidak ditemukan atau sudah tidak berlaku.' };
    }
    var total = Number(subtotal) || 0;
    var minSpend = Number(voucher.minSpend) || 0;
    if (total < minSpend) {
      return {
        ok: false,
        error: 'Kode ini berlaku untuk belanja minimal ' + formatIDR(minSpend) + '.'
      };
    }
    var discount = voucher.type === 'fixed'
      ? Number(voucher.value) || 0
      : Math.round(total * (Number(voucher.value) || 0) / 100);
    discount = Math.max(0, Math.min(discount, total));
    return {
      ok: true,
      voucher: voucher,
      code: String(voucher.code).toUpperCase(),
      discount: discount
    };
  }

  /* ------------------------------------------------------------------ *
   * Status toko, Ramadan, stok
   * ------------------------------------------------------------------ */

  function isStoreOpen() {
    return getSettings().storeStatus === 'open';
  }

  function isRamadanActive() {
    return getSettings().ramadanActive === true;
  }

  function maxQty(product) {
    if (!product) return 0;
    if (product.stock === 'soldout') return 0;
    if (product.stock === 'limited') {
      var qty = Number(product.stockQty);
      return isFinite(qty) && qty > 0 ? Math.floor(qty) : 0;
    }
    var any = Number(product.stockQty);
    return isFinite(any) && any > 0 ? Math.floor(any) : 99;
  }

  function blockReason(product) {
    if (!product) return 'Produk tidak ditemukan.';
    if (!isStoreOpen()) return 'Toko sedang tutup';
    if (product.stock === 'soldout' || maxQty(product) <= 0) return 'Habis';
    if (product.ramadan && !isRamadanActive()) return 'Koleksi Ramadan sedang tidak aktif';
    return '';
  }

  function canOrder(product) {
    return blockReason(product) === '';
  }

  function getProducts(opts) {
    var options = opts || {};
    var active = isRamadanActive();
    return getData().products.filter(function (product) {
      if (product.ramadan && !active && !options.includeInactive) return false;
      if (options.category && product.categoryId !== options.category) return false;
      if (options.ramadanGroup && product.ramadanGroup !== options.ramadanGroup) return false;
      if (options.featured && !product.featured) return false;
      if (options.ramadanOnly && !product.ramadan) return false;
      return true;
    });
  }

  /* ------------------------------------------------------------------ *
   * Ekspor
   * ------------------------------------------------------------------ */

  window.NK = {
    KEYS: KEYS,
    getData: getData,
    saveData: saveData,
    resetData: resetData,
    getSettings: getSettings,
    getProduct: getProduct,
    getCategory: getCategory,
    getProducts: getProducts,
    formatIDR: formatIDR,
    formatDateID: formatDateID,
    parseDateInput: parseDateInput,
    normalizePhone: normalizePhone,
    formatPhone: formatPhone,
    escapeHTML: escapeHTML,
    uid: uid,
    getCart: getCart,
    saveCart: saveCart,
    clearCart: clearCart,
    cartCount: cartCount,
    cartSubtotal: cartSubtotal,
    cartQty: cartQty,
    getVoucher: getVoucher,
    validateVoucher: validateVoucher,
    waLink: waLink,
    isStoreOpen: isStoreOpen,
    isRamadanActive: isRamadanActive,
    maxQty: maxQty,
    blockReason: blockReason,
    canOrder: canOrder
  };
})(window);
