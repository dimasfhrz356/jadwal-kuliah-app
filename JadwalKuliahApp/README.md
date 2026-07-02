# Sistem Jadwal Kuliah — React Native (Expo)

Tugas Praktikum Pemrograman Mobile: **Handling Lists & Data Rendering**.
Aplikasi menampilkan jadwal kuliah mahasiswa menggunakan tiga teknik
rendering list: `.map()`, `FlatList`, dan `SectionList`, seluruhnya
berdasarkan data statis (hardcode).

## Struktur Proyek

```
JadwalKuliahApp/
├── App.js                       # Entry point + navigasi antar halaman
├── data/
│   └── scheduleData.js          # Seluruh data statis (courses, meetings, weeklySchedule)
├── screens/
│   ├── SummaryScreen.js         # Halaman A — Ringkasan Matkul (.map())
│   ├── MeetingListScreen.js     # Halaman B — Daftar Pertemuan (FlatList)
│   └── WeeklyScheduleScreen.js  # Halaman C — Jadwal per Hari (SectionList)
├── app.json
├── babel.config.js
└── package.json
```

## Pemetaan ke Ketentuan Tugas

| Ketentuan | Implementasi |
|---|---|
| A. Ringkasan Matkul pakai `.map()` | `screens/SummaryScreen.js`, key unik = `course.id` |
| Menampilkan nama, kode, SKS, dosen | ✅ ditampilkan pada tiap card |
| B. Daftar Pertemuan pakai `FlatList` (≥10 item) | `screens/MeetingListScreen.js`, 20 item pertemuan |
| `keyExtractor` | `(item) => item.id` |
| `ItemSeparatorComponent` | komponen `Separator` |
| `ListHeaderComponent` | komponen `ListHeader` (judul + total pertemuan) |
| `ListEmptyComponent` | komponen `ListEmpty` (tampil bila `DATA_PERTEMUAN` kosong) |
| C. Jadwal per Hari pakai `SectionList` | `screens/WeeklyScheduleScreen.js` |
| Menampilkan matkul, ruangan, jam mulai–selesai | ✅ ditampilkan pada tiap card |
| Header seksi bergaya berbeda | `sectionHeader` — latar ungu solid, teks putih kapital |
| Data statis (hardcode) | Seluruh data ada di `data/scheduleData.js`, tidak ada fetch API |

## Cara Menjalankan

1. Pastikan Node.js dan npm sudah terpasang.
2. Install dependency:
   ```bash
   npm install
   ```
3. Jalankan project:
   ```bash
   npx expo start
   ```
4. Scan QR code dengan aplikasi **Expo Go** (Android/iOS), atau tekan
   `a` untuk membuka di Android emulator / `i` untuk iOS simulator.

## Cara Menguji `ListEmptyComponent`

Buka `screens/MeetingListScreen.js`, ubah baris:

```js
const DATA_PERTEMUAN = meetings;
```

menjadi:

```js
const DATA_PERTEMUAN = [];
```

lalu simpan — tampilan kosong ("Belum ada data pertemuan") akan muncul.

## Navigasi

Navigasi antar halaman menggunakan `@react-navigation/native-stack`:

- **Ringkasan Matkul** (halaman awal) → tombol menuju **Daftar Pertemuan**
  dan **Jadwal per Hari**.
- Header di setiap halaman menampilkan tombol kembali otomatis dari
  React Navigation.
