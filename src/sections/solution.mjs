import { ICONS, sectionHead } from '../lib.mjs';

const STEPS = [
  ['01', 'Rancang', 'Kenal pasti idea dan fungsi aplikasi yang anda mahu bina.', ICONS.idea],
  ['02', 'Bina', 'Gunakan Claude untuk membantu membina aplikasi melalui arahan yang mudah difahami.', ICONS.build],
  ['03', 'Lancar', 'Uji dan terbitkan aplikasi supaya boleh diakses secara online.', ICONS.rocket],
];

export default () => `
<section class="section section--tint" aria-labelledby="penyelesaian-title">
  <div class="wrap">
    ${sectionHead({
      eyebrow: 'Penyelesaian',
      title: 'Daripada Idea Kepada Aplikasi Sebenar',
      lead: 'Tiga langkah jelas. Anda terangkan apa yang anda mahu, Claude bantu menulis kod, dan anda lancarkannya.',
      id: 'penyelesaian-title',
    })}
    <ol class="steps">
      ${STEPS.map(
        ([n, t, d, i]) => `<li class="step reveal">
          <div class="step__top"><span class="step__num">${n}</span><span class="step__ico">${i}</span></div>
          <h3 class="h3">${t}</h3><p>${d}</p></li>`
      ).join('')}
    </ol>
  </div>
</section>`;
