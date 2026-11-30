# Laporan Singkat — Tugas Terstruktur Modul 3
**Praktikum Pemrograman Web — Pengenalan Next.js 16 & App Router**

Nama : Rezky
NPM  : ...........
Kelas: ...........
Proyek: Direktori UKM Kampus

## 1. Deskripsi Proyek
Direktori UKM Kampus adalah aplikasi web untuk menampilkan daftar Unit Kegiatan Mahasiswa
beserta jadwal, lokasi, dan kegiatan rutinnya. Aplikasi dibuat dengan Next.js 16 (App Router),
React, dan Tailwind CSS dengan data lokal (`data/ukm.js`).

## 2. Struktur Folder
| File / Folder | Fungsi |
|---|---|
| `app/layout.js` | Root Layout: Navbar + footer untuk semua halaman |
| `app/page.js` | Halaman statis 1: Beranda (`/`) |
| `app/tentang/page.js` | Halaman statis 2: Tentang (`/tentang`) |
| `app/kontak/page.js` | Halaman statis 3: Kontak (`/kontak`) |
| `app/ukm/layout.js` | Nested Layout: banner info pendaftaran khusus `/ukm` |
| `app/ukm/page.js` | Daftar UKM (`/ukm`) |
| `app/ukm/[id]/page.js` | Dynamic Route detail UKM (`/ukm/robotik`, dst.) |
| `app/not-found.js` | Halaman 404 custom |
| `components/Navbar.jsx` | Client Component: Active Link dengan `usePathname()` |
| `components/TombolGabung.jsx` | Client Component: `useState` + `onClick` |
| `data/ukm.js` | Data UKM lokal |

## 3. Pemenuhan Syarat Tugas
| Syarat | Implementasi |
|---|---|
| Root Layout + Active Link (`usePathname`) | `app/layout.js` memasang `Navbar`; menu aktif ditandai warna berbeda |
| Minimal 3 halaman statis | Beranda, Tentang, Kontak |
| 1 Nested Layout | `app/ukm/layout.js` (banner muncul di `/ukm` dan `/ukm/[id]`, tidak di halaman lain) |
| 1 Dynamic Route `[id]/page.js` (`await params`) | `app/ukm/[id]/page.js` — `const { id } = await params;` + `notFound()` jika id tidak ada |
| `not-found.js` | `app/not-found.js` |
| Minimal 1 Client Component | `Navbar.jsx` dan `TombolGabung.jsx` (`'use client'`) |

## 4. Analisis (isi dengan bahasa sendiri)
1. **Server vs Client Component:** semua halaman di `app/` adalah Server Component (default).
   `'use client'` hanya dipasang pada `Navbar` (butuh `usePathname`) dan `TombolGabung`
   (butuh `useState` dan `onClick`). Alasan: ........
2. **Mengapa nested layout:** banner pendaftaran hanya relevan untuk bagian `/ukm`, sehingga
   tidak perlu diulang di tiap halaman. Alasan: ........
3. **Mengapa `await params`:** di Next.js 16, `params` berupa Promise sehingga harus di-`await`
   agar `id` terbaca. Jika tidak: ........
4. **Kendala yang dialami & solusinya:** ........

## 5. Screenshot
Tempel screenshot berikut beserta keterangan singkat:
1. Beranda (`/`) — menu "Beranda" aktif
2. Daftar UKM (`/ukm`) — banner nested layout terlihat
3. Detail UKM (`/ukm/robotik`) — sebelum klik tombol gabung
4. Detail UKM — sesudah klik tombol gabung (tombol hijau, jumlah anggota bertambah)
5. Tentang (`/tentang`)
6. Kontak (`/kontak`)
7. Halaman 404 (`/ukm/tidak-ada`)

## 6. Kesimpulan
........
