// ============================================================================
//  TETAPAN UTAMA LAMAN — BINA APLIKASI SENDIRI
//  Ubah nilai di sini sahaja. Selepas ubah, jalankan:  node build.mjs
//  (Netlify menjalankannya secara automatik setiap kali anda push.)
// ============================================================================

export default {
  // --- Produk & pembayaran ---------------------------------------------------
  product: {
    name: 'BINA APLIKASI SENDIRI',
    brand: 'Zero to Hero Apps',      // nama jenama / siri produk
    languages: 'Bahasa Melayu & English', // modul tersedia dalam dua bahasa
    price: 'RM119',
    priceNumber: 119,           // untuk data berstruktur SEO
    currency: 'MYR',
    paymentNote: 'SEKALI BAYAR SAHAJA',
    slides: 107,
  },

  // SEMUA butang beli menggunakan pautan ini. Jangan tulis pautan di tempat lain.
  purchaseUrl: 'https://pay.chip-in.asia/zerotoheroapps',

  // --- Laman ------------------------------------------------------------------
  site: {
    // Isi selepas domain/hosting siap, cth. 'https://binaaplikasisendiri.com'
    // (tanpa garis miring di hujung). Diperlukan untuk pautan kanonik & imej kongsi.
    url: 'https://zero2heroapps.netlify.app',
    lang: 'ms',
    title: 'Bina Aplikasi Sendiri — Belajar Bina Aplikasi Web Dengan Claude, Tanpa Coding | Zero to Hero Apps',
    description:
      'Tak pandai coding? Belajar bina aplikasi web sebenar dengan Claude. Modul praktikal 107 slaid (BM & English), video tutorial dan projek MyExpenses — daripada idea hingga dilancarkan. RM119 sekali bayar.',
    ogImage: '/assets/img/og-image.png',
    themeColor: '#FAFAF8',
  },

  // --- Hubungi (biarkan '' untuk papar "Akan dikemas kini") --------------------
  contact: {
    businessName: '',          // cth. nama syarikat / no. SSM
    email: '',                 // cth. 'sokongan@domainanda.com'
    whatsapp: '',              // nombor penuh tanpa +, cth. '60123456789'
    whatsappMessage: 'Salam, saya ada soalan tentang Bina Aplikasi Sendiri.',
  },

  // --- Analitik (pilihan). Tampal skrip penjejak penuh di sini. ---------------
  // Contoh: kod pemasangan analitik laman web anda. Biarkan '' untuk tiada.
  analytics: {
    headSnippet: '',
  },

  // --- Galeri pratonton modul (imej sebenar daripada modul) -------------------
  // Fail di src/assets/img/modul/<id>-1600.webp dan <id>-800.webp
  gallery: [
    { id: 'cover', caption: 'Kulit modul — Bina & Lancar Aplikasi Web' },
    { id: 's006', caption: 'Cara menggunakan modul: setiap slaid ada matlamat, langkah, hasil dijangka dan semakan' },
    { id: 's024', caption: 'Tutorial Claude: lengkapkan profil akaun' },
    { id: 's025', caption: 'Tutorial Claude: pelan Pro atau Max yang diperlukan' },
    { id: 's033', caption: 'Keselamatan semasa guna AI' },
    { id: 's070', caption: 'Bahagian Hands-On: bina MyExpenses' },
    { id: 's071', caption: 'Projek MyExpenses: apa yang akan dibina' },
    { id: 's086', caption: 'Langkah demi langkah: input manual dan sejarah transaksi' },
    { id: 's090', caption: 'Imbasan resit: mencari jumlah akhir yang betul' },
    { id: 's091', caption: 'Imbasan resit: tahap keyakinan dan pengesahan' },
    { id: 's092', caption: 'Uji aplikasi dengan 3 jenis resit' },
    { id: 's099', caption: 'Senarai semak penerimaan aplikasi' },
  ],

  // --- Testimoni ------------------------------------------------------------------
  // Gantikan dengan testimoni SEBENAR sahaja (dengan izin pembeli).
  // Entri dengan placeholder: true dipaparkan sebagai ruang kosong yang sopan.
  // Contoh entri sebenar:
  //   { quote: 'Teks testimoni…', name: 'Nama Pembeli', role: 'Usahawan, Johor' },
  testimonials: [
    { placeholder: true },
    { placeholder: true },
    { placeholder: true },
  ],

  // --- Soalan Lazim (juga dijana sebagai data berstruktur FAQPage) ---------------
  faq: [
    {
      q: 'Adakah saya perlu pandai coding?',
      a: 'Tidak. Modul ini ialah edisi tanpa terminal: anda menerangkan apa yang anda mahu dalam bahasa biasa, dan Claude menulis kod untuk anda. Tugas anda ialah mengikut langkah, menyemak hasil dan memberi arahan yang jelas.',
    },
    {
      q: 'Adakah modul ini sesuai untuk beginner?',
      a: 'Ya. Modul ini ditulis untuk pemula. Setiap slaid langkah mempunyai matlamat, langkah bernombor, gambar hasil yang dijangka dan semakan, supaya anda tahu sama ada anda berada di landasan yang betul sebelum meneruskan.',
    },
    {
      q: 'Adakah modul tersedia dalam Bahasa Inggeris?',
      a: 'Ya. Modul 107 slaid disediakan dalam dua versi, Bahasa Melayu dan English, dengan kandungan yang sama. Anda menerima kedua-dua versi selepas pembelian.',
    },
    {
      q: 'Apakah persediaan yang diperlukan?',
      a: 'Komputer riba atau desktop dengan pelayar web moden, sambungan internet yang stabil, emel aktif, telefon untuk menerima kod pengesahan SMS, dan langganan Claude Pro atau Max. Perkhidmatan lain yang digunakan dalam modul (repositori kod dalam talian, database, hosting dan penjana imej AI) menggunakan pelan percuma.',
    },
    {
      q: 'Adakah saya memerlukan Claude Pro atau Max?',
      a: 'Ya. Sekurang-kurangnya Claude Pro diperlukan kerana workflow pembangunan dalam modul menggunakan tab Code dalam aplikasi desktop Claude, yang hanya tersedia pada pelan berbayar. Langganan ini dibayar berasingan kepada penyedia Claude dan tidak termasuk dalam harga RM119.',
    },
    {
      q: 'Berapa lama masa diperlukan?',
      a: 'Selepas akaun dan persediaan siap, aplikasi boleh dibina dan dijalankan dalam masa sepantas 2 jam. Untuk keseluruhan modul, termasuk pendaftaran akaun dan persediaan, peruntukkan anggaran 4 hingga 6 jam. Anda boleh belajar mengikut kadar sendiri.',
    },
    {
      q: 'Adakah saya akan membina aplikasi sebenar?',
      a: 'Ya. Anda akan membina MyExpenses versi Lite: aplikasi web pengurusan perbelanjaan dengan log masuk, dashboard Personal dan Company, rekod transaksi, muat naik resit dan imbasan resit (OCR). Aplikasi ini dilancarkan secara online dan boleh dipasang pada skrin utama telefon. Ciri lanjutan dalam versi penuh disediakan sebagai cabaran selepas modul dan bukan sebahagian daripada langkah utama.',
    },
    {
      q: 'Adakah bahan pembelajaran boleh diakses selamanya?',
      a: 'Ya. Pembelian RM119 memberi anda akses seumur hidup kepada bahan pembelajaran: modul 107 slaid dalam versi Bahasa Melayu dan English, serta video tutorial.',
    },
    {
      q: 'Bolehkah saya membina aplikasi lain selepas belajar?',
      a: 'Boleh. Teknik yang anda pelajari, seperti formula prompt, spec prompt, pengurusan database dan proses pelancaran, boleh digunakan semula untuk idea aplikasi anda sendiri. Modul juga menyediakan cabaran lanjutan untuk mengembangkan projek.',
    },
    {
      q: 'Bagaimana saya menerima bahan selepas pembayaran?',
      a: 'Selepas pembayaran berjaya, sistem akan menghantar emel yang mengandungi pautan akses bahan ke alamat emel yang anda masukkan semasa pembayaran. Jika emel tidak diterima, semak folder spam atau promosi, kemudian hubungi kami untuk bantuan.',
    },
    {
      q: 'Bagaimana jaminan wang dikembalikan berfungsi?',
      a: 'Jika anda gagal menghasilkan aplikasi selepas mengikuti modul dan video tutorial, anda boleh memohon pemulangan wang dalam tempoh 14 hari dari tarikh pembelian. Anda perlu melengkapkan langkah pembangunan, menyediakan bukti proses pembelajaran dan masalah yang dihadapi, serta mendapatkan bantuan sokongan terlebih dahulu. Setiap permohonan tertakluk kepada penilaian dan kelulusan berdasarkan terma jaminan.',
    },
  ],
};
