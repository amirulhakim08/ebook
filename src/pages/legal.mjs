import { esc } from '../lib.mjs';
import { GUARANTEE_TERMS } from '../sections/guarantee.mjs';

// DRAF — pemilik perlu menyemak (dan sebaiknya mendapatkan nasihat guaman) sebelum laman dilancarkan.
const contactLine = (c) => {
  const parts = [];
  if (c.contact.email) parts.push(`emel <a href="mailto:${esc(c.contact.email)}">${esc(c.contact.email)}</a>`);
  if (c.contact.whatsapp) parts.push(`WhatsApp <a href="https://wa.me/${esc(c.contact.whatsapp)}" rel="noopener">+${esc(c.contact.whatsapp)}</a>`);
  return parts.length ? parts.join(' atau ') : 'saluran sokongan yang dinyatakan di laman utama (akan dikemas kini)';
};

export const LEGAL = {
  terma: {
    title: 'Terma & Syarat',
    body: (c) => `
      <h2>1. Produk</h2>
      <p>${esc(c.product.name)} ialah produk digital pendidikan yang terdiri daripada modul ${c.product.slides} slaid (versi ${esc(c.product.languages)}) dan video tutorial. Tiada barangan fizikal dihantar.</p>
      <h2>2. Harga dan pembayaran</h2>
      <p>Harga ialah ${esc(c.product.price)}, dibayar sekali sahaja melalui halaman pembayaran rasmi. Harga ini merangkumi bahan pembelajaran sahaja. Langganan perkhidmatan luar yang diperlukan untuk mengikuti modul (termasuk langganan Claude Pro atau Max) dibayar berasingan kepada penyedia masing-masing.</p>
      <h2>3. Penghantaran bahan</h2>
      <p>Selepas pembayaran berjaya, pautan akses bahan dihantar ke alamat emel yang dimasukkan semasa pembayaran. Pastikan alamat emel anda betul.</p>
      <h2>4. Akses</h2>
      <p>Pembeli mendapat akses seumur hidup kepada bahan pembelajaran untuk kegunaan peribadi. Bahan tidak boleh diedarkan semula, dijual semula, dikongsi secara awam atau disalin tanpa kebenaran bertulis.</p>
      <h2>5. Hasil pembelajaran</h2>
      <p>Hasil bergantung pada usaha pembeli dan kepatuhan kepada langkah dalam modul. Perkhidmatan luar boleh mengubah antara muka, harga atau had penggunaan dari semasa ke semasa.</p>
      <h2>6. Jaminan wang dikembalikan</h2>
      <p>Tertakluk kepada <a href="refund.html">Polisi Pemulangan Wang</a>.</p>
      <h2>7. Hubungi</h2>
      <p>Untuk sebarang pertanyaan, hubungi kami melalui ${contactLine(c)}.</p>`,
  },
  privasi: {
    title: 'Dasar Privasi',
    body: (c) => `
      <h2>1. Maklumat yang dikumpul</h2>
      <p>Semasa pembelian, maklumat seperti nama, alamat emel dan nombor telefon dikumpul oleh halaman pembayaran untuk memproses transaksi dan menghantar bahan pembelajaran. Butiran kad atau perbankan diproses oleh penyedia pembayaran dan tidak disimpan oleh kami.</p>
      <h2>2. Tujuan penggunaan</h2>
      <p>Maklumat digunakan untuk memproses pembayaran, menghantar pautan akses, memberi sokongan dan memproses tuntutan jaminan.</p>
      <h2>3. Analitik</h2>
      <p>Laman ini mungkin menggunakan alat analitik untuk memahami penggunaan laman secara agregat. Anda boleh menyekat kuki melalui tetapan pelayar.</p>
      <h2>4. Perkongsian</h2>
      <p>Kami tidak menjual maklumat peribadi anda. Maklumat hanya dikongsi dengan penyedia perkhidmatan yang perlu untuk memproses pembayaran dan penghantaran emel.</p>
      <h2>5. Hak anda</h2>
      <p>Anda boleh meminta untuk mengakses atau membetulkan data peribadi anda, selaras dengan Akta Perlindungan Data Peribadi 2010, dengan menghubungi kami melalui ${contactLine(c)}.</p>`,
  },
  refund: {
    title: 'Polisi Pemulangan Wang',
    body: (c) => `
      <p>Jika anda gagal menghasilkan aplikasi selepas mengikuti panduan, anda boleh memohon pemulangan wang. Jaminan ini <b>bersyarat</b> dan tertakluk kepada semua terma berikut:</p>
      <ol>${GUARANTEE_TERMS.map((t) => `<li>${t}</li>`).join('')}</ol>
      <h2>Cara membuat tuntutan</h2>
      <p>Hubungi kami melalui ${contactLine(c)} dalam tempoh 14 hari dari tarikh pembelian dengan menyertakan bukti pembelian, bukti proses pembelajaran (contohnya tangkapan skrin langkah yang telah dilengkapkan) dan penerangan masalah yang dihadapi.</p>
      <h2>Penilaian</h2>
      <p>Setiap permohonan akan dinilai berdasarkan terma di atas. Jika diluluskan, bayaran akan dipulangkan melalui kaedah yang dipersetujui. Bayaran langganan perkhidmatan luar tidak termasuk dalam pemulangan.</p>`,
  },
};
