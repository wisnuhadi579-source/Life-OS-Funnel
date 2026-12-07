/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type GuideCategory = 'all' | 'strategy' | 'execution' | 'evaluation' | 'system';

export type GuideIconName =
  | 'dashboard'
  | 'north-star'
  | 'target-hierarchy'
  | 'execution'
  | 'habit-tracker'
  | 'second-brain'
  | 'monthly-review'
  | 'ai-prompt'
  | 'financialku'
  | 'settings';

export interface GuideFeatureDetail {
  name: string;
  detail: string;
}

export interface GuideModuleItem {
  id: string;
  orderNumber: string;
  title: string;
  route: string;
  tourRouteKey: string;
  isExternal?: boolean;
  externalUrl?: string;
  category: Exclude<GuideCategory, 'all'>;
  categoryLabel: string;
  iconName: GuideIconName;
  tagline: string;
  description: string;
  features: GuideFeatureDetail[];
  usageSteps: string[];
  tip: string;
}

export interface WorkflowStage {
  step: string;
  cadence: string;
  title: string;
  modules: string[];
  summary: string;
}

export interface GuideFaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface TourStep {
  id: string;
  route: string;
  menuLabel: string;
  title: string;
  description: string;
  tip?: string;
  targetSelector?: string;
  fallbackSelector?: string;
  placement?: 'top' | 'bottom' | 'left' | 'right' | 'center';
}

export const GUIDE_CATEGORY_TABS: { id: GuideCategory; label: string }[] = [
  { id: 'all', label: 'Semua Modul' },
  { id: 'strategy', label: 'Strategi & Target' },
  { id: 'execution', label: 'Eksekusi Harian' },
  { id: 'evaluation', label: 'Evaluasi & AI' },
  { id: 'system', label: 'Integrasi & Sistem' },
];

export const GUIDE_MODULES: GuideModuleItem[] = [
  {
    id: 'dashboard',
    orderNumber: '01',
    title: 'Dashboard',
    route: '/',
    tourRouteKey: '/',
    category: 'strategy',
    categoryLabel: 'Strategi & Target',
    iconName: 'dashboard',
    tagline: 'Pusat kendali eksekutif untuk memantau arah bisnis secara menyeluruh.',
    description:
      'Menampilkan ringkasan Core Driver aktif, realisasi laba bersih langsung dari FinancialKu, progres penjualan 3 lini bisnis, grafik histori bulanan, serta 3 prioritas tugas utama hari ini dalam satu layar.',
    features: [
      {
        name: 'Banner Core Driver & Laba Live',
        detail: 'Membandingkan target bulanan North Star dengan laba bersih aktual dari FinancialKu secara real-time.',
      },
      {
        name: 'Pemantau 3 Lini Bisnis',
        detail: 'Menampilkan progres unit terjual bulan berjalan untuk Jamu Herbal, Akademi Spiritual, dan Pakar Digital.',
      },
      {
        name: 'Grafik Evaluasi Multi-Mode',
        detail: 'Beralih antara tampilan Bulanan, Kumulatif, dan Persentase Pencapaian dari snapshot evaluasi tersimpan.',
      },
      {
        name: 'Ringkasan Prioritas & Status Review',
        detail: 'Menampilkan daftar Rule of 3 hari ini dan status kelengkapan Monthly Review bulan berjalan.',
      },
    ],
    usageSteps: [
      'Buka Dashboard di awal hari untuk melihat selisih target bulanan dan laba aktual.',
      'Periksa kartu Prioritas Hari Ini agar fokus tetap pada maksimal 3 tugas paling berdampak.',
      'Gunakan tab grafik Bulanan / Kumulatif / Persentase untuk mengecek tren pertumbuhan lintas bulan.',
    ],
    tip: 'Klik tombol refresh pada blok FinancialKu kapan saja untuk menarik angka laba bersih terbaru.',
  },
  {
    id: 'north-star',
    orderNumber: '02',
    title: 'North Star',
    route: '/north-star',
    tourRouteKey: '/north-star',
    category: 'strategy',
    categoryLabel: 'Strategi & Target',
    iconName: 'north-star',
    tagline: 'Menetapkan visi finansial jangka panjang dan 1 Core Driver utama.',
    description:
      'Tempat merumuskan hingga 10 target besar hidup dan bisnis beserta durasi tahun, tenggat waktu, serta alasan emosional. Satu target yang ditandai sebagai Core Driver akan otomatis menjadi dasar perhitungan seluruh aplikasi.',
    features: [
      {
        name: 'Pemilihan Core Driver Tunggal',
        detail: 'Satu target utama yang otomatis menurunkan angka Target Tahunan dan Target Bulanan ke Dashboard & Target Hierarchy.',
      },
      {
        name: 'Alasan Emosional (Why)',
        detail: 'Menyimpan alasan personal di balik setiap target agar motivasi tetap terjaga saat eksekusi.',
      },
      {
        name: 'Pengelolaan & Pengurutan Target',
        detail: 'Tambah hingga 10 target, ubah prioritas urutan, edit nominal, atau ganti Core Driver aktif kapan pun dibutuhkan.',
      },
    ],
    usageSteps: [
      'Klik tombol Tambah Target untuk membuat target visi jangka panjang pertama Anda.',
      'Isi judul target, nominal total, durasi (tahun), deadline, dan alasan emosional.',
      'Aktifkan status Core Driver pada 1 target utama agar seluruh target bulanan otomatis terhitung.',
    ],
    tip: 'Pastikan hanya 1 Core Driver yang aktif agar fokus bisnis tidak terpecah ke terlalu banyak arah.',
  },
  {
    id: 'target-hierarchy',
    orderNumber: '03',
    title: 'Target Hierarchy',
    route: '/target-hierarchy',
    tourRouteKey: '/target-hierarchy',
    category: 'strategy',
    categoryLabel: 'Strategi & Target',
    iconName: 'target-hierarchy',
    tagline: 'Memecah target bulanan menjadi target unit penjualan yang terukur.',
    description:
      'Menerjemahkan Target Bulanan dari North Star ke porsi kontribusi 3 lini bisnis (Jamu Herbal, Akademi Spiritual, Pakar Digital) lengkap dengan kalkulasi jumlah unit bulanan dan harian.',
    features: [
      {
        name: 'Pengatur Alokasi Persentase (Total 100%)',
        detail: 'Atur bobot kontribusi masing-masing bisnis dengan validasi otomatis agar total selalu tepat 100%.',
      },
      {
        name: 'Parameter Ekonomi per Bisnis',
        detail: 'Sesuaikan profit per unit, nama satuan penjualan (botol, member, produk), dan jumlah hari perencanaan per bulan.',
      },
      {
        name: 'Kirim Tugas Cepat ke Execution Board',
        detail: 'Ubah angka target harian langsung menjadi tugas aksi di Execution Board dari kartu masing-masing bisnis.',
      },
    ],
    usageSteps: [
      'Sesuaikan persentase alokasi untuk ketiga lini bisnis hingga totalnya tepat 100%, lalu simpan.',
      'Klik tombol Ubah Parameter pada tiap lini bisnis jika margin profit per unit atau satuan berubah.',
      'Gunakan tombol Tambah Tugas Cepat untuk langsung membuat aksi penjualan di Execution Board.',
    ],
    tip: 'Setiap perubahan alokasi atau profit per unit otomatis menyinkronkan target harian di Dashboard dan Monthly Review.',
  },
  {
    id: 'execution',
    orderNumber: '04',
    title: 'Execution Board',
    route: '/execution',
    tourRouteKey: '/execution',
    category: 'execution',
    categoryLabel: 'Eksekusi Harian',
    iconName: 'execution',
    tagline: 'Papan Kanban harian dengan disiplin Rule of 3 dan timer fokus.',
    description:
      'Mengubah strategi menjadi tindakan nyata melalui 4 kolom kerja (Backlog, Prioritas Hari Ini, Sedang Berjalan, Selesai), dilengkapi template tugas berulang mingguan serta pelacakan waktu pengerjaan.',
    features: [
      {
        name: 'Aturan Rule of 3 (Prioritas Hari Ini)',
        detail: 'Membatasi maksimal 3 tugas prioritas setiap hari agar energi tercurah pada aktivitas berdaya ungkit tinggi.',
      },
      {
        name: 'Live Focus Timer & Lead Measure',
        detail: 'Pantau durasi pengerjaan nyata pada kolom Sedang Berjalan dan bedakan antara Lead Measure vs Support Task.',
      },
      {
        name: 'Template Tugas Berulang Mingguan',
        detail: 'Susun jadwal rutinitas bisnis per hari (Senin–Minggu) agar tugas rutin dapat dibuat otomatis tanpa mengetik ulang.',
      },
      {
        name: 'Pencatatan Penjualan Harian',
        detail: 'Catat unit terjual harian per bisnis langsung dari area kerja eksekusi untuk memperbarui progres bulanan.',
      },
    ],
    usageSteps: [
      'Tampung seluruh ide atau pekerjaan di kolom Backlog terlebih dahulu.',
      'Pilih maksimal 3 tugas paling penting untuk dipindahkan ke kolom Prioritas Hari Ini.',
      'Pindahkan tugas ke Sedang Berjalan saat dikerjakan, lalu tandai Selesai begitu tuntas.',
    ],
    tip: 'Prioritaskan tugas bertipe Lead Measure (penawaran, outreach, follow-up) karena langsung mendorong pendapatan.',
  },
  {
    id: 'habit-tracker',
    orderNumber: '05',
    title: 'Habit Tracker',
    route: '/habit-tracker',
    tourRouteKey: '/habit-tracker',
    category: 'execution',
    categoryLabel: 'Eksekusi Harian',
    iconName: 'habit-tracker',
    tagline: 'Sistem konsistensi kebiasaan harian, streak, dan Achievement Card.',
    description:
      'Membangun disiplin diri melalui checklist kebiasaan harian berulang, kalender progres bulanan, refleksi harian, pelacakan streak, serta generator kartu pencapaian (Achievement Card) berformat PNG siap dibagikan.',
    features: [
      {
        name: 'Mode Harian & Kalender Bulanan',
        detail: 'Centang kebiasaan per tanggal pada Mode Harian atau tinjau peta konsistensi satu bulan penuh di Mode Bulanan.',
      },
      {
        name: 'Perhitungan Progres Bulanan Akurat',
        detail: 'Progres bulanan dihitung dari akumulasi persentase harian dibagi seluruh hari kalender dalam bulan tersebut.',
      },
      {
        name: 'Catatan Harian, Refleksi & Streak',
        detail: 'Simpan catatan singkat pada tiap kebiasaan, tulis refleksi harian, dan pantau rantai streak aktif Anda.',
      },
      {
        name: 'Achievement Card Generator (Unduh PNG)',
        detail: 'Hasilkan kartu pencapaian harian maupun bulanan bertema premium lengkap dengan nama profil Anda dan unduh sebagai PNG.',
      },
    ],
    usageSteps: [
      'Tambahkan kebiasaan penting lengkap dengan kategori, jadwal aktif, dan tanggal mulai.',
      'Centang kebiasaan yang berhasil dilakukan setiap hari dan tambahkan refleksi singkat di malam hari.',
      'Buka Achievement Card untuk mengunduh rekap visual pencapaian harian atau bulanan dalam format PNG.',
    ],
    tip: 'Klik tanggal mana saja di kalender Mode Bulanan untuk langsung melompat ke checklist tanggal tersebut.',
  },
  {
    id: 'second-brain',
    orderNumber: '06',
    title: 'Second Brain',
    route: '/second-brain',
    tourRouteKey: '/second-brain',
    category: 'execution',
    categoryLabel: 'Eksekusi Harian',
    iconName: 'second-brain',
    tagline: 'Pusat pengetahuan pribadi berbasis Markdown, Wiki Links, dan Knowledge Graph.',
    description:
      'Ruang menulis dan menghubungkan ide layaknya Obsidian. Mendukung editor Markdown dengan pratinjau langsung, tautan antar-catatan menggunakan [[Judul Catatan]], Backlinks otomatis, serta peta graf pengetahuan 2D interaktif.',
    features: [
      {
        name: 'Editor Markdown & Split View',
        detail: 'Tulis dengan toolbar formatting lengkap, pilih mode Tulis, Split View, atau Preview, dengan autosave otomatis.',
      },
      {
        name: 'Sintaks [[Wiki Links]] & Autocomplete',
        detail: 'Ketik [[ untuk memunculkan saran judul catatan dan menghubungkan ide; klik tautan baru untuk otomatis membuat catatan.',
      },
      {
        name: 'Knowledge Hub (Backlinks & Outgoing)',
        detail: 'Panel kanan menampilkan properti catatan, estimasi waktu baca, daftar Backlinks masuk, dan Outgoing Links keluar.',
      },
      {
        name: 'Global & Local Knowledge Graph',
        detail: 'Visualisasikan seluruh jaringan catatan atau koneksi khusus satu catatan secara interaktif dengan zoom dan filter kategori.',
      },
    ],
    usageSteps: [
      'Klik tombol Catatan Baru untuk membuat catatan dengan judul unik otomatis dan kategori aktif.',
      'Tulis pemikiran dalam Markdown lalu ketik [[Judul Catatan]] untuk menautkannya ke catatan lain.',
      'Buka tab Knowledge Graph atau tombol Local Graph untuk melihat keterkaitan antar-ide Anda.',
    ],
    tip: 'Gunakan judul yang unik di setiap catatan agar sistem [[Wiki Links]] selalu menunjuk ke catatan yang tepat.',
  },
  {
    id: 'monthly-review',
    orderNumber: '07',
    title: 'Monthly Review',
    route: '/monthly-review',
    tourRouteKey: '/monthly-review',
    category: 'evaluation',
    categoryLabel: 'Evaluasi & AI',
    iconName: 'monthly-review',
    tagline: 'Evaluasi kinerja bulanan dan penguncian snapshot historis.',
    description:
      'Sarana audit rutin di akhir bulan untuk merekam realisasi laba bersih, rekap penjualan 3 bisnis, metrik aktivitas kerja, serta refleksi kualitatif agar performa bulan berikutnya terus meningkat.',
    features: [
      {
        name: 'Snapshot Finansial & Penjualan 3 Bisnis',
        detail: 'Mengunci target bulanan, laba aktual FinancialKu, dan total unit terjual per periode agar grafik histori tetap akurat.',
      },
      {
        name: 'Metrik Aktivitas Terukur',
        detail: 'Catat jumlah penawaran terkirim, outreach, klien baru, total jam kerja, dan jumlah hari kerja konsisten.',
      },
      {
        name: 'Refleksi 4 Pilar Kualitatif',
        detail: 'Dokumentasikan Kemenangan (Wins), Kendala (Obstacles), Pelajaran (Lessons), dan Penyesuaian Bulan Depan.',
      },
    ],
    usageSteps: [
      'Pilih periode bulan yang ingin dievaluasi pada pemilih bulan di bagian atas.',
      'Sinkronkan angka laba bersih terbaru dari FinancialKu lalu lengkapi metrik aktivitas bulanan.',
      'Isi keempat kolom refleksi kualitatif kemudian simpan sebagai Draft atau Selesai (Completed).',
    ],
    tip: 'Data yang disimpan di Monthly Review menjadi sumber utama grafik tren di Dashboard dan input bagi AI Prompt Generator.',
  },
  {
    id: 'ai-prompt',
    orderNumber: '08',
    title: 'AI Prompt Generator',
    route: '/ai-prompt',
    tourRouteKey: '/ai-prompt',
    category: 'evaluation',
    categoryLabel: 'Evaluasi & AI',
    iconName: 'ai-prompt',
    tagline: 'Menyusun prompt audit bisnis otomatis berbasis data nyata Anda.',
    description:
      'Menggabungkan seluruh data Core Driver, alokasi Target Hierarchy, realisasi penjualan 3 bisnis, dan catatan Monthly Review ke dalam satu prompt Executive Business Strategist siap salin.',
    features: [
      {
        name: 'Kompilasi Data Lintas Modul Otomatis',
        detail: 'Tidak perlu menyalin angka satu per satu—seluruh target, pencapaian, selisih, dan refleksi langsung terangkum rapi.',
      },
      {
        name: 'Pemilihan Periode Evaluasi',
        detail: 'Pilih bulan mana pun yang sudah memiliki catatan evaluasi untuk menghasilkan analisis strategis spesifik periode tersebut.',
      },
      {
        name: 'Salin Sekali Klik',
        detail: 'Salin seluruh prompt terstruktur dan tempelkan ke asisten AI pilihan Anda untuk memperoleh rekomendasi taktis.',
      },
    ],
    usageSteps: [
      'Pastikan evaluasi bulan terkait sudah terisi di menu Monthly Review.',
      'Buka AI Prompt Generator dan pilih periode bulan yang ingin dianalisis.',
      'Klik tombol Salin Prompt lalu tempelkan ke platform AI favorit Anda untuk sesi coaching bulanan.',
    ],
    tip: 'Semakin lengkap kolom kendala dan pelajaran di Monthly Review, semakin tajam rekomendasi yang dihasilkan AI.',
  },
  {
    id: 'financialku',
    orderNumber: '09',
    title: 'FinancialKu (Integrasi)',
    route: '/panduan',
    tourRouteKey: '/panduan',
    isExternal: true,
    externalUrl: 'https://financialku.pages.dev/dashboard',
    category: 'system',
    categoryLabel: 'Integrasi & Sistem',
    iconName: 'financialku',
    tagline: 'Pintasan langsung ke aplikasi pembukuan FinancialKu di tab baru.',
    description:
      'Menghubungkan Life OS Funnel dengan sistem pencatatan keuangan FinancialKu. Setiap transaksi pemasukan dan pengeluaran yang Anda catat di FinancialKu otomatis mengalir menjadi angka Laba Bersih aktual di Dashboard dan Monthly Review.',
    features: [
      {
        name: 'Akses Cepat Tab Baru',
        detail: 'Membuka dashboard FinancialKu di tab browser terpisah tanpa menutup halaman Life OS Funnel yang sedang aktif.',
      },
      {
        name: 'Sinkronisasi Laba Bersih Otomatis',
        detail: 'Angka profit bulanan terbaca langsung ke Dashboard, Monthly Review, dan halaman Pengaturan.',
      },
    ],
    usageSteps: [
      'Klik menu FinancialKu pada bagian INTEGRASI di sidebar kiri.',
      'Catat pemasukan dan biaya operasional bisnis Anda di aplikasi FinancialKu.',
      'Kembali ke Life OS Funnel dan lihat pembaruan realisasi profit di Dashboard.',
    ],
    tip: 'Gunakan menu ini setiap selesai menutup transaksi harian agar progres North Star selalu akurat.',
  },
  {
    id: 'settings',
    orderNumber: '10',
    title: 'Pengaturan',
    route: '/settings',
    tourRouteKey: '/settings',
    category: 'system',
    categoryLabel: 'Integrasi & Sistem',
    iconName: 'settings',
    tagline: 'Mengatur profil identitas, kapasitas kerja, dan status integrasi.',
    description:
      'Mengelola informasi profil pengguna, nama brand utama, kapasitas hari kerja per minggu, target outreach harian, tanggal mulai perencanaan, serta memantau status koneksi integrasi FinancialKu.',
    features: [
      {
        name: 'Profil & Display Name',
        detail: 'Nama tampilan yang Anda simpan digunakan pada identitas akun dan header Achievement Card di Habit Tracker.',
      },
      {
        name: 'Kapasitas Operasional Harian',
        detail: 'Menentukan jumlah hari kerja per minggu (1–7 hari), target outreach harian, dan tanggal mulai perencanaan.',
      },
      {
        name: 'Indikator Status Integrasi FinancialKu',
        detail: 'Menampilkan status Connected / Disconnected dan waktu sinkronisasi terakhir secara aman tanpa mengekspos kredensial.',
      },
    ],
    usageSteps: [
      'Isi Nama Tampilan (Display Name) dan Nama Bisnis utama pada bagian Profil.',
      'Tentukan kapasitas hari kerja mingguan serta target outreach harian yang realistis.',
      'Simpan perubahan dan cek indikator Status Integrasi FinancialKu di bagian bawah halaman.',
    ],
    tip: 'Lengkapi Nama Tampilan di Pengaturan terlebih dahulu agar kartu pencapaian di Habit Tracker menampilkan nama Anda.',
  },
];

export const WORKFLOW_STAGES: WorkflowStage[] = [
  {
    step: '01',
    cadence: 'Setup Awal',
    title: 'Tetapkan Arah & Target',
    modules: ['Pengaturan', 'North Star', 'Target Hierarchy'],
    summary:
      'Lengkapi profil di Pengaturan, pilih 1 Core Driver di North Star, lalu bagi porsi 100% ke 3 lini bisnis di Target Hierarchy.',
  },
  {
    step: '02',
    cadence: 'Ritme Harian',
    title: 'Eksekusi, Disiplin & Catatan',
    modules: ['Habit Tracker', 'Execution Board', 'Second Brain'],
    summary:
      'Jaga konsistensi di Habit Tracker, selesaikan 3 tugas Rule of 3 di Execution Board, dan simpan insight di Second Brain.',
  },
  {
    step: '03',
    cadence: 'Pemantauan Live',
    title: 'Sinkronisasi Arus Kas',
    modules: ['FinancialKu', 'Dashboard'],
    summary:
      'Catat transaksi di FinancialKu lalu pantau perbandingan laba aktual terhadap target bulanan secara langsung di Dashboard.',
  },
  {
    step: '04',
    cadence: 'Akhir Bulan',
    title: 'Audit & Optimasi Strategi',
    modules: ['Monthly Review', 'AI Prompt Generator'],
    summary:
      'Kunci snapshot kinerja di Monthly Review, lalu salin prompt strategis dari AI Prompt Generator untuk menyempurnakan bulan depan.',
  },
];

export const GUIDE_FAQS: GuideFaqItem[] = [
  {
    id: 'faq-rule-of-3',
    question: 'Apa itu Rule of 3 di Execution Board dan mengapa dibatasi maksimal 3 tugas?',
    answer:
      'Rule of 3 membatasi kolom Prioritas Hari Ini hanya untuk 3 tugas paling berdampak dalam satu hari. Tujuannya mencegah kelelahan keputusan (decision fatigue) sehingga Anda benar-benar menuntaskan aktivitas yang menggerakkan omzet dan target North Star.',
  },
  {
    id: 'faq-habit-monthly',
    question: 'Bagaimana rumus perhitungan Progress Bulanan di Habit Tracker?',
    answer:
      'Progress Bulanan dihitung dari total akumulasi persentase progres harian dibagi seluruh jumlah hari kalender dalam bulan tersebut (misalnya 30 atau 31 hari). Dengan rumus ini, menyelesaikan 100% pada hari pertama bulan 30 hari akan menyumbang 3,33% terhadap progres bulanan sehingga progres mencerminkan konsistensi satu bulan penuh.',
  },
  {
    id: 'faq-wiki-links',
    question: 'Bagaimana cara menghubungkan catatan menggunakan [[Wiki Links]] di Second Brain?',
    answer:
      'Di dalam editor Second Brain, cukup ketik tanda kurung siku ganda [[ lalu pilih judul catatan dari daftar autocomplete, atau ketik judul baru dan tutup dengan ]]. Tautan tersebut otomatis tercatat di panel Knowledge Hub (Backlinks & Outgoing Links) serta divisualisasikan pada Knowledge Graph.',
  },
  {
    id: 'faq-achievement-card',
    question: 'Bagaimana cara mengunduh Achievement Card di Habit Tracker sebagai gambar PNG?',
    answer:
      'Buka menu Habit Tracker, pilih mode Harian atau Bulanan, lalu buka bagian Achievement Card Generator. Anda dapat melihat pratinjau kartu pencapaian harian/bulanan lengkap dengan nama profil dan kategori pertumbuhan, lalu klik tombol Unduh PNG untuk menyimpannya ke perangkat.',
  },
  {
    id: 'faq-tour-guide',
    question: 'Bagaimana cara menjalankan ulang Tour Guide di menu tertentu?',
    answer:
      'Di setiap halaman Life OS Funnel, Anda dapat mengklik tombol "Tour Menu" di bilah atas halaman untuk langsung memunculkan panduan pop-up interaktif bagi menu tersebut. Anda juga dapat menjalankan Tour Lengkap lintas semua menu langsung dari halaman Panduan ini.',
  },
  {
    id: 'faq-financialku',
    question: 'Apakah data FinancialKu otomatis terhubung dengan Life OS Funnel?',
    answer:
      'Ya. Life OS Funnel membaca ringkasan laba bersih bulanan dari proyek Supabase FinancialKu secara otomatis. Anda dapat mengecek status koneksi dan waktu sinkronisasi terakhir pada menu Pengaturan bagian Status Integrasi FinancialKu.',
  },
];

/**
 * Tour Guide khusus untuk setiap bagian menu (dipanggil saat tombol "Tour Menu" di header diklik
 * atau saat tombol "Mulai Tour Menu" di halaman Panduan diklik).
 */
export const PAGE_TOURS: Record<string, TourStep[]> = {
  '/': [
    {
      id: 'dash-1',
      route: '/',
      menuLabel: 'Dashboard',
      title: 'Selamat Datang di Dashboard Eksekutif',
      description:
        'Dashboard merangkum seluruh kondisi bisnis dan disiplin harian Anda dalam satu layar. Dari sini Anda langsung melihat posisi target North Star, laba bersih aktual, hingga fokus kerja hari ini.',
      tip: 'Biasakan membuka Dashboard setiap pagi sebelum memulai aktivitas kerja.',
      targetSelector: '[data-tour="nav-dashboard"]',
      fallbackSelector: '[data-tour="main-workspace"]',
      placement: 'right',
    },
    {
      id: 'dash-2',
      route: '/',
      menuLabel: 'Dashboard',
      title: 'Ringkasan Core Driver & Laba Bersih Live',
      description:
        'Area utama ini menampilkan target bulanan dari Core Driver aktif dibandingkan dengan realisasi laba bersih yang ditarik langsung dari FinancialKu, lengkap dengan persentase pencapaian dan gap target.',
      tip: 'Jika angka target belum muncul, tetapkan terlebih dahulu 1 Core Driver di menu North Star.',
      targetSelector: 'main section:nth-of-type(1)',
      fallbackSelector: '[data-tour="main-workspace"]',
      placement: 'bottom',
    },
    {
      id: 'dash-3',
      route: '/',
      menuLabel: 'Dashboard',
      title: 'Progres Penjualan 3 Lini Bisnis',
      description:
        'Pantau kontribusi unit terjual bulan ini untuk Jamu Herbal, Akademi Spiritual, dan Pakar Digital terhadap kuota target yang sudah ditetapkan di Target Hierarchy.',
      targetSelector: 'main section:nth-of-type(2)',
      fallbackSelector: '[data-tour="main-workspace"]',
      placement: 'bottom',
    },
    {
      id: 'dash-4',
      route: '/',
      menuLabel: 'Dashboard',
      title: 'Grafik Tren Evaluasi & Prioritas Hari Ini',
      description:
        'Bandingkan performa lintas bulan melalui tab Bulanan, Kumulatif, dan Persentase. Gulir sedikit ke bawah untuk mengecek daftar Prioritas Hari Ini (Rule of 3) dan status Monthly Review bulan berjalan.',
      targetSelector: 'main section:nth-of-type(3)',
      fallbackSelector: '[data-tour="main-workspace"]',
      placement: 'top',
    },
  ],
  '/north-star': [
    {
      id: 'ns-1',
      route: '/north-star',
      menuLabel: 'North Star',
      title: 'Menu North Star — Kompas Visi Utama',
      description:
        'North Star adalah fondasi dari seluruh Life OS Funnel. Di sini Anda menetapkan target finansial jangka panjang yang menjadi acuan perhitungan target tahunan dan bulanan.',
      targetSelector: '[data-tour="nav-north-star"]',
      fallbackSelector: '[data-tour="main-workspace"]',
      placement: 'right',
    },
    {
      id: 'ns-2',
      route: '/north-star',
      menuLabel: 'North Star',
      title: 'Banner Core Driver Aktif',
      description:
        'Dari hingga 10 target yang dapat Anda buat, tandai 1 target sebagai Core Driver. Nilai nominal dan durasi tahun pada Core Driver inilah yang otomatis menurunkan target bulanan ke Dashboard dan Target Hierarchy.',
      targetSelector: 'main section:nth-of-type(1)',
      fallbackSelector: 'main h1',
      placement: 'bottom',
    },
    {
      id: 'ns-3',
      route: '/north-star',
      menuLabel: 'North Star',
      title: 'Daftar Target & Alasan Emosional',
      description:
        'Kelola seluruh daftar target, atur urutan prioritas, perbarui deadline, dan tuliskan alasan emosional yang kuat agar keputusan harian selalu selaras dengan visi besar Anda.',
      tip: 'Klik tombol Tambah Target di kanan atas untuk membuat target baru.',
      targetSelector: 'main section:nth-of-type(2)',
      fallbackSelector: '[data-tour="main-workspace"]',
      placement: 'top',
    },
  ],
  '/target-hierarchy': [
    {
      id: 'th-1',
      route: '/target-hierarchy',
      menuLabel: 'Target Hierarchy',
      title: 'Menu Target Hierarchy — Pemecahan Target',
      description:
        'Target Hierarchy menerjemahkan angka besar bulanan dari North Star menjadi target penjualan unit yang realistis dan konkret di setiap lini bisnis Anda.',
      targetSelector: '[data-tour="nav-target-hierarchy"]',
      fallbackSelector: '[data-tour="main-workspace"]',
      placement: 'right',
    },
    {
      id: 'th-2',
      route: '/target-hierarchy',
      menuLabel: 'Target Hierarchy',
      title: 'Alokasi Persentase 3 Lini Bisnis',
      description:
        'Atur persentase kontribusi antara Jamu Herbal, Akademi Spiritual, dan Pakar Digital. Sistem memastikan total alokasi selalu tepat 100% sebelum disimpan.',
      tip: 'Gunakan parameter Profit per Unit dan Hari Perencanaan agar target unit harian akurat.',
      targetSelector: 'main section:nth-of-type(1)',
      fallbackSelector: 'main h1',
      placement: 'bottom',
    },
    {
      id: 'th-3',
      route: '/target-hierarchy',
      menuLabel: 'Target Hierarchy',
      title: 'Target Unit Harian & Aksi Cepat',
      description:
        'Setiap kartu lini bisnis menampilkan berapa unit yang perlu terjual per bulan dan per hari. Anda bisa langsung mengubah parameter atau mengirim tugas penjualan cepat ke Execution Board.',
      targetSelector: 'main section:nth-of-type(2)',
      fallbackSelector: '[data-tour="main-workspace"]',
      placement: 'top',
    },
  ],
  '/execution': [
    {
      id: 'ex-1',
      route: '/execution',
      menuLabel: 'Execution Board',
      title: 'Menu Execution Board — Eksekusi Harian',
      description:
        'Execution Board adalah tempat strategi berubah menjadi hasil. Kelola daftar pekerjaan, penjualan harian, dan rutinitas berulang dalam satu papan kerja terstruktur.',
      targetSelector: '[data-tour="nav-execution"]',
      fallbackSelector: '[data-tour="main-workspace"]',
      placement: 'right',
    },
    {
      id: 'ex-2',
      route: '/execution',
      menuLabel: 'Execution Board',
      title: 'Input Penjualan Harian & Template Berulang',
      description:
        'Catat unit penjualan harian dari ketiga bisnis dan manfaatkan template tugas berulang (Senin–Minggu) agar aktivitas rutin selalu siap dijalankan setiap hari.',
      targetSelector: 'main section:nth-of-type(1)',
      fallbackSelector: 'main h1',
      placement: 'bottom',
    },
    {
      id: 'ex-3',
      route: '/execution',
      menuLabel: 'Execution Board',
      title: 'Filter Lini Bisnis & Pencarian Cepat',
      description:
        'Saring papan tugas berdasarkan lini bisnis tertentu atau kategori aktivitas agar Anda dapat fokus menyelesaikan antrean kerja satu per satu tanpa distraksi.',
      targetSelector: 'main section:nth-of-type(2)',
      fallbackSelector: '[data-tour="main-workspace"]',
      placement: 'bottom',
    },
    {
      id: 'ex-4',
      route: '/execution',
      menuLabel: 'Execution Board',
      title: 'Papan Kanban 4 Kolom & Rule of 3',
      description:
        'Pindahkan tugas dari Backlog ke Prioritas Hari Ini (maksimal 3 tugas Rule of 3), jalankan live timer di Sedang Berjalan, lalu selesaikan di kolom Selesai.',
      tip: 'Utamakan tugas Lead Measure agar waktu kerja berdampak langsung pada pendapatan.',
      targetSelector: 'main section:nth-of-type(3)',
      fallbackSelector: '[data-tour="main-workspace"]',
      placement: 'top',
    },
  ],
  '/habit-tracker': [
    {
      id: 'ht-1',
      route: '/habit-tracker',
      menuLabel: 'Habit Tracker',
      title: 'Menu Habit Tracker — Disiplin Harian',
      description:
        'Habit Tracker membantu Anda membangun konsistensi kebiasaan penting setiap hari dengan penyimpanan histori permanen, streak, dan ringkasan progres.',
      targetSelector: '[data-tour="nav-habit-tracker"]',
      fallbackSelector: '[data-tour="main-workspace"]',
      placement: 'right',
    },
    {
      id: 'ht-2',
      route: '/habit-tracker',
      menuLabel: 'Habit Tracker',
      title: 'Mode Harian, Bulanan & Tambah Kebiasaan',
      description:
        'Gunakan tombol HARIAN untuk checklist hari ini, BULANAN untuk melihat kalender konsistensi sebulan penuh (dihitung per hari kalender), dan tombol tambah untuk membuat kebiasaan baru beserta jadwal aktifnya.',
      targetSelector: 'main h1',
      fallbackSelector: '[data-tour="main-workspace"]',
      placement: 'bottom',
    },
    {
      id: 'ht-3',
      route: '/habit-tracker',
      menuLabel: 'Habit Tracker',
      title: 'Checklist, Refleksi & Achievement Card PNG',
      description:
        'Centang kebiasaan yang selesai, simpan catatan atau refleksi harian, lalu buka Achievement Card Generator di bagian bawah untuk mengunduh kartu pencapaian harian maupun bulanan dalam format PNG.',
      tip: 'Nama pada Achievement Card otomatis diambil dari Nama Tampilan Anda di menu Pengaturan.',
      targetSelector: '[data-tour="main-workspace"]',
      placement: 'center',
    },
  ],
  '/second-brain': [
    {
      id: 'sb-1',
      route: '/second-brain',
      menuLabel: 'Second Brain',
      title: 'Menu Second Brain — Basis Pengetahuan Pribadi',
      description:
        'Second Brain adalah ruang Personal Knowledge Management (PKM) untuk menyimpan riset, strategi bisnis, ide, dan ringkasan belajar yang saling terhubung.',
      targetSelector: '[data-tour="nav-second-brain"]',
      fallbackSelector: '[data-tour="main-workspace"]',
      placement: 'right',
    },
    {
      id: 'sb-2',
      route: '/second-brain',
      menuLabel: 'Second Brain',
      title: 'Sub-Navigasi & Pembuatan Catatan Baru',
      description:
        'Beralih cepat antara Semua Catatan, Kategori, Favorit, Knowledge Graph, dan Arsip. Klik tombol Catatan Baru untuk langsung membuat catatan dengan judul unik otomatis dan autosave.',
      targetSelector: 'main h1',
      fallbackSelector: '[data-tour="main-workspace"]',
      placement: 'bottom',
    },
    {
      id: 'sb-3',
      route: '/second-brain',
      menuLabel: 'Second Brain',
      title: 'Markdown, [[Wiki Links]] & Knowledge Graph',
      description:
        'Gunakan panel Explorer di kiri untuk mencari catatan, tulis dengan Markdown serta sintaks [[Judul Catatan]] di editor tengah, dan pantau Backlinks serta Local/Global Knowledge Graph di panel Knowledge Hub.',
      tip: 'Ketik [[ di dalam editor untuk memunculkan autocomplete judul catatan yang sudah ada.',
      targetSelector: '[data-tour="main-workspace"]',
      placement: 'center',
    },
  ],
  '/monthly-review': [
    {
      id: 'mr-1',
      route: '/monthly-review',
      menuLabel: 'Monthly Review',
      title: 'Menu Monthly Review — Evaluasi Bulanan',
      description:
        'Monthly Review membantu Anda menutup setiap bulan dengan rapi: mengunci snapshot target, mencatat realisasi laba dan penjualan, serta merefleksikan pembelajaran bisnis.',
      targetSelector: '[data-tour="nav-monthly-review"]',
      fallbackSelector: '[data-tour="main-workspace"]',
      placement: 'right',
    },
    {
      id: 'mr-2',
      route: '/monthly-review',
      menuLabel: 'Monthly Review',
      title: 'Periode Bulan & Rekap Kinerja Finansial',
      description:
        'Pilih bulan evaluasi di bagian atas. Blok ringkasan ini menampilkan perbandingan Target Bulanan, Laba Bersih dari FinancialKu, serta rekap unit terjual dari ketiga lini bisnis.',
      targetSelector: 'main section:nth-of-type(1)',
      fallbackSelector: 'main h1',
      placement: 'bottom',
    },
    {
      id: 'mr-3',
      route: '/monthly-review',
      menuLabel: 'Monthly Review',
      title: 'Metrik Aktivitas & Refleksi 4 Pilar',
      description:
        'Lengkapi metrik outreach, penawaran, jam kerja, serta 4 kolom refleksi kualitatif (Kemenangan, Kendala, Pelajaran, Penyesuaian Bulan Depan) lalu simpan untuk memperbarui grafik Dashboard dan bahan AI Prompt Generator.',
      targetSelector: 'main section:nth-of-type(2)',
      fallbackSelector: '[data-tour="main-workspace"]',
      placement: 'top',
    },
  ],
  '/ai-prompt': [
    {
      id: 'ai-1',
      route: '/ai-prompt',
      menuLabel: 'AI Prompt Generator',
      title: 'Menu AI Prompt Generator — Coach Strategis',
      description:
        'Fitur ini merangkum data North Star, Target Hierarchy, penjualan 3 bisnis, dan hasil Monthly Review Anda menjadi satu prompt audit bisnis siap pakai.',
      targetSelector: '[data-tour="nav-ai-prompt"]',
      fallbackSelector: '[data-tour="main-workspace"]',
      placement: 'right',
    },
    {
      id: 'ai-2',
      route: '/ai-prompt',
      menuLabel: 'AI Prompt Generator',
      title: 'Pilih Bulan & Salin Prompt Terstruktur',
      description:
        'Pilih periode evaluasi yang ingin dibedah, tinjau ringkasan data yang otomatis terisi, lalu klik tombol Salin Prompt untuk langsung ditempel ke AI Executive Coach pilihan Anda.',
      tip: 'Lengkapi Monthly Review terlebih dahulu agar prompt memuat refleksi kualitatif Anda.',
      targetSelector: 'main h1',
      fallbackSelector: '[data-tour="main-workspace"]',
      placement: 'bottom',
    },
  ],
  '/settings': [
    {
      id: 'st-1',
      route: '/settings',
      menuLabel: 'Pengaturan',
      title: 'Menu Pengaturan — Profil & Integrasi',
      description:
        'Kelola identitas akun, kapasitas kerja harian, dan pantau status koneksi integrasi FinancialKu secara aman.',
      targetSelector: '[data-tour="nav-settings"]',
      fallbackSelector: '[data-tour="main-workspace"]',
      placement: 'right',
    },
    {
      id: 'st-2',
      route: '/settings',
      menuLabel: 'Pengaturan',
      title: 'Profil & Identitas Pengguna',
      description:
        'Atur Nama Tampilan (Display Name) dan Nama Bisnis utama Anda. Nama Tampilan akan otomatis muncul di profil aplikasi dan header Achievement Card pada Habit Tracker.',
      targetSelector: 'main section:nth-of-type(1)',
      fallbackSelector: 'main h1',
      placement: 'bottom',
    },
    {
      id: 'st-3',
      route: '/settings',
      menuLabel: 'Pengaturan',
      title: 'Kapasitas Operasional & Status FinancialKu',
      description:
        'Sesuaikan jumlah hari kerja per minggu serta target outreach harian. Di bagian bawah halaman, Anda dapat memverifikasi indikator Status Integrasi FinancialKu dan waktu sinkronisasi terakhir.',
      targetSelector: 'main section:last-of-type',
      fallbackSelector: '[data-tour="main-workspace"]',
      placement: 'top',
    },
  ],
  '/panduan': [
    {
      id: 'gd-1',
      route: '/panduan',
      menuLabel: 'Panduan',
      title: 'Pusat Panduan Life OS Funnel',
      description:
        'Halaman ini merangkum penjelasan lengkap seluruh menu dan fitur Life OS Funnel beserta alur kerja ideal dari visi hingga evaluasi bulanan.',
      targetSelector: '[data-tour="nav-guide"]',
      fallbackSelector: '[data-tour="main-workspace"]',
      placement: 'right',
    },
    {
      id: 'gd-2',
      route: '/panduan',
      menuLabel: 'Panduan',
      title: 'Mulai Tour Lengkap atau Pilih per Modul',
      description:
        'Gunakan tombol Mulai Tour Lengkap untuk berkeliling ke seluruh menu secara berurutan, atau klik tombol Mulai Tour Menu pada kartu modul mana pun untuk panduan mendalam di halaman tersebut.',
      targetSelector: '[data-tour="guide-hero"]',
      fallbackSelector: '[data-tour="main-workspace"]',
      placement: 'bottom',
    },
    {
      id: 'gd-3',
      route: '/panduan',
      menuLabel: 'Panduan',
      title: 'Tombol Tour Menu Tersedia di Setiap Halaman',
      description:
        'Kapan pun Anda membutuhkan bantuan saat bekerja di halaman lain, cukup klik tombol Tour Menu di pojok kanan atas untuk memunculkan panduan langkah demi langkah di menu tersebut.',
      targetSelector: '[data-tour="header-tour-trigger"]',
      fallbackSelector: '[data-tour="top-header"]',
      placement: 'bottom',
    },
  ],
};

/**
 * Tour Lengkap lintas seluruh menu Life OS Funnel (navigasi otomatis antar menu).
 */
export const FULL_APP_TOUR: TourStep[] = [
  {
    id: 'full-1',
    route: '/',
    menuLabel: 'Dashboard',
    title: '01. Dashboard — Ringkasan Eksekutif',
    description:
      'Pusat kendali utama Life OS Funnel. Memantau target bulanan Core Driver, laba bersih live dari FinancialKu, progres 3 lini bisnis, grafik historis, serta 3 prioritas tugas hari ini.',
    tip: 'Klik Lanjutkan untuk berkeliling ke setiap menu, atau Skip Tour untuk menutup panduan.',
    targetSelector: '[data-tour="nav-dashboard"]',
    fallbackSelector: '[data-tour="main-workspace"]',
    placement: 'right',
  },
  {
    id: 'full-2',
    route: '/north-star',
    menuLabel: 'North Star',
    title: '02. North Star — Visi & Core Driver',
    description:
      'Tetapkan hingga 10 target jangka panjang beserta alasan emosionalnya, lalu pilih 1 Core Driver utama yang otomatis menghitung target tahunan dan bulanan di seluruh aplikasi.',
    targetSelector: '[data-tour="nav-north-star"]',
    fallbackSelector: '[data-tour="main-workspace"]',
    placement: 'right',
  },
  {
    id: 'full-3',
    route: '/target-hierarchy',
    menuLabel: 'Target Hierarchy',
    title: '03. Target Hierarchy — Pemecahan 3 Bisnis',
    description:
      'Bagi 100% target bulanan North Star ke 3 lini bisnis (Jamu Herbal, Akademi Spiritual, Pakar Digital), atur profit per unit, dan lihat target penjualan unit bulanan serta harian.',
    targetSelector: '[data-tour="nav-target-hierarchy"]',
    fallbackSelector: '[data-tour="main-workspace"]',
    placement: 'right',
  },
  {
    id: 'full-4',
    route: '/execution',
    menuLabel: 'Execution Board',
    title: '04. Execution Board — Kanban & Rule of 3',
    description:
      'Jalankan eksekusi harian dengan disiplin maksimal 3 tugas prioritas (Rule of 3), live focus timer, template tugas berulang mingguan, serta pencatatan penjualan harian.',
    targetSelector: '[data-tour="nav-execution"]',
    fallbackSelector: '[data-tour="main-workspace"]',
    placement: 'right',
  },
  {
    id: 'full-5',
    route: '/habit-tracker',
    menuLabel: 'Habit Tracker',
    title: '05. Habit Tracker — Konsistensi & Achievement Card',
    description:
      'Pantau checklist kebiasaan harian, kalender progres bulanan berbasis hari kalender, streak aktif, refleksi harian, dan unduh kartu pencapaian (Achievement Card) berformat PNG.',
    targetSelector: '[data-tour="nav-habit-tracker"]',
    fallbackSelector: '[data-tour="main-workspace"]',
    placement: 'right',
  },
  {
    id: 'full-6',
    route: '/second-brain',
    menuLabel: 'Second Brain',
    title: '06. Second Brain — Markdown & Knowledge Graph',
    description:
      'Simpan catatan strategi dan pembelajaran dalam Markdown, hubungkan antar-ide dengan [[Wiki Links]], pantau Backlinks, dan jelajahi Knowledge Graph 2D interaktif.',
    targetSelector: '[data-tour="nav-second-brain"]',
    fallbackSelector: '[data-tour="main-workspace"]',
    placement: 'right',
  },
  {
    id: 'full-7',
    route: '/monthly-review',
    menuLabel: 'Monthly Review',
    title: '07. Monthly Review — Evaluasi & Snapshot',
    description:
      'Tutup setiap akhir bulan dengan mengunci snapshot laba aktual dan penjualan 3 bisnis, mencatat metrik aktivitas kerja, serta menuliskan refleksi 4 pilar untuk perbaikan bulan depan.',
    targetSelector: '[data-tour="nav-monthly-review"]',
    fallbackSelector: '[data-tour="main-workspace"]',
    placement: 'right',
  },
  {
    id: 'full-8',
    route: '/ai-prompt',
    menuLabel: 'AI Prompt Generator',
    title: '08. AI Prompt Generator — Audit Strategis AI',
    description:
      'Hasilkan prompt terstruktur secara otomatis dari seluruh data target dan evaluasi bulanan Anda. Cukup salin sekali klik dan tempelkan ke asisten AI favorit untuk sesi coaching.',
    targetSelector: '[data-tour="nav-ai-prompt"]',
    fallbackSelector: '[data-tour="main-workspace"]',
    placement: 'right',
  },
  {
    id: 'full-9',
    route: '/ai-prompt',
    menuLabel: 'Integrasi FinancialKu',
    title: '09. FinancialKu — Integrasi Keuangan',
    description:
      'Pintasan langsung menuju aplikasi FinancialKu di tab browser baru. Transaksi keuangan yang dicatat di FinancialKu otomatis memperbarui laba bersih di Dashboard dan Monthly Review.',
    targetSelector: '[data-tour="nav-financialku"]',
    fallbackSelector: '[data-tour="main-workspace"]',
    placement: 'right',
  },
  {
    id: 'full-10',
    route: '/settings',
    menuLabel: 'Pengaturan',
    title: '10. Pengaturan — Profil & Status Integrasi',
    description:
      'Atur Nama Tampilan, kapasitas hari kerja mingguan, target outreach harian, dan pantau indikator Status Integrasi FinancialKu.',
    targetSelector: '[data-tour="nav-settings"]',
    fallbackSelector: '[data-tour="main-workspace"]',
    placement: 'right',
  },
  {
    id: 'full-11',
    route: '/panduan',
    menuLabel: 'Panduan',
    title: '11. Panduan — Siap Beroperasi!',
    description:
      'Tur lengkap selesai! Kapan pun Anda membutuhkan panduan detail untuk bagian tertentu, klik tombol "Tour Menu" di bilah atas halaman atau kembali ke menu Panduan ini.',
    tip: 'Klik Lanjutkan untuk menyelesaikan tour dan mulai menggunakan Life OS Funnel.',
    targetSelector: '[data-tour="nav-guide"]',
    fallbackSelector: '[data-tour="main-workspace"]',
    placement: 'right',
  },
];

export function normalizeRouteKey(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  const cleaned = pathname.replace(/\/+$/, '');
  if (PAGE_TOURS[cleaned]) return cleaned;
  const matched = Object.keys(PAGE_TOURS).find(
    (key) => key !== '/' && cleaned.startsWith(key)
  );
  return matched || '/';
}
