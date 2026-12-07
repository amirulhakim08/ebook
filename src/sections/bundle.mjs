import { ICONS, sectionHead, img, buyBtn } from '../lib.mjs';

export default (c) => {
  const items = [
    [ICONS.slides, `eBook praktikal ${c.product.slides} slaid`, `Modul lengkap daripada persediaan hingga pelancaran, dalam versi ${c.product.languages}.`],
    [ICONS.play, 'Video tutorial langkah demi langkah', 'Lihat setiap langkah dibuat, kemudian ikut sendiri.'],
    [ICONS.guide, 'Panduan projek MyExpenses', 'Prompt sebenar untuk setiap fasa pembinaan.'],
    [ICONS.eye, 'Arahan visual', 'Gambar hasil dijangka pada setiap slaid langkah.'],
    [ICONS.cap, 'Bahan mesra pemula', 'Glosari BM–English, kuiz dan senarai semak.'],
    [ICONS.infinity, 'Akses seumur hidup', 'Ulang kaji bila-bila masa anda perlukan.'],
  ];
  return `
<section class="section" aria-labelledby="bundle-title">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'Pakej Lengkap', title: 'Semua Yang Anda Perlukan Untuk Bermula', id: 'bundle-title' })}
    <div class="bundle">
      <div class="bundle__visual reveal" aria-hidden="true">
        <div class="bundle__book">${img('cover', '', { sizes: '(min-width: 900px) 520px, 90vw' })}</div>
        <div class="bundle__video">
          ${img('s071', '', { sizes: '300px' })}
          <span class="bundle__play">${ICONS.play}</span>
          <span class="bundle__label">Video tutorial</span>
        </div>
        <div class="bundle__guide">${img('s086', '', { sizes: '300px' })}<span class="bundle__label">Panduan projek</span></div>
      </div>
      <div class="bundle__list">
        <ul class="checklist">
          ${items.map(([i, t, d]) => `<li class="reveal"><span class="checklist__ico">${i}</span><div><b>${t}</b><p>${d}</p></div></li>`).join('')}
        </ul>
        <div class="reveal">${buyBtn(c, `Dapatkan Sekarang — ${c.product.price}`, { id: 'bundle' })}</div>
      </div>
    </div>
  </div>
</section>`;
};
