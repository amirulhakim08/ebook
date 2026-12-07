import { sectionHead } from '../lib.mjs';

export const GUARANTEE_TERMS = [
  'Pembelian mesti dibuat secara rasmi.',
  'Pembeli perlu mengikuti modul dan video tutorial.',
  'Pembeli perlu melengkapkan langkah pembangunan yang diberikan.',
  'Pembeli perlu menyediakan bukti proses pembelajaran dan masalah yang dihadapi.',
  'Pembeli perlu mendapatkan bantuan sokongan sebelum membuat tuntutan.',
  'Tuntutan perlu dibuat dalam tempoh 14 hari dari tarikh pembelian.',
  'Permohonan tertakluk kepada penilaian dan kelulusan berdasarkan terma jaminan.',
];

const badge = `
<svg class="seal" viewBox="0 0 200 200" role="img" aria-label="Lencana jaminan wang dikembalikan 14 hari">
  <defs>
    <path id="sealArc" d="M100,100 m-72,0 a72,72 0 1,1 144,0 a72,72 0 1,1 -144,0"/>
  </defs>
  <circle cx="100" cy="100" r="96" fill="#171717"/>
  <circle cx="100" cy="100" r="88" fill="none" stroke="#D99A32" stroke-width="1.5" stroke-dasharray="2 4"/>
  <circle cx="100" cy="100" r="56" fill="none" stroke="#D99A32" stroke-width="1"/>
  <text fill="#D99A32" font-size="11" font-weight="600"><textPath href="#sealArc" textLength="446" lengthAdjust="spacing">JAMINAN WANG DIKEMBALIKAN • TERTAKLUK TERMA •</textPath></text>
  <text x="100" y="104" text-anchor="middle" fill="#FAFAF8" font-size="44" font-weight="700" letter-spacing="-1">14</text>
  <text x="100" y="126" text-anchor="middle" fill="#FAFAF8" font-size="12" font-weight="600" letter-spacing="3">HARI</text>
</svg>`;

export default () => `
<section class="section" id="jaminan" aria-labelledby="jaminan-title">
  <div class="wrap">
    <div class="guarantee">
      <div class="guarantee__intro reveal">
        ${badge}
        ${sectionHead({
          eyebrow: 'Jaminan',
          title: 'Jaminan Wang Dikembalikan!',
          lead: 'Gagal hasilkan aplikasi selepas mengikuti panduan? Kami menawarkan jaminan wang dikembalikan <b>tertakluk kepada terma dan syarat</b>.',
          id: 'jaminan-title',
          center: false,
        })}
      </div>
      <div class="guarantee__terms reveal">
        <h3 class="h4">Terma &amp; syarat jaminan</h3>
        <ol class="terms">${GUARANTEE_TERMS.map((t) => `<li>${t}</li>`).join('')}</ol>
        <p class="small">Butiran penuh: <a href="refund.html">Polisi Pemulangan Wang</a>.</p>
      </div>
    </div>
  </div>
</section>`;
