import { buyBtn, esc } from '../lib.mjs';

export default (c) => `
<a class="skip" href="#utama">Langkau ke kandungan</a>
<header class="nav" data-nav>
  <div class="wrap nav__inner">
    <a class="brand" href="#top" aria-label="${esc(c.product.name)} — ke atas">
      <span class="brand__mark" aria-hidden="true">B</span><span class="brand__text"><span class="brand__name">Bina Aplikasi Sendiri</span><span class="brand__by">${esc(c.product.brand)}</span></span>
    </a>
    <nav class="nav__links" aria-label="Navigasi utama">
      <a href="#belajar">Kandungan</a>
      <a href="#projek">Projek</a>
      <a href="#pratonton">Pratonton</a>
      <a href="#harga">Harga</a>
      <a href="#soalan">Soalan</a>
    </nav>
    ${buyBtn(c, `Beli — ${c.product.price}`, { size: 'sm', id: 'nav', icon: false })}
  </div>
</header>`;
