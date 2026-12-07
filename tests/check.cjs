/* Ujian laman: susun atur di 7 lebar skrin (teks biasa & 115%), imej rosak, ralat konsol,
   pautan beli, pautan dalaman, FAQ, galeri, tab skrin aplikasi dan bar beli mudah alih.
   Guna:  node build.mjs && python3 -m http.server 8765 --directory dist &
          node tests/check.cjs http://localhost:8765/ [--shots FOLDER]
   Perlu Playwright (require('playwright')). Diadaptasi daripada skrip check_layout skill premium-bento-website. */
const { chromium } = require('playwright');

const url = process.argv[2] || 'http://localhost:8765/';
const si = process.argv.indexOf('--shots');
const shots = si > 0 ? process.argv[si + 1] : null;
const BUY = 'https://pay.chip-in.asia/zerotoheroapps';
const WIDTHS = [320, 360, 390, 412, 768, 1024, 1440];

let fail = 0;
const ok = (cond, msg, extra = '') => {
  if (!cond) fail++;
  console.log(`${cond ? '✓' : '✗'} ${msg}${extra ? ' ' + extra : ''}`);
};

(async () => {
  const b = await chromium.launch();

  /* 1) Susun atur */
  for (const w of WIDTHS) {
    const p = await b.newPage({ viewport: { width: w, height: 860 } });
    const errs = [];
    p.on('pageerror', (e) => errs.push(e.message));
    p.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
    await p.route((u) => u.hostname !== 'localhost', (r) => r.abort());
    await p.goto(url, { waitUntil: 'networkidle' });
    for (const scale of [1, 1.15]) {
      const r = await p.evaluate((scale) => {
        document.querySelectorAll('.reveal').forEach((e) => e.classList.add('is-in'));
        document.querySelectorAll('img[loading="lazy"]').forEach((i) => (i.loading = 'eager'));
        if (scale > 1)
          document.querySelectorAll('body *').forEach((e) => {
            if (e.closest('.ui')) return; // ilustrasi peranti berskala sendiri
            if ([...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) {
              const fs = parseFloat(getComputedStyle(e).fontSize);
              e.style.fontSize = fs * scale + 'px';
            }
          });
        const bad = [];
        document.querySelectorAll('h1,h2,h3,h4,p,span,b,strong,small,a,button,li,summary,figcaption').forEach((e) => {
          if (e.closest('.ui,.lightbox,[hidden],[aria-hidden="true"],svg')) return;
          const cs = getComputedStyle(e);
          if (cs.display === 'none' || cs.visibility === 'hidden') return;
          const er = e.getBoundingClientRect();
          if (!er.width) return;
          if (er.right > innerWidth + 1) { bad.push('KELUAR SKRIN: ' + e.textContent.trim().slice(0, 40)); return; }
          for (let a = e.parentElement; a && a !== document.body; a = a.parentElement) {
            const s = getComputedStyle(a);
            if (s.overflowX !== 'visible' && !['auto', 'scroll'].includes(s.overflowX)) {
              const ar = a.getBoundingClientRect();
              if (er.right > ar.right + 1 || er.left < ar.left - 1) bad.push('TERPOTONG: ' + e.textContent.trim().slice(0, 40));
              break;
            }
          }
        });
        return { overflow: document.documentElement.scrollWidth - innerWidth, bad: [...new Set(bad)].slice(0, 6) };
      }, scale);
      ok(!r.overflow && !r.bad.length && !errs.length, `${w}px teks×${scale}`, !r.overflow && !r.bad.length && !errs.length ? '' : JSON.stringify({ ...r, errs }));
    }
    await p.waitForTimeout(400);
    const broken = await p.evaluate(() => [...document.images].filter((i) => i.hasAttribute('src') && i.complete && i.naturalWidth === 0).map((i) => i.src));
    ok(!broken.length, `${w}px imej dimuat`, broken.join(', '));
    if (shots && (w === 390 || w === 1440)) await p.screenshot({ path: `${shots}/laman-${w}.png`, fullPage: true });
    await p.close();
  }

  /* 2) Fungsi */
  const p = await b.newPage({ viewport: { width: 1280, height: 860 } });
  const errs = [];
  p.on('pageerror', (e) => errs.push(e.message));
  await p.goto(url, { waitUntil: 'networkidle' });

  const buys = await p.$$eval('[data-buy]', (as) => as.map((a) => ({ href: a.href, target: a.target, text: a.textContent.trim() })));
  ok(buys.length >= 6, `Bilangan butang beli: ${buys.length}`);
  ok(buys.every((x) => x.href === BUY), 'Semua butang beli → ' + BUY, JSON.stringify(buys.filter((x) => x.href !== BUY)));
  ok(buys.every((x) => !x.target), 'Butang beli dibuka dalam tab yang sama');
  const stray = await p.$$eval('a[href*="chip-in"]:not([data-buy])', (a) => a.length);
  ok(stray === 0, 'Tiada pautan pembayaran lain di luar butang beli');

  const anchors = await p.$$eval('a[href^="#"]', (as) => as.map((a) => a.getAttribute('href')).filter((h) => h.length > 1 && !document.getElementById(h.slice(1))));
  ok(!anchors.length, 'Semua pautan # menuju ke bahagian yang wujud', anchors.join(', '));

  const links = await p.$$eval('a[href]', (as) => [...new Set(as.map((a) => a.href).filter((h) => h.startsWith(location.origin)).map((h) => h.split('#')[0]))]);
  for (const l of links) {
    const r = await p.request.get(l);
    ok(r.status() === 200, `Pautan dalaman ${l.replace(/^https?:\/\/[^/]+/, '') || '/'} → ${r.status()}`);
  }

  // FAQ
  const faqCount = await p.$$eval('.faq__item', (d) => d.length);
  ok(faqCount >= 10, `FAQ mempunyai ${faqCount} soalan`);
  await p.click('.faq__item:nth-child(3) summary');
  ok(await p.$eval('.faq__item:nth-child(3)', (d) => d.open), 'FAQ dibuka bila diklik');
  await p.click('.faq__item:nth-child(3) summary');
  ok(!(await p.$eval('.faq__item:nth-child(3)', (d) => d.open)), 'FAQ ditutup bila diklik semula');

  // Galeri + lightbox
  await p.click('[data-gallery] [data-index="2"]');
  ok(await p.$eval('[data-lightbox]', (d) => d.open), 'Lightbox dibuka');
  const src1 = await p.$eval('[data-lb-img]', (i) => i.getAttribute('src'));
  await p.keyboard.press('ArrowRight');
  const src2 = await p.$eval('[data-lb-img]', (i) => i.getAttribute('src'));
  ok(src1 !== src2, 'Lightbox: anak panah kanan → imej seterusnya');
  await p.waitForFunction(() => { const i = document.querySelector('[data-lb-img]'); return i.complete && i.naturalWidth > 0; });
  ok(true, 'Lightbox: imej besar dimuat');
  await p.keyboard.press('Escape');
  ok(!(await p.$eval('[data-lightbox]', (d) => d.open)), 'Lightbox ditutup dengan Escape');

  // Tab skrin aplikasi
  await p.click('#tab-scan');
  ok(await p.$eval('#panel-scan', (e) => !e.hidden), 'Tab "Imbas resit" memaparkan skrin');
  await p.keyboard.press('ArrowRight');
  ok(await p.$eval('#panel-login', (e) => !e.hidden), 'Tab boleh ditukar dengan papan kekunci');

  // Nav melekit
  await p.evaluate(() => scrollTo(0, 3000));
  await p.waitForTimeout(200);
  ok((await p.$eval('[data-nav]', (n) => n.getBoundingClientRect().top)) === 0, 'Navigasi kekal di atas semasa skrol');
  ok(!errs.length, 'Tiada ralat JavaScript', errs.join(' | '));

  // Bar beli mudah alih
  const m = await b.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  await m.goto(url, { waitUntil: 'networkidle' });
  ok(!(await m.$eval('[data-buybar]', (e) => e.classList.contains('is-visible'))), 'Bar beli tersembunyi di hero');
  await m.evaluate(() => scrollTo(0, 2400));
  await m.waitForTimeout(500);
  ok(await m.$eval('[data-buybar]', (e) => e.classList.contains('is-visible')), 'Bar beli muncul selepas hero');
  await m.evaluate(() => (document.documentElement.style.scrollBehavior = 'auto', document.querySelector('.price-card').scrollIntoView({ block: 'center' })));
  await m.waitForTimeout(500);
  ok(!(await m.$eval('[data-buybar]', (e) => e.classList.contains('is-visible'))), 'Bar beli tersembunyi di bahagian harga');

  await b.close();
  console.log(fail ? `\n${fail} semakan gagal.` : '\nSemua semakan lulus.');
  process.exit(fail ? 1 : 0);
})();
