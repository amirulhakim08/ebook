import { ICONS, sectionHead } from '../lib.mjs';

const WHO = [
  [ICONS.spark, 'Beginner', 'Tiada latar belakang teknikal? Modul ini bermula dari kosong.'],
  [ICONS.idea, 'Usahawan', 'Uji idea produk digital tanpa perlu mengupah developer dahulu.'],
  [ICONS.store, 'Pemilik bisnes', 'Bina sistem dalaman ringkas yang sesuai dengan cara bisnes anda.'],
  [ICONS.cap, 'Pelajar', 'Dapatkan projek sebenar untuk portfolio dan kemahiran masa depan.'],
  [ICONS.laptop, 'Freelancer', 'Tambah perkhidmatan baharu dan bina aplikasi untuk pelanggan.'],
  [ICONS.briefcase, 'Profesional bekerja', 'Automasikan kerja harian dengan aplikasi buatan sendiri.'],
];

export default () => `
<section class="section" aria-labelledby="siapa-title">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'Untuk Siapa', title: 'Siapa Yang Sesuai Mengikuti Modul Ini?', id: 'siapa-title' })}
    <div class="cards cards--3 cards--compact">
      ${WHO.map(([i, t, d]) => `<article class="card card--who reveal"><span class="card__ico">${i}</span><div><h3 class="h4">${t}</h3><p>${d}</p></div></article>`).join('')}
    </div>
    <aside class="note reveal" role="note">
      <span class="note__ico">${ICONS.laptop}</span>
      <p>Anda tidak perlu mempunyai pengalaman coding. Anda memerlukan komputer, internet dan langganan <b>Claude Pro atau Max</b> untuk mengikuti workflow pembangunan dalam modul ini.</p>
    </aside>
  </div>
</section>`;
