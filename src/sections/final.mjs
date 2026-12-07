import { buyBtn, esc, ICONS } from '../lib.mjs';

export const finalCta = (c) => `
<section class="final" aria-labelledby="final-title">
  <div class="wrap wrap--narrow final__inner reveal">
    <h2 class="h2 final__title" id="final-title">Idea Anda. Aplikasi Anda. <span class="accent">Anda Yang Bina.</span></h2>
    <p class="lead">Jangan biarkan idea anda hanya tinggal idea. Mulakan langkah pertama untuk membina aplikasi web sendiri dengan panduan praktikal ini.</p>
    ${buyBtn(c, `Mula Belajar Sekarang — ${c.product.price}`, { variant: 'light', size: 'lg', id: 'final' })}
    <p class="final__meta">Sekali bayar · Akses seumur hidup · Jaminan tertakluk terma</p>
  </div>
</section>`;

export const footer = (c) => {
  const pending = '<span class="muted">Akan dikemas kini</span>';
  const wa = c.contact.whatsapp
    ? `<a href="https://wa.me/${esc(c.contact.whatsapp)}?text=${encodeURIComponent(c.contact.whatsappMessage || '')}" rel="noopener">+${esc(c.contact.whatsapp)}</a>`
    : pending;
  const email = c.contact.email ? `<a href="mailto:${esc(c.contact.email)}">${esc(c.contact.email)}</a>` : pending;
  const year = new Date().getFullYear();
  return `
<footer class="footer">
  <div class="wrap footer__grid">
    <div class="footer__brand">
      <a class="brand" href="index.html#top"><span class="brand__mark" aria-hidden="true">B</span><span class="brand__text"><span class="brand__name">Bina Aplikasi Sendiri</span><span class="brand__by">${esc(c.product.brand)}</span></span></a>
      <p>Panduan praktikal untuk membina aplikasi web sendiri dengan Claude — walaupun tanpa pengalaman coding. Sebahagian daripada siri ${esc(c.product.brand)}.</p>
    </div>
    <div>
      <h2 class="footer__h">Hubungi</h2>
      <ul class="footer__list">
        <li><span class="footer__ico">${ICONS.mail}</span>${email}</li>
        <li><span class="footer__ico">${ICONS.chat}</span>WhatsApp: ${wa}</li>
      </ul>
    </div>
    <div>
      <h2 class="footer__h">Maklumat</h2>
      <ul class="footer__list">
        <li><a href="terma.html">Terma &amp; Syarat</a></li>
        <li><a href="privasi.html">Dasar Privasi</a></li>
        <li><a href="refund.html">Polisi Pemulangan Wang</a></li>
      </ul>
    </div>
  </div>
  <div class="wrap footer__base">
    <p>© ${year} ${esc(c.contact.businessName || c.product.brand)}. Hak cipta terpelihara.</p>
    <p class="muted">Claude ialah tanda dagangan pemiliknya. Laman ini tidak bergabung dengan atau ditaja oleh penyedia Claude.</p>
  </div>
</footer>`;
};

export const stickyBar = (c) => `
<div class="buybar" data-buybar aria-hidden="true">
  <div class="buybar__info"><b>${c.product.price}</b><span>Sekali bayar · Akses seumur hidup</span></div>
  ${buyBtn(c, 'Beli Sekarang', { size: 'sm', id: 'sticky', icon: false })}
</div>`;
