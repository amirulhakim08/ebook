import { buyBtn, ICONS, img, appScreens, laptopDashboard } from '../lib.mjs';

export default (c) => `
<section class="hero" id="top" aria-labelledby="hero-title">
  <div class="wrap hero__grid">
    <div class="hero__copy">
      <p class="hero__brand reveal">${c.product.brand}</p>
      <p class="eyebrow eyebrow--pill reveal">Panduan Praktikal Untuk Beginner</p>
      <h1 class="h1 reveal" id="hero-title">Tak Pandai Coding? <span class="h1__soft">Anda Masih Boleh Bina Aplikasi Sendiri.</span></h1>
      <p class="hero__lead reveal">Belajar menggunakan Claude untuk membina aplikasi web sebenar — daripada idea pertama sehingga aplikasi anda boleh digunakan.</p>
      <ul class="hero__chips reveal" aria-label="Apa yang anda dapat">
        <li><span class="ico">${ICONS.slides}</span>${c.product.slides} Slaid Praktikal</li>
        <li><span class="ico">${ICONS.play}</span>Video Tutorial</li>
        <li><span class="ico">${ICONS.app}</span>Projek Aplikasi Sebenar</li>
      </ul>
      <div class="hero__ctas reveal">
        ${buyBtn(c, `Belajar Sekarang — ${c.product.price}`, { size: 'lg', id: 'hero' })}
        <a class="btn btn--ghost btn--lg" href="#belajar">Lihat Apa Yang Anda Akan Belajar</a>
      </div>
      <p class="hero__meta reveal"><span>${ICONS.check} Sekali bayar</span><span>${ICONS.check} Akses seumur hidup</span><span>${ICONS.check} BM &amp; English</span><span>${ICONS.check} Jaminan wang dikembalikan*</span></p>
    </div>

    <div class="hero__visual" aria-hidden="true">
      <div class="mock-laptop">
        <div class="mock-laptop__screen">${laptopDashboard()}</div>
        <div class="mock-laptop__base"></div>
      </div>
      <div class="deck">
        <div class="deck__page deck__page--3">${img('s086', '', { sizes: '320px' })}</div>
        <div class="deck__page deck__page--2">${img('s071', '', { sizes: '320px' })}</div>
        <div class="deck__page deck__page--1">${img('cover', '', { sizes: '(min-width: 900px) 360px, 60vw', eager: true })}</div>
        <span class="deck__badge"><b>${c.product.slides}</b> slaid</span>
      </div>
      <div class="mock-phone mock-phone--hero"><div class="mock-phone__screen">${appScreens.dashboard()}</div></div>
    </div>
  </div>
  <p class="wrap hero__note">Kulit dan halaman modul ialah imej sebenar. Paparan aplikasi ialah ilustrasi projek MyExpenses.</p>
</section>`;
