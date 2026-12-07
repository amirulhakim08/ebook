// Fungsi pembantu yang dikongsi oleh semua bahagian.

export const esc = (s = '') =>
  String(s).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

/** Butang beli. SEMUA butang beli mesti melalui fungsi ini supaya pautan sentiasa sama. */
export function buyBtn(c, label, { variant = 'primary', size = '', id = '', icon = true } = {}) {
  const cls = ['btn', `btn--${variant}`, size && `btn--${size}`].filter(Boolean).join(' ');
  return `<a class="${cls}" href="${esc(c.purchaseUrl)}" data-buy${id ? ` data-cta="${esc(id)}"` : ''}>${esc(label)}${
    icon ? ` <span class="btn__arrow" aria-hidden="true">${ICONS.arrow}</span>` : ''
  }</a>`;
}

export const sectionHead = ({ eyebrow = '', title, lead = '', id = '', center = true }) => `
  <header class="section-head${center ? ' section-head--center' : ''} reveal">
    ${eyebrow ? `<p class="eyebrow">${esc(eyebrow)}</p>` : ''}
    <h2 class="h2"${id ? ` id="${id}"` : ''}>${title}</h2>
    ${lead ? `<p class="lead">${lead}</p>` : ''}
  </header>`;

const svg = (d, extra = '') =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"${extra}>${d}</svg>`;

export const ICONS = {
  arrow: svg('<path d="M5 12h14M13 6l6 6-6 6"/>'),
  check: svg('<path d="M20 6 9 17l-5-5"/>'),
  x: svg('<path d="M18 6 6 18M6 6l12 12"/>'),
  plus: svg('<path d="M12 5v14M5 12h14"/>'),
  slides: svg('<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/>'),
  play: svg('<rect x="2.5" y="4.5" width="19" height="15" rx="3"/><path d="m10 9 5 3-5 3z"/>'),
  app: svg('<rect x="6" y="2.5" width="12" height="19" rx="2.5"/><path d="M10.5 18.5h3"/>'),
  setup: svg('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>'),
  branch: svg('<circle cx="6" cy="5" r="2.2"/><circle cx="6" cy="19" r="2.2"/><circle cx="18" cy="8" r="2.2"/><path d="M6 7.2v9.6M18 10.2c0 4-6 3-11 7"/>'),
  prompt: svg('<path d="M21 12a8.5 8.5 0 0 1-12.4 7.5L3 21l1.5-5.6A8.5 8.5 0 1 1 21 12z"/><path d="M8.5 10.5h7M8.5 14h4.5"/>'),
  database: svg('<ellipse cx="12" cy="5.5" rx="8" ry="3"/><path d="M4 5.5v13c0 1.7 3.6 3 8 3s8-1.3 8-3v-13M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>'),
  plug: svg('<path d="M9 2v5M15 2v5M6 7h12v4a6 6 0 0 1-12 0zM12 17v5"/>'),
  rocket: svg('<path d="M4.5 16.5c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2.1-.1-2.9a2.2 2.2 0 0 0-2.9-.1z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.9A12.9 12.9 0 0 1 22 2c0 2.7-.8 7.5-6 11a22.4 22.4 0 0 1-4 2z"/><path d="M9 12H4s.6-3 2-4c1.6-1.1 5 0 5 0M12 15v5s3-.6 4-2c1.1-1.6 0-5 0-5"/>'),
  idea: svg('<path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.1V17h6v-.2c0-.8.4-1.6 1-2.1A7 7 0 0 0 12 2z"/>'),
  build: svg('<path d="m16 18 6-6-6-6M8 6l-6 6 6 6M14.5 4l-5 16"/>'),
  user: svg('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'),
  spark: svg('<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8"/>'),
  store: svg('<path d="M3 9h18l-1.5-5h-15zM4 9v11h16V9M9 20v-6h6v6"/>'),
  cap: svg('<path d="m2 9 10-5 10 5-10 5z"/><path d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5M22 9v6"/>'),
  laptop: svg('<rect x="4" y="4" width="16" height="11" rx="1.5"/><path d="M2 19h20"/>'),
  briefcase: svg('<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/>'),
  shield: svg('<path d="M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5z"/><path d="m9 12 2 2 4-4"/>'),
  infinity: svg('<path d="M12 12c-2-2.7-3.6-4-5.5-4a4 4 0 0 0 0 8c1.9 0 3.5-1.3 5.5-4zm0 0c2 2.7 3.6 4 5.5 4a4 4 0 0 0 0-8c-1.9 0-3.5 1.3-5.5 4z"/>'),
  guide: svg('<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/><path d="M9 7h7M9 11h5"/>'),
  eye: svg('<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),
  lock: svg('<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>'),
  chart: svg('<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-6"/>'),
  edit: svg('<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>'),
  upload: svg('<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>'),
  scan: svg('<path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2M7 12h10"/>'),
  globe: svg('<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>'),
  mail: svg('<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/>'),
  chat: svg('<path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 9 9 0 0 1-3.8-.8L3 21l1.9-5.1A8.4 8.4 0 1 1 21 11.5z"/>'),
  clock: svg('<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>'),
  quote: `<svg viewBox="0 0 32 32" aria-hidden="true" focusable="false"><path fill="currentColor" d="M13 8H7a4 4 0 0 0-4 4v6a2 2 0 0 0 2 2h5v-2c0 2-1.5 4-4.5 4.5L6 25c5-.7 7-4.7 7-8.5zm16 0h-6a4 4 0 0 0-4 4v6a2 2 0 0 0 2 2h5v-2c0 2-1.5 4-4.5 4.5L22 25c5-.7 7-4.7 7-8.5z"/></svg>`,
  chevron: svg('<path d="m6 9 6 6 6-6"/>'),
  close: svg('<path d="M18 6 6 18M6 6l12 12"/>'),
  left: svg('<path d="m15 18-6-6 6-6"/>'),
  right: svg('<path d="m9 18 6-6-6-6"/>'),
};

export const img = (id, alt, { sizes = '(min-width: 900px) 50vw, 100vw', cls = '', eager = false } = {}) =>
  `<img class="${cls}" src="assets/img/modul/${id}-800.webp" srcset="assets/img/modul/${id}-800.webp 800w, assets/img/modul/${id}-1600.webp 1600w" sizes="${sizes}" width="1600" height="900" alt="${esc(alt)}"${
    eager ? ' fetchpriority="high"' : ' loading="lazy"'
  } decoding="async">`;

/* -------------------------------------------------------------------------
   Ilustrasi antara muka MyExpenses (HTML/CSS, bukan tangkapan skrin).
   Berdasarkan lakaran skrin dalam modul (slaid 71): kad Personal & Company,
   butang Imbas resit dan Manual.
   ------------------------------------------------------------------------- */
const TX = [
  ['Makanan', 'Personal', '12 Nov', '18.50'],
  ['Bekalan pejabat', 'Company', '12 Nov', '245.00'],
  ['Pengangkutan', 'Personal', '11 Nov', '32.00'],
  ['Penghantaran', 'Company', '10 Nov', '58.90'],
];

const txRows = (n = 4) =>
  TX.slice(0, n)
    .map(
      ([cat, type, d, amt]) => `<li class="ui-tx">
        <span class="ui-tx__dot ui-tx__dot--${type.toLowerCase()}"></span>
        <span class="ui-tx__main"><b>${cat}</b><small>${type} · ${d}</small></span>
        <span class="ui-tx__amt">RM ${amt}</span></li>`
    )
    .join('');

export const appScreens = {
  dashboard: () => `
    <div class="ui ui--phone">
      <div class="ui-bar"><b>MyExpenses0001</b><span class="ui-avatar">A</span></div>
      <div class="ui-card ui-card--personal"><small>Personal</small><b>RM 1,245.60</b></div>
      <div class="ui-card ui-card--company"><small>Company</small><b>RM 3,980.00</b></div>
      <div class="ui-actions"><span class="ui-btn ui-btn--accent">Imbas resit</span><span class="ui-btn">Manual</span></div>
      <p class="ui-label">Terkini</p>
      <ul class="ui-list">${txRows(3)}</ul>
    </div>`,
  login: () => `
    <div class="ui ui--phone ui--center">
      <div class="ui-logo">ME</div>
      <b class="ui-title">MyExpenses0001</b>
      <small class="ui-sub">Log masuk ke akaun anda</small>
      <span class="ui-input">nama@emel.com</span>
      <span class="ui-input">••••••••</span>
      <span class="ui-btn ui-btn--dark ui-btn--block">Log masuk</span>
      <small class="ui-sub">Belum ada akaun? <u>Daftar</u></small>
    </div>`,
  records: () => `
    <div class="ui ui--phone">
      <div class="ui-bar"><b>Sejarah</b><span class="ui-chip">Semua</span></div>
      <ul class="ui-list ui-list--full">${txRows(4)}</ul>
      <div class="ui-row-actions"><span class="ui-btn">Edit</span><span class="ui-btn">Padam</span></div>
    </div>`,
  scan: () => `
    <div class="ui ui--phone">
      <div class="ui-bar"><b>Imbas Resit</b><span class="ui-chip ui-chip--ok">Keyakinan tinggi</span></div>
      <div class="ui-receipt">
        <span></span><span></span><span class="short"></span><span></span>
        <span class="ui-receipt__total">TOTAL &nbsp; RM 58.90</span>
        <i class="ui-scanline"></i>
      </div>
      <div class="ui-field"><small>Jumlah dikesan</small><b>RM 58.90</b></div>
      <div class="ui-seg"><span>Personal</span><span class="on">Company</span></div>
      <span class="ui-btn ui-btn--dark ui-btn--block">Semak &amp; simpan</span>
    </div>`,
};

export const laptopDashboard = () => `
  <div class="ui ui--desk">
    <aside class="ui-side">
      <div class="ui-logo ui-logo--sm">ME</div>
      <span class="on">Dashboard</span><span>Sejarah</span><span>Imbas resit</span><span>Tetapan</span>
    </aside>
    <div class="ui-main">
      <div class="ui-bar"><b>Selamat datang kembali</b><span class="ui-btn ui-btn--accent">+ Tambah</span></div>
      <div class="ui-grid">
        <div class="ui-card ui-card--personal"><small>Personal · November</small><b>RM 1,245.60</b><i class="ui-spark ui-spark--a"></i></div>
        <div class="ui-card ui-card--company"><small>Company · November</small><b>RM 3,980.00</b><i class="ui-spark ui-spark--b"></i></div>
      </div>
      <p class="ui-label">Transaksi terkini</p>
      <ul class="ui-list">${txRows(4)}</ul>
    </div>
  </div>`;
