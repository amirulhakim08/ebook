import { ICONS, sectionHead, buyBtn } from '../lib.mjs';

export default (c) => {
  const inc = [
    `Modul praktikal ${c.product.slides} slaid`,
    `Dua versi bahasa: ${c.product.languages}`,
    'Video tutorial',
    'Projek aplikasi praktikal (MyExpenses)',
    'Arahan langkah demi langkah',
    'Akses seumur hidup kepada bahan pembelajaran',
    'Layak untuk jaminan wang dikembalikan*',
  ];
  return `
<section class="section section--tint" id="harga" aria-labelledby="harga-title">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'Harga', title: 'Mulakan Perjalanan Anda Hari Ini', id: 'harga-title' })}
    <div class="price-card reveal">
      <div class="price-card__top">
        <p class="price-card__brand">${c.product.brand}</p>
        <p class="price-card__name">${c.product.name}</p>
        <p class="price-card__price"><span class="price-card__amount">${c.product.price}</span></p>
        <p class="price-card__pay">${c.product.paymentNote}</p>
      </div>
      <ul class="price-card__list">${inc.map((t) => `<li>${ICONS.check}<span>${t}</span></li>`).join('')}</ul>
      ${buyBtn(c, 'Ya, Saya Nak Bina Aplikasi Sendiri', { size: 'lg', id: 'pricing' })}
      <p class="price-card__secure">${ICONS.lock} Pembayaran melalui halaman pembayaran yang selamat</p>
      <p class="price-card__note">Bayaran sekali sahaja untuk bahan pembelajaran. Langganan perkhidmatan luar yang diperlukan adalah berasingan.</p>
      <p class="price-card__fine">*Tertakluk kepada <a href="#jaminan">terma jaminan</a>.</p>
    </div>
  </div>
</section>`;
};
