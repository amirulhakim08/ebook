import { ICONS, sectionHead, esc } from '../lib.mjs';

export default (c) => {
  const list = c.testimonials || [];
  if (!list.length) return '';
  const cards = list
    .map((t) =>
      t.placeholder
        ? `<figure class="quote quote--empty reveal">
            <span class="quote__mark">${ICONS.quote}</span>
            <blockquote><p>Ruang ini dikhaskan untuk testimoni pembeli sebenar.</p></blockquote>
            <figcaption><span class="quote__avatar" aria-hidden="true"></span><span>Akan dikemas kini</span></figcaption>
          </figure>`
        : `<figure class="quote reveal">
            <span class="quote__mark">${ICONS.quote}</span>
            <blockquote><p>${esc(t.quote)}</p></blockquote>
            <figcaption><span class="quote__avatar" aria-hidden="true">${esc((t.name || '?').trim().charAt(0))}</span><span><b>${esc(t.name)}</b>${t.role ? `<small>${esc(t.role)}</small>` : ''}</span></figcaption>
          </figure>`
    )
    .join('');
  return `
<section class="section section--tint" aria-labelledby="testimoni-title">
  <div class="wrap">
    ${sectionHead({ eyebrow: 'Testimoni', title: 'Apa Kata Mereka?', id: 'testimoni-title' })}
    <div class="quotes">${cards}</div>
  </div>
</section>`;
};
