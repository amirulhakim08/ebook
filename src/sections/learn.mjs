import { ICONS, sectionHead } from '../lib.mjs';

// Ringkasan berdasarkan isi kandungan sebenar modul (107 slaid).
const CARDS = [
  {
    icon: ICONS.setup,
    title: 'Persediaan Awal',
    text: 'Sediakan emel, pengurus kata laluan, akaun yang diperlukan dan aplikasi desktop Claude — langkah demi langkah, tanpa terminal.',
    points: ['Senarai semak sebelum mula', 'Pilih pelan Claude yang sesuai'],
  },
  {
    icon: ICONS.branch,
    title: 'Pengurusan Kod',
    text: 'Fahami repositori, commit, push dan branch. Simpan kod dalam repositori kod dalam talian dan biar Claude uruskannya untuk anda.',
    points: ['Sejarah setiap perubahan', 'Claude commit & push untuk anda'],
  },
  {
    icon: ICONS.prompt,
    title: 'Teknik Prompting Dengan Claude',
    text: 'Formula Matlamat + Alat + Had, prompt baik berbanding prompt lemah, dan cara menulis “spec prompt” untuk keseluruhan aplikasi.',
    points: ['Formula prompt yang konsisten', 'Spec prompt untuk projek penuh'],
  },
  {
    icon: ICONS.database,
    title: 'Database dan Pengurusan Data',
    text: 'Faham pangkalan data dengan analogi mudah, cipta jadual, tetapkan keselamatan data setiap pengguna dan simpan resit secara peribadi.',
    points: ['Jadual & polisi keselamatan', 'Log masuk pengguna & storan fail'],
  },
  {
    icon: ICONS.plug,
    title: 'Integrasi Sistem',
    text: 'Sambungkan aplikasi kepada database dan perkhidmatan luar, sambung alat kepada Claude melalui connector, dan tambah imbasan resit (OCR).',
    points: ['Fail konfigurasi yang selamat', 'OCR terus dalam pelayar'],
  },
  {
    icon: ICONS.rocket,
    title: 'Testing dan Deployment',
    text: 'Uji dengan resit sebenar, guna senarai semak penerimaan, terbitkan aplikasi online melalui hosting service dan pasang di telefon.',
    points: ['Ujian 3 jenis resit', 'Aplikasi live di internet'],
  },
];

export default () => `
<section class="section" id="belajar" aria-labelledby="belajar-title">
  <div class="wrap">
    ${sectionHead({
      eyebrow: 'Kandungan Modul',
      title: 'Apa Yang Anda Akan Pelajari?',
      lead: 'Enam kemahiran teras yang membawa anda daripada akaun kosong kepada aplikasi yang berjalan di internet.',
      id: 'belajar-title',
    })}
    <div class="cards cards--3">
      ${CARDS.map(
        (k, i) => `<article class="card card--feature reveal">
          <div class="card__art" aria-hidden="true"><span class="card__ico">${k.icon}</span><span class="card__n">${String(i + 1).padStart(2, '0')}</span></div>
          <h3 class="h3">${k.title}</h3>
          <p>${k.text}</p>
          <ul class="ticks">${k.points.map((p) => `<li>${ICONS.check}${p}</li>`).join('')}</ul>
        </article>`
      ).join('')}
    </div>
  </div>
</section>`;
