// ============================================================
// DATA STATIS (HARDCODE)
// Seluruh data aplikasi bersumber dari array statis di file ini,
// sesuai ketentuan tugas (poin III.4).
// ============================================================

// -----------------------------------------------------------
// A. Data Mata Kuliah — dipakai di Halaman Ringkasan (.map())
// -----------------------------------------------------------
export const courses = [
  {
    id: 'MK001',
    nama: 'Pemrograman Mobile',
    kode: 'IF-401',
    sks: 3,
    dosen: 'Dr. Ahmad Fauzi',
  },
  {
    id: 'MK002',
    nama: 'Basis Data Lanjut',
    kode: 'IF-312',
    sks: 3,
    dosen: 'Dr. Sari Dewi',
  },
  {
    id: 'MK003',
    nama: 'Kecerdasan Buatan',
    kode: 'IF-405',
    sks: 3,
    dosen: 'Dr. Rizal Hakim',
  },
  {
    id: 'MK004',
    nama: 'Jaringan Komputer',
    kode: 'IF-308',
    sks: 2,
    dosen: 'Dr. Putri Indah',
  },
  {
    id: 'MK005',
    nama: 'Rekayasa Perangkat Lunak',
    kode: 'IF-402',
    sks: 3,
    dosen: 'Dr. Hendra Putra',
  },
];

// -----------------------------------------------------------
// B. Data Pertemuan — dipakai di Halaman Daftar Pertemuan (FlatList)
// Minimal 10 item (di sini disediakan 20 pertemuan, 4 per matkul)
// -----------------------------------------------------------
export const meetings = [
  // Pemrograman Mobile
  { id: 'PT001', matkul: 'Pemrograman Mobile', pertemuanKe: 1, topik: 'Pengenalan React Native', tanggal: '4 Sep 2025' },
  { id: 'PT002', matkul: 'Pemrograman Mobile', pertemuanKe: 2, topik: 'Komponen & Props', tanggal: '11 Sep 2025' },
  { id: 'PT003', matkul: 'Pemrograman Mobile', pertemuanKe: 3, topik: 'State & Hooks Dasar', tanggal: '18 Sep 2025' },
  { id: 'PT004', matkul: 'Pemrograman Mobile', pertemuanKe: 4, topik: 'Handling Lists & Data Rendering', tanggal: '25 Sep 2025' },

  // Basis Data Lanjut
  { id: 'PT005', matkul: 'Basis Data Lanjut', pertemuanKe: 1, topik: 'Review SQL Dasar', tanggal: '5 Sep 2025' },
  { id: 'PT006', matkul: 'Basis Data Lanjut', pertemuanKe: 2, topik: 'Normalisasi Basis Data', tanggal: '12 Sep 2025' },
  { id: 'PT007', matkul: 'Basis Data Lanjut', pertemuanKe: 3, topik: 'Transaksi & Concurrency Control', tanggal: '19 Sep 2025' },
  { id: 'PT008', matkul: 'Basis Data Lanjut', pertemuanKe: 4, topik: 'Query Optimization', tanggal: '26 Sep 2025' },

  // Kecerdasan Buatan
  { id: 'PT009', matkul: 'Kecerdasan Buatan', pertemuanKe: 1, topik: 'Intro AI & Machine Learning', tanggal: '6 Sep 2025' },
  { id: 'PT010', matkul: 'Kecerdasan Buatan', pertemuanKe: 2, topik: 'Algoritma Pencarian', tanggal: '13 Sep 2025' },
  { id: 'PT011', matkul: 'Kecerdasan Buatan', pertemuanKe: 3, topik: 'Supervised Learning', tanggal: '20 Sep 2025' },
  { id: 'PT012', matkul: 'Kecerdasan Buatan', pertemuanKe: 4, topik: 'Neural Network Dasar', tanggal: '27 Sep 2025' },

  // Jaringan Komputer
  { id: 'PT013', matkul: 'Jaringan Komputer', pertemuanKe: 1, topik: 'Konsep Dasar Jaringan', tanggal: '5 Sep 2025' },
  { id: 'PT014', matkul: 'Jaringan Komputer', pertemuanKe: 2, topik: 'Model OSI & TCP/IP', tanggal: '12 Sep 2025' },
  { id: 'PT015', matkul: 'Jaringan Komputer', pertemuanKe: 3, topik: 'Routing & Switching', tanggal: '19 Sep 2025' },
  { id: 'PT016', matkul: 'Jaringan Komputer', pertemuanKe: 4, topik: 'Praktikum Konfigurasi Router', tanggal: '26 Sep 2025' },

  // Rekayasa Perangkat Lunak
  { id: 'PT017', matkul: 'Rekayasa Perangkat Lunak', pertemuanKe: 1, topik: 'Pengenalan SDLC', tanggal: '3 Sep 2025' },
  { id: 'PT018', matkul: 'Rekayasa Perangkat Lunak', pertemuanKe: 2, topik: 'Analisis Kebutuhan', tanggal: '10 Sep 2025' },
  { id: 'PT019', matkul: 'Rekayasa Perangkat Lunak', pertemuanKe: 3, topik: 'Perancangan Sistem (UML)', tanggal: '17 Sep 2025' },
  { id: 'PT020', matkul: 'Rekayasa Perangkat Lunak', pertemuanKe: 4, topik: 'Metodologi Agile & Scrum', tanggal: '24 Sep 2025' },
];

// -----------------------------------------------------------
// C. Data Jadwal Mingguan — dipakai di Halaman Jadwal per Hari
// (SectionList). Setiap section = 1 hari.
// -----------------------------------------------------------
export const weeklySchedule = [
  {
    hari: 'Senin',
    data: [
      { id: 'SN001', matkul: 'Pemrograman Mobile', ruangan: 'A201', jamMulai: '08.00', jamSelesai: '10.30' },
      { id: 'SN002', matkul: 'Kecerdasan Buatan', ruangan: 'B102', jamMulai: '13.00', jamSelesai: '15.30' },
    ],
  },
  {
    hari: 'Selasa',
    data: [
      { id: 'SL001', matkul: 'Basis Data Lanjut', ruangan: 'C301', jamMulai: '09.00', jamSelesai: '11.30' },
      { id: 'SL002', matkul: 'Jaringan Komputer', ruangan: 'Lab Jaringan', jamMulai: '13.00', jamSelesai: '14.40' },
    ],
  },
  {
    hari: 'Rabu',
    data: [
      { id: 'RB001', matkul: 'Rekayasa Perangkat Lunak', ruangan: 'A301', jamMulai: '10.00', jamSelesai: '12.30' },
    ],
  },
  {
    hari: 'Kamis',
    data: [
      { id: 'KM001', matkul: 'Pemrograman Mobile', ruangan: 'A201', jamMulai: '08.00', jamSelesai: '10.30' },
    ],
  },
  {
    hari: 'Jumat',
    data: [
      { id: 'JM001', matkul: 'Kecerdasan Buatan', ruangan: 'B102', jamMulai: '09.00', jamSelesai: '11.30' },
    ],
  },
];
