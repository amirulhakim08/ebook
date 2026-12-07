# Bina Aplikasi Sendiri — Laman Jualan

Laman jualan satu halaman untuk produk digital **BINA APLIKASI SENDIRI** (eBook 107 slaid + video tutorial, RM119).
Laman statik: HTML, CSS dan JavaScript biasa, dijana oleh satu skrip Node tanpa pakej tambahan.

## Struktur fail

```
site.config.mjs          ← TETAPAN UTAMA: harga, pautan beli, hubungi, FAQ, testimoni, galeri, analitik
build.mjs                ← jana laman ke folder dist/ + semakan automatik
src/
  layout.mjs             ← <head>: SEO, Open Graph, data berstruktur
  lib.mjs                ← butang beli, ikon, ilustrasi skrin MyExpenses
  sections/*.mjs         ← setiap bahagian laman (hero, masalah, harga, FAQ, …)
  pages/legal.mjs        ← Terma, Privasi, Polisi Pemulangan (DRAF)
  assets/css/style.css   ← reka bentuk
  assets/js/main.js      ← interaksi (galeri, tab, bar beli, animasi)
  assets/img/modul/      ← imej pratonton sebenar daripada modul (WebP 800 & 1600 px)
tests/check.cjs          ← ujian susun atur & fungsi (Playwright)
netlify.toml             ← tetapan hosting Netlify
```

## Cara menukar kandungan

Semua perkara yang kerap ditukar ada dalam **`site.config.mjs`**:

| Mahu tukar | Medan |
|---|---|
| Harga | `product.price` dan `product.priceNumber` |
| Pautan pembayaran (semua butang) | `purchaseUrl` |
| Emel / WhatsApp / nama syarikat | `contact.*` |
| Soalan lazim | `faq` |
| Testimoni | `testimonials` (gantikan `{ placeholder: true }` dengan testimoni sebenar) |
| Imej galeri | `gallery` (fail dalam `src/assets/img/modul/<id>-800.webp` dan `-1600.webp`) |
| Domain laman | `site.url` (perlu untuk pautan kanonik, sitemap & imej kongsi media sosial) |
| Kod analitik | `analytics.headSnippet` |

Kemudian jalankan:

```bash
node build.mjs
```

Binaan **gagal secara sengaja** jika ada butang beli yang tidak menuju ke `purchaseUrl`, atau jika nama platform
pihak ketiga (selain Claude) muncul dalam kandungan awam.

## Uji secara tempatan

```bash
node build.mjs
python3 -m http.server 8765 --directory dist
```

Buka http://localhost:8765. Untuk ujian automatik (perlu Playwright):

```bash
node tests/check.cjs http://localhost:8765/
```

## Deploy (Netlify, disyorkan)

1. Log masuk ke Netlify → **Add new site → Import an existing project** → pilih repositori ini.
2. Netlify membaca `netlify.toml` secara automatik (build: `node build.mjs`, publish: `dist`).
3. Setiap kali anda push ke cabang utama, laman dikemas kini secara automatik.
4. Domain sendiri: **Domain management → Add domain**, kemudian kemas kini `site.url` dalam `site.config.mjs`.

## Penting

- **Jangan muat naik fail modul penuh (.pptx / .pdf) ke repositori ini.** Repositori ini awam. Hanya imej pratonton
  terpilih disimpan di sini. `.gitignore` menyekat fail .pptx dan .pdf.
- Imej pratonton dipilih daripada slaid yang tidak menyebut nama platform lain. Kulit modul telah disunting untuk
  membuang baris “Teknologi”.
- Halaman Terma, Privasi dan Polisi Pemulangan ialah **DRAF**. Semak sebelum dilancarkan.
