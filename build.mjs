// Bina laman statik ke folder dist/.  Guna:  node build.mjs
// Tiada pakej tambahan diperlukan (Node 18+).
import { promises as fs } from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import c from './site.config.mjs';
import { layout } from './src/layout.mjs';
import nav from './src/sections/nav.mjs';
import hero from './src/sections/hero.mjs';
import problem from './src/sections/problem.mjs';
import solution from './src/sections/solution.mjs';
import learn from './src/sections/learn.mjs';
import project from './src/sections/project.mjs';
import bundle from './src/sections/bundle.mjs';
import gallery from './src/sections/gallery.mjs';
import audience from './src/sections/audience.mjs';
import testimonials from './src/sections/testimonials.mjs';
import guarantee from './src/sections/guarantee.mjs';
import pricing from './src/sections/pricing.mjs';
import faq from './src/sections/faq.mjs';
import { finalCta, footer, stickyBar } from './src/sections/final.mjs';
import { LEGAL } from './src/pages/legal.mjs';

const root = path.dirname(fileURLToPath(import.meta.url));
const out = path.join(root, 'dist');

// Nama platform yang TIDAK boleh muncul dalam kandungan awam (peraturan jenama).
const BANNED = [
  'chatgpt', 'openai', 'gpt-', 'gemini', 'copilot', 'github', 'gitlab', 'supabase', 'firebase', 'vercel', 'netlify',
  'tesseract', 'google', 'microsoft', 'windows', 'macos', 'apple', 'chrome', 'excel', 'bitwarden', 'cursor',
  'lovable', 'replit', 'bolt.new', 'perplexity', 'mcp', 'kirago', 'anthropic',
];

async function copyDir(src, dst) {
  await fs.mkdir(dst, { recursive: true });
  for (const e of await fs.readdir(src, { withFileTypes: true })) {
    const s = path.join(src, e.name), d = path.join(dst, e.name);
    if (e.isDirectory()) await copyDir(s, d);
    else await fs.copyFile(s, d);
  }
}

function validate(file, html) {
  const errors = [];
  // 1) Setiap butang beli mesti menuju ke pautan yang sama persis.
  for (const m of html.matchAll(/<a\b[^>]*\bdata-buy\b[^>]*>/g)) {
    const href = (m[0].match(/href="([^"]*)"/) || [])[1];
    if (href !== c.purchaseUrl) errors.push(`Pautan beli salah: ${href}`);
    if (/target=/.test(m[0])) errors.push('Butang beli tidak boleh membuka tab baharu');
  }
  if (/chip-in\.asia/.test(html.replace(/<a\b[^>]*\bdata-buy\b[^>]*>/g, '').replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g, ''))) errors.push('Pautan pembayaran digunakan di luar butang beli');
  // 2) Tiada nama platform lain dalam kandungan awam (abaikan skrip analitik).
  //    Semak teks yang kelihatan + atribut yang dibaca orang/enjin carian (alt, aria-label, meta content, JSON-LD).
  const clean = html.replace(c.analytics.headSnippet || '\u0000', '');
  //    Alamat laman sendiri (cth. *.netlify.app) dikecualikan — ia alamat, bukan kandungan pemasaran.
  const own = c.site.url.replace(/\/$/, '');
  const cleanNoUrl = own ? clean.split(own).join(' ') : clean;
  const attrs = [...cleanNoUrl.matchAll(/\b(?:alt|aria-label|title|content|data-caption)="([^"]*)"/g)].map((m) => m[1]);
  const ld = [...cleanNoUrl.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  const visible = cleanNoUrl.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ');
  const text = [visible, ...attrs, ...ld].join(' ').toLowerCase();
  for (const w of BANNED) {
    const re = new RegExp(`(^|[^a-z])${w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`, 'i');
    if (re.test(text)) errors.push(`Nama platform terlarang ditemui: "${w}"`);
  }
  if (errors.length) throw new Error(`${file}:\n  - ${errors.join('\n  - ')}`);
}

async function main() {
  await fs.rm(out, { recursive: true, force: true });
  await copyDir(path.join(root, 'src/assets'), path.join(out, 'assets'));

  const css = await fs.readFile(path.join(root, 'src/assets/css/style.css'));
  const js = await fs.readFile(path.join(root, 'src/assets/js/main.js'));
  const version = createHash('sha1').update(css).update(js).digest('hex').slice(0, 8);
  const base = c.site.url.replace(/\/$/, '');

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebSite', name: c.product.name, inLanguage: 'ms-MY', ...(base && { url: base + '/' }) },
      {
        '@type': 'Product',
        name: c.product.name,
        description: c.site.description,
        category: 'Kursus digital / eBook',
        image: base ? base + c.site.ogImage : undefined,
        brand: { '@type': 'Brand', name: c.product.brand },
        offers: {
          '@type': 'Offer',
          price: c.product.priceNumber.toFixed(2),
          priceCurrency: c.product.currency,
          availability: 'https://schema.org/InStock',
          url: c.purchaseUrl,
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: c.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
    ],
  };

  const main = [hero(c), problem(c), solution(c), learn(c), project(c), bundle(c), gallery(c), audience(c), testimonials(c), guarantee(c), pricing(c), faq(c), finalCta(c)].join('\n');
  const pages = {
    'index.html': layout(c, {
      title: c.site.title,
      description: c.site.description,
      path: '',
      jsonLd,
      version,
      body: `${nav(c)}\n<main id="utama">\n${main}\n</main>\n${footer(c)}\n${stickyBar(c)}`,
    }),
  };

  for (const [slug, p] of Object.entries(LEGAL)) {
    pages[`${slug}.html`] = layout(c, {
      title: `${p.title} | ${c.product.name}`,
      description: `${p.title} bagi ${c.product.name}.`,
      path: `${slug}.html`,
      version,
      body: `${nav(c).replace(/href="#/g, 'href="index.html#')}
<main id="utama" class="legal">
  <div class="wrap wrap--narrow">
    <p class="eyebrow"><a href="index.html">← Kembali ke laman utama</a></p>
    <h1 class="h2">${p.title}</h1>
    <p class="draft" role="note">DRAF — sila semak sebelum digunakan. Kemas kini terakhir: ${new Date().toISOString().slice(0, 10)}</p>
    <div class="prose">${p.body(c)}</div>
  </div>
</main>
${footer(c)}`,
    });
  }

  pages['404.html'] = layout(c, {
    title: `Halaman tidak ditemui | ${c.product.name}`,
    description: 'Halaman tidak ditemui.',
    path: '404.html',
    noindex: true,
    version,
    body: `<main id="utama" class="legal notfound"><div class="wrap wrap--narrow">
      <p class="eyebrow">Ralat 404</p><h1 class="h2">Halaman ini tidak ditemui.</h1>
      <p class="lead">Pautan mungkin telah berubah.</p><p><a class="btn btn--primary" href="index.html">Ke laman utama</a></p>
    </div></main>`,
  });

  for (const [name, html] of Object.entries(pages)) {
    validate(name, html);
    await fs.writeFile(path.join(out, name), html);
  }

  await fs.writeFile(
    path.join(out, 'robots.txt'),
    `User-agent: *\nAllow: /\n${base ? `\nSitemap: ${base}/sitemap.xml\n` : ''}`
  );
  if (base) {
    const urls = ['', 'terma.html', 'privasi.html', 'refund.html'];
    await fs.writeFile(
      path.join(out, 'sitemap.xml'),
      `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
        .map((u) => `  <url><loc>${base}/${u}</loc></url>`)
        .join('\n')}\n</urlset>\n`
    );
  }
  await fs.writeFile(
    path.join(out, 'llms.txt'),
    `# ${c.product.name}\n\n> ${c.site.description}\n\n## Fakta\n- Jenama: ${c.product.brand}\n- Jenis: eBook digital (${c.product.slides} slaid, ${c.product.languages}) + video tutorial\n- Harga: ${c.product.price}, ${c.product.paymentNote.toLowerCase()}\n- Akses: seumur hidup kepada bahan pembelajaran\n- Projek: MyExpenses (versi Lite) — log masuk, dashboard Personal & Company, rekod transaksi, muat naik resit, imbasan resit (OCR), database, dilancarkan online\n- Keperluan: komputer, internet, langganan Claude Pro atau Max\n- Pembelian: ${c.purchaseUrl}\n\n## Soalan lazim\n${c.faq.map((f) => `- ${f.q} ${f.a}`).join('\n')}\n`
  );
  await fs.writeFile(
    path.join(out, 'site.webmanifest'),
    JSON.stringify({ name: c.product.name, short_name: 'Bina Aplikasi', start_url: './', display: 'browser', background_color: '#FAFAF8', theme_color: '#FAFAF8', icons: [{ src: 'assets/img/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }] }, null, 2)
  );

  const buyCount = (pages['index.html'].match(/data-buy/g) || []).length;
  console.log(`✓ Laman dibina ke dist/ (${Object.keys(pages).length} halaman, ${buyCount} butang beli → ${c.purchaseUrl})`);
}

main().catch((e) => {
  console.error('✗ Binaan gagal:\n' + e.message);
  process.exit(1);
});
