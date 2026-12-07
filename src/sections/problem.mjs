import { ICONS, sectionHead } from '../lib.mjs';

const PROBLEMS = [
  'Ada idea tetapi tidak tahu coding.',
  'Mahu bina sistem untuk bisnes sendiri.',
  'Kos developer terlalu tinggi.',
  'Tidak tahu bagaimana hendak bermula.',
  'Rasa pembangunan aplikasi terlalu teknikal.',
];

export default () => `
<section class="section" aria-labelledby="masalah-title">
  <div class="wrap wrap--narrow">
    ${sectionHead({ eyebrow: 'Kenal situasi ini?', title: 'Pernah Ada Idea Nak Bina Aplikasi Sendiri?', id: 'masalah-title' })}
    <ul class="problems">
      ${PROBLEMS.map((p) => `<li class="problems__item reveal"><span class="problems__ico">${ICONS.x}</span>${p}</li>`).join('')}
    </ul>
    <p class="statement reveal">Anda tidak perlu menjadi programmer untuk mula belajar membina aplikasi sendiri.</p>
  </div>
</section>`;
