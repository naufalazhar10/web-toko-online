# Nins'Kitchen

Situs statis untuk Nins'Kitchen, home bakery rumahan: kue basah, kue kering, makanan, dan paket hampers. Dibangun dengan HTML, CSS, dan JavaScript murni — tanpa framework, tanpa build step, tanpa dependensi eksternal selain Google Fonts.

Semua isi situs mengikuti jadwal dan keputusan mamah: status toko, mode Ramadan, stok, promo, dan voucher semuanya data-driven dan bisa diubah nanti lewat dashboard admin (Phase 2).

## Cara melihat situs

Paling nyaman lewat server lokal:

```bash
cd NinsKitchen
python -m http.server 8080
```

Buka `http://localhost:8080`.

Situs juga bisa dibuka langsung dengan klik dua kali `index.html` (file://). Tidak ada ES module dan tidak ada `fetch` untuk partial, jadi semua halaman tetap berjalan tanpa server. Google Fonts butuh internet; tanpa internet, font jatuh ke Georgia/system-ui dan tampilan tetap rapi.

## Struktur

```
NinsKitchen/
├─ index.html            Beranda
├─ katalog.html          Katalog + pencarian + filter
├─ produk.html           Detail produk (?id=...)
├─ keranjang.html        Keranjang
├─ checkout.html         Form pesanan + WhatsApp
├─ ramadan.html          Koleksi Ramadan (on/off)
├─ tentang.html          Cerita dapur
├─ cara-pesan.html       Alur pesan, pembayaran, FAQ
├─ kontak.html           WhatsApp, Instagram, jam operasional
├─ assets/
│  ├─ css/style.css      Semua gaya (token, komponen, responsif)
│  ├─ js/data.js         Lapisan data window.NK
│  ├─ js/app.js          Perilaku halaman + header/footer
│  └─ img/favicon.svg, logo.svg
└─ README.md
```

`admin.html` belum dibuat — itu bagian Phase 2. Tautan "Admin" kecil di footer sudah disiapkan dan akan aktif setelah dashboard dibuat.

Header dan footer di-inject oleh `app.js` agar tidak duplikat di setiap halaman. Konten utama tetap ditulis langsung di HTML.

## Lapisan data (`assets/js/data.js`)

Semua halaman memakai satu global: `window.NK` (IIFE, bukan module).

Penyimpanan:

- `ninskitchen_data_v1` — settings, categories, products, vouchers
- `ninskitchen_cart_v1` — isi keranjang + kode voucher yang dipakai

Data di-seed otomatis saat pertama kali dibuka. Saat memuat, field `settings` yang belum ada akan digabung dengan default; nilai yang sudah tersimpan tidak pernah ditimpa. Jadi menambah field baru di masa depan tidak merusak data lama.

Fungsi utama: `getData`, `saveData`, `resetData`, `getProduct`, `getCategory`, `getProducts`, `formatIDR`, `formatDateID`, `escapeHTML`, `uid`, `getCart`, `saveCart`, `cartCount`, `cartSubtotal`, `cartQty`, `getVoucher`, `validateVoucher`, `waLink`, `isStoreOpen`, `isRamadanActive`, `canOrder`, `blockReason`, `maxQty`.

`localStorage` bersifat per perangkat dan per browser. Data yang diubah di laptop tidak otomatis muncul di HP. Ini normal untuk situs statis dan akan tetap begitu di Phase 2.

### Mengubah nomor WhatsApp

Cara paling cepat dari console browser:

```js
const d = NK.getData();
d.settings.whatsapp = '6281234567890'; // format 62..., tanpa tanda +
NK.saveData(d);
location.reload();
```

Kalau ingin mengubah nilai default untuk perangkat baru, edit juga `settings.whatsapp` pada fungsi `seed()` di `data.js`, lalu `NK.resetData()` di perangkat yang sudah pernah membuka situs.

### Mengubah status secara manual (untuk uji coba)

```js
const d = NK.getData();
d.settings.storeStatus = 'closed';   // 'open' | 'closed'
d.settings.ramadanActive = true;     // tampilkan koleksi Ramadan
d.settings.promoActive = true;       // announcement bar promo
NK.saveData(d);
location.reload();
```

Kembalikan ke data awal kapan saja dengan `NK.resetData()` lalu muat ulang halaman.

### Skema singkat

```js
settings: {
  storeStatus: 'open' | 'closed',
  closedTitle, closedMessage,
  whatsapp, instagram,
  promoActive, promoText,
  ramadanActive,
  adminCode
}
categories: [{ id, name }]
products: [{
  id, name, categoryId, price, unit, description,
  image: null,                      // nanti diisi foto asli
  stock: 'available' | 'limited' | 'soldout',
  stockQty: null | number,
  featured: boolean,
  ramadan: boolean,
  ramadanGroup: null | 'takjil' | 'kue-lebaran' | 'hampers' | 'paket'
}]
vouchers: [{ code, type: 'percent' | 'fixed', value, minSpend, active }]
```

Produk dengan `ramadan: true` hanya tampil saat `ramadanActive` bernilai true. Foto produk masih `null`; situs menampilkan placeholder tonal dengan ilustrasi garis per kategori dan keterangan "Foto segera hadir". Saat foto asli tersedia, isi `image` dengan path gambar (misalnya `assets/img/bolu-pandan.jpg`) dan kartu akan otomatis memakainya.

## Perilaku penting

- **Toko tutup** — announcement bar berubah, notice muncul di katalog/produk/keranjang/checkout, tombol tambah dan checkout nonaktif dengan label "Toko sedang tutup". Katalog tetap bisa dijelajahi.
- **Stok** — `limited` menampilkan sisa dan membatasi jumlah di keranjang; `soldout` menampilkan "Habis" dan menonaktifkan tombol.
- **Ramadan** — link navigasi dan halaman Ramadan mengikuti `ramadanActive`. Produk Ramadan tidak muncul di katalog/featured saat mode mati; URL langsung tetap bisa dibuka dengan notice bahwa koleksi belum aktif.
- **Keranjang** — tersimpan di localStorage, jumlah di header ikut berubah, toast muncul saat menambah/menyesuaikan.
- **Voucher** — satu voucher per pesanan, divalidasi terhadap `active` dan `minSpend`, bisa percent atau fixed.
- **Checkout** — pesanan dikirim ke WhatsApp lewat `wa.me`; keranjang tidak dikosongkan otomatis supaya bisa dikirim ulang.

## Gaya visual

- Warna: cream `#FAF6F0`, paper `#FFFFFF`, brown `#6B4F3A`, caramel `#B08968`, ink `#2E2622`, muted `#7A6A5B`, line `#E8DED1`, sand `#F0E7DB`, deep brown `#3E2E24`, plus sage dan clay untuk status stok.
- Font: Fraunces (display) + Inter (body), fallback Georgia/system-ui.
- Lebar maksimum 1200px, gutter 24px di mobile dan 48–64px di desktop.
- Animasi reveal halus lewat IntersectionObserver, dimatikan saat `prefers-reduced-motion`.
- Semua teks antarmuka berbahasa Indonesia.

## Catatan Phase 2

Dashboard admin akan memakai `window.NK` dan storage key yang sama, sehingga perubahan status toko, stok, promo, dan voucher langsung terlihat di situs publik. Struktur data sudah menyiapkan `adminCode` di settings. Karena data tersimpan di perangkat, admin dan pengunjung pada perangkat berbeda tidak berbagi state — untuk produksi nanti perlu backend atau layanan penyimpanan bersama.
