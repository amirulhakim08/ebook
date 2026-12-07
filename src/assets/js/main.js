/* BINA APLIKASI SENDIRI — interaksi laman (tiada pustaka luar) */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Navigasi: garis bawah selepas skrol */
  const nav = $('[data-nav]');
  const onScroll = () => nav && nav.classList.toggle('is-scrolled', scrollY > 8);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Animasi muncul — berperingkat untuk adik-beradik */
  const reveals = $$('.reveal');
  if (reduce || !('IntersectionObserver' in window)) {
    reveals.forEach((el) => el.classList.add('is-in'));
  } else {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target;
          const sibs = [...el.parentElement.children].filter((c) => c.classList.contains('reveal'));
          el.style.transitionDelay = `${Math.min(sibs.indexOf(el), 6) * 60}ms`;
          el.classList.add('is-in');
          io.unobserve(el);
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );
    reveals.forEach((el) => io.observe(el));
  }

  /* Bar beli melekit (mudah alih): muncul selepas hero, sembunyi di bahagian harga & CTA akhir */
  const bar = $('[data-buybar]');
  const hero = $('.hero');
  if (bar && hero && 'IntersectionObserver' in window) {
    const hide = new Set();
    let pastHero = false;
    const update = () => {
      const show = pastHero && hide.size === 0;
      bar.classList.toggle('is-visible', show);
      bar.setAttribute('aria-hidden', String(!show));
      $$('a', bar).forEach((a) => (show ? a.removeAttribute('tabindex') : a.setAttribute('tabindex', '-1')));
    };
    new IntersectionObserver(([e]) => {
      pastHero = !e.isIntersecting && e.boundingClientRect.top < 0;
      update();
    }).observe(hero);
    const hideIo = new IntersectionObserver((es) => {
      es.forEach((e) => (e.isIntersecting ? hide.add(e.target) : hide.delete(e.target)));
      update();
    });
    $$('.price-card, .final, .footer').forEach((el) => hideIo.observe(el));
    update();
  }

  /* Tab skrin aplikasi (papan kekunci: anak panah kiri/kanan, Home, End) */
  $$('[data-tabs]').forEach((root) => {
    const tabs = $$('[role="tab"]', root);
    const select = (t, focus) => {
      tabs.forEach((x) => {
        const on = x === t;
        x.setAttribute('aria-selected', String(on));
        x.tabIndex = on ? 0 : -1;
        const panel = document.getElementById(x.getAttribute('aria-controls'));
        if (panel) panel.hidden = !on;
      });
      if (focus) t.focus();
    };
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => select(t));
      t.addEventListener('keydown', (e) => {
        const k = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
        if (k === undefined) return;
        e.preventDefault();
        select(tabs[(k + tabs.length) % tabs.length], true);
      });
    });
  });

  /* Lightbox galeri */
  const dlg = $('[data-lightbox]');
  const items = $$('[data-gallery] [data-index]');
  if (dlg && items.length && typeof dlg.showModal === 'function') {
    const im = $('[data-lb-img]', dlg), cap = $('[data-lb-cap]', dlg), count = $('[data-lb-count]', dlg);
    let idx = 0, opener = null;
    const show = (i) => {
      idx = (i + items.length) % items.length;
      const it = items[idx];
      im.src = it.dataset.full;
      im.alt = it.dataset.caption;
      cap.textContent = it.dataset.caption;
      count.textContent = `${idx + 1} / ${items.length}`;
      const next = new Image();
      next.src = items[(idx + 1) % items.length].dataset.full; // pramuat imej seterusnya
    };
    items.forEach((it, i) =>
      it.addEventListener('click', () => {
        opener = it;
        show(i);
        dlg.showModal();
        document.documentElement.style.overflow = 'hidden';
      })
    );
    const close = () => dlg.close();
    dlg.addEventListener('close', () => {
      document.documentElement.style.overflow = '';
      opener && opener.focus();
    });
    $('[data-lb-close]', dlg).addEventListener('click', close);
    $('[data-lb-prev]', dlg).addEventListener('click', () => show(idx - 1));
    $('[data-lb-next]', dlg).addEventListener('click', () => show(idx + 1));
    dlg.addEventListener('click', (e) => { if (e.target === dlg) close(); });
    dlg.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') show(idx + 1);
      if (e.key === 'ArrowLeft') show(idx - 1);
    });
    let x0 = null; // leret pada skrin sentuh
    dlg.addEventListener('touchstart', (e) => (x0 = e.touches[0].clientX), { passive: true });
    dlg.addEventListener('touchend', (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1));
      x0 = null;
    });
  }

  /* Penjejakan klik CTA (untuk alat analitik jika dipasang) */
  $$('[data-buy]').forEach((a) =>
    a.addEventListener('click', () => {
      const detail = { event: 'begin_checkout', cta: a.dataset.cta || 'unknown', value: Number(document.body.dataset.price), currency: document.body.dataset.currency };
      if (Array.isArray(window.dataLayer)) window.dataLayer.push(detail);
      document.dispatchEvent(new CustomEvent('cta:click', { detail }));
    })
  );
})();
