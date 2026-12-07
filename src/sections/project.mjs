import { ICONS, sectionHead, appScreens, laptopDashboard } from '../lib.mjs';

const FEATURES = [
  [ICONS.user, 'Daftar & log masuk', 'Akaun pengguna dengan emel dan kata laluan.'],
  [ICONS.chart, 'Dashboard Personal', 'Jumlah perbelanjaan peribadi anda.'],
  [ICONS.briefcase, 'Dashboard Company', 'Perbelanjaan syarikat dikira berasingan.'],
  [ICONS.edit, 'Tambah, edit & padam', 'Urus rekod transaksi dengan mudah.'],
  [ICONS.upload, 'Muat naik resit', 'Ambil gambar atau muat naik resit.'],
  [ICONS.scan, 'Imbasan resit (OCR)', 'Baca jumlah resit secara automatik, kemudian anda sahkan.'],
  [ICONS.database, 'Integrasi database', 'Data setiap pengguna disimpan dengan selamat.'],
  [ICONS.globe, 'Dilancarkan online', 'Boleh dibuka di komputer dan telefon.'],
];

const TABS = [
  ['login', 'Log masuk'],
  ['dashboard', 'Dashboard'],
  ['records', 'Rekod'],
  ['scan', 'Imbas resit'],
];

export default () => `
<section class="section section--dark" id="projek" aria-labelledby="projek-title">
  <div class="wrap">
    ${sectionHead({
      eyebrow: 'Projek Praktikal · MyExpenses',
      title: 'Bukan Sekadar Belajar Teori. <span class="soft">Anda Akan Bina Aplikasi Sebenar.</span>',
      lead: 'Sepanjang modul, anda membina <b>MyExpenses</b> — aplikasi pengurusan perbelanjaan Personal dan Company dengan imbasan resit. Anda bina, uji dan lancarkannya sendiri.',
      id: 'projek-title',
    })}

    <div class="showcase reveal">
      <div class="mock-laptop mock-laptop--lg" aria-hidden="true">
        <div class="mock-laptop__screen">${laptopDashboard()}</div>
        <div class="mock-laptop__base"></div>
      </div>
      <div class="screens" data-tabs>
        <div class="screens__tabs" role="tablist" aria-label="Skrin aplikasi MyExpenses">
          ${TABS.map(
            ([k, l], i) => `<button role="tab" id="tab-${k}" aria-controls="panel-${k}" aria-selected="${i === 1}" tabindex="${i === 1 ? 0 : -1}">${l}</button>`
          ).join('')}
        </div>
        <div class="mock-phone">
          <div class="mock-phone__screen">
            ${TABS.map(
              ([k], i) => `<div role="tabpanel" id="panel-${k}" aria-labelledby="tab-${k}"${i === 1 ? '' : ' hidden'}>${appScreens[k]()}</div>`
            ).join('')}
          </div>
        </div>
        <p class="screens__cap">Pratonton mudah alih · boleh dipasang pada skrin utama telefon</p>
      </div>
    </div>

    <ul class="features">
      ${FEATURES.map(([i, t, d]) => `<li class="feature reveal"><span class="feature__ico">${i}</span><div><b>${t}</b><p>${d}</p></div></li>`).join('')}
    </ul>

    <div class="lite reveal">
      <span class="lite__tag">Versi Lite</span>
      <p>Modul ini mengajar <b>MyExpenses versi Lite</b> dengan semua ciri di atas. Ciri tambahan seperti rekod suara, analitik dan eksport CSV, paparan aplikasi BM/English serta imbasan AI yang lebih canggih disediakan sebagai <b>cabaran lanjutan</b> — bukan sebahagian daripada langkah utama.</p>
    </div>
    <p class="disclaimer">Paparan aplikasi di atas ialah ilustrasi. Rupa sebenar aplikasi anda bergantung pada reka bentuk yang anda pilih.</p>
  </div>
</section>`;
