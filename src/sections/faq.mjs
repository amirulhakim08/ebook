import { ICONS, sectionHead, esc } from '../lib.mjs';

export default (c) => `
<section class="section" id="soalan" aria-labelledby="soalan-title">
  <div class="wrap wrap--narrow">
    ${sectionHead({ eyebrow: 'Soalan Lazim', title: 'Ada Soalan?', id: 'soalan-title' })}
    <div class="faq">
      ${c.faq
        .map(
          (f, i) => `<details class="faq__item reveal"${i === 0 ? ' open' : ''}>
          <summary><span>${esc(f.q)}</span><span class="faq__ico" aria-hidden="true">${ICONS.plus}</span></summary>
          <div class="faq__a"><p>${esc(f.a)}</p></div>
        </details>`
        )
        .join('')}
    </div>
  </div>
</section>`;
