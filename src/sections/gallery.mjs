import { sectionHead, img, esc, ICONS } from '../lib.mjs';

// Struktur sebenar modul (berdasarkan isi kandungan, slaid 2–5), diterangkan secara umum.
const TOC = [
  ['1–10', 'Pembukaan', 'Cara guna modul, hasil pembelajaran, persediaan'],
  ['11–20', 'Repositori kod', 'Simpan kod dalam talian dan fahami istilah asas'],
  ['21–33', 'Claude', 'Daftar, aplikasi desktop, tab Code, kebenaran, formula prompt'],
  ['34–44', 'Prompting & imej', 'Pembantu AI untuk menulis prompt dan menjana logo serta ikon'],
  ['45–58', 'Database', 'Jadual, keselamatan data, log masuk pengguna, kunci API'],
  ['59–65', 'Hosting', 'Terbitkan aplikasi secara automatik dengan HTTPS'],
  ['66–69', 'Connector', 'Sambung alat kepada Claude dengan selamat'],
  ['70–100', 'Hands-On MyExpenses', 'Rancang, bina 3 fasa, imbasan resit, uji dan lancar'],
  ['101–107', 'Penutup & lampiran', 'Penyelesaian masalah, glosari, kuiz, keselamatan akaun'],
];

export default (c) => `
<section class="section section--tint" id="pratonton" aria-labelledby="pratonton-title">
  <div class="wrap">
    ${sectionHead({
      eyebrow: 'Pratonton Modul',
      title: 'Lihat Kandungan Modul Sebelum Anda Membeli',
      lead: 'Halaman sebenar daripada modul. Klik mana-mana imej untuk paparan penuh.',
      id: 'pratonton-title',
    })}

    <div class="gallery" data-gallery>
      ${c.gallery
        .map(
          (g, i) => `<button class="gallery__item${i === 0 ? ' gallery__item--wide' : ''} reveal" type="button" data-index="${i}" data-full="assets/img/modul/${esc(g.id)}-1600.webp" data-caption="${esc(g.caption)}" aria-label="Besarkan: ${esc(g.caption)}">
          ${img(g.id, g.caption, { sizes: i === 0 ? '(min-width: 900px) 66vw, 100vw' : '(min-width: 900px) 33vw, (min-width: 600px) 50vw, 100vw' })}
          <span class="gallery__cap">${esc(g.caption)}</span>
          <span class="gallery__zoom" aria-hidden="true">${ICONS.plus}</span>
        </button>`
        )
        .join('')}
    </div>

    <div class="toc reveal">
      <div class="toc__head">
        <h3 class="h3">Isi Kandungan Ringkas</h3>
        <p>${c.product.slides} slaid dalam 7 bahagian, ditambah pembukaan dan penutup.</p>
      </div>
      <ol class="toc__list">
        ${TOC.map(([r, t, d]) => `<li><span class="toc__range">Slaid ${r}</span><b>${t}</b><span class="toc__desc">${d}</span></li>`).join('')}
      </ol>
    </div>
  </div>

  <dialog class="lightbox" data-lightbox aria-label="Pratonton imej modul">
    <figure class="lightbox__fig">
      <img alt="" data-lb-img width="1600" height="900">
      <figcaption data-lb-cap></figcaption>
    </figure>
    <button class="lightbox__btn lightbox__close" type="button" data-lb-close aria-label="Tutup">${ICONS.close}</button>
    <button class="lightbox__btn lightbox__prev" type="button" data-lb-prev aria-label="Imej sebelumnya">${ICONS.left}</button>
    <button class="lightbox__btn lightbox__next" type="button" data-lb-next aria-label="Imej seterusnya">${ICONS.right}</button>
    <p class="lightbox__count" data-lb-count></p>
  </dialog>
</section>`;
