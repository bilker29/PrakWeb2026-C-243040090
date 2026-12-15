<div align="center">

# 🌐 Praktikum Pemrograman Web 2026
### Repositori Resmi Tugas & Praktikum Laboratorium Informatika

[![Next.js](https://img.shields.io/badge/Next.js-16.x-black?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.x-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Prisma](https://img.shields.io/badge/Prisma-6.x-2D3748?style=for-the-badge&logo=prisma&logoColor=white)](https://www.prisma.io/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-8.x-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![GitHub](https://img.shields.io/badge/GitHub-bilker29-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/bilker29)

<br/>

| Parameter | Keterangan |
| :--- | :--- |
| **Nama Praktikan** | **Billy Wicaksono** |
| **NPM** | **243040090** |
| **Kelas** | **C** |
| **Program Studi** | Teknik Informatika - Universitas Pasundan (UNPAS) |
| **Dosen Pengampu** | R. Sandhika Galih Amalga, ST., MT. |
| **Status Akademik** | Mahasiswa Aktif |

</div>

---

## 📌 Daftar Isi
- [Tentang Repositori](#-tentang-repositori)
- [Modul 1: Fondasi Pengembangan Frontend (React JS & Vite)](#-modul-1-fondasi-pengembangan-frontend-react-js--vite)
- [Modul 2: State Management & Komponen Interaktif](#-modul-2-state-management--komponen-interaktif)
- [Modul 3: Pengenalan Next.js 16 & App Router](#-modul-3-pengenalan-nextjs-16--app-router)
- [Modul 4: Data Fetching & Route Handlers (API)](#-modul-4-data-fetching--route-handlers-api)
  - [1. Praktikum Lab & Latihan In-Lab (KopiKampus)](#1-praktikum-lab--latihan-in-lab-kopikampus)
  - [2. Tugas Terstruktur (Inventaris Perlengkapan UKM UNPAS)](#2-tugas-terstruktur-inventaris-perlengkapan-ukm-unpas)
  - [3. Evaluasi & Kepatuhan Rubrik Modul 4](#3-evaluasi--kepatuhan-rubrik-modul-4)
- [Modul 5: Integrasi Database (ORM & CRUD)](#-modul-5-integrasi-database-orm--crud)
- [Modul 6: Spec-Driven Vibe Coding & GitHub Workflow](#-modul-6-spec-driven-vibe-coding--github-workflow)
- [Daftar Rencana Studi (KRS 2026 Ganjil)](#-daftar-rencana-studi-krs-2026-ganjil)
- [Struktur Hierarki Direktori](#-struktur-hierarki-direktori)
- [Panduan Menjalankan Aplikasi Secara Lokal](#-panduan-menjalankan-aplikasi-secara-lokal)
- [Rubrik Evaluasi & Kriteria Kualitas](#-rubrik-evaluasi--kriteria-kualitas)

---

## 📖 Tentang Repositori
Repositori ini dikelola untuk mendokumentasikan seluruh implementasi teknis, tugas mandiri, serta tugas terstruktur mata kuliah **Praktikum Pemrograman Web**. Seluruh arsitektur dibangun menggunakan standar industri modern berbasis **Component-Based Architecture**, aturan sintaksis deklaratif JSX, manajemen state reaktif melalui React Hooks, arsitektur fullstack **Next.js 16 App Router**, hingga integrasi **REST API Route Handlers & Data Fetching**.

---

## 🚀 Modul 1: Fondasi Pengembangan Frontend (React JS & Vite)
Direktori kerja modul: [`praktikum-web-modul1/`](./praktikum-web-modul1/)

- **Latihan Mandiri 1 (`BadgeSkill.jsx`)**: Komponen lencana keahlian modular dengan pewarnaan dinamis berdasarkan level (`Mahir`, `Menengah`, `Pemula`).
- **Pemisahan Modul Komponen 2 (`ItemMatkul.jsx`)**: Pemisahan logika baris mata kuliah berprinsip *Single Responsibility* dengan *spread props* `<ItemMatkul key={...} {...props} />`.
- **Tugas Terstruktur 3 (`KartuProyek.jsx`)**: Showcase 4 proyek portofolio nyata praktikan di GitHub (@bilker29) lengkap dengan ringkasan deskripsi, tagar teknologi, dan tautan repositori.

---

## ⚡ Modul 2: State Management & Komponen Interaktif
Direktori kerja modul: [`praktikum-web-modul2/`](./praktikum-web-modul2/)

- **Eksperimen State (`Penghitung.jsx`)**: Reaktivitas state angka melalui tombol penambah, pengurang, dan reset.
- **Aplikasi Daftar Tugas**: Input terkontrol (*Controlled Components*), penandaan tugas selesai, filter kategori (*Semua*, *Aktif*, *Selesai*), progress bar penyelesaian, dan integrasi `useEffect` untuk judul tab serta persistensi `localStorage`.
- **Catatan Keuangan Mini (`CatatanKeuangan.jsx`)**: Dashboard kalkulasi saldo pemasukan/pengeluaran otomatis terhubung dengan `localStorage`.
- **Multi-Page Entry Points**: Konfigurasi multi-entry Vite (`index.html`, `HelloWorld.html`, `keuangan.html`).

---

## 🌐 Modul 3: Pengenalan Next.js 16 & App Router
Direktori kerja modul: [`praktikum-web-modul3/`](./praktikum-web-modul3/)

Seluruh materi praktikum laboratorium (**BacaKampus**) dan **Tugas Terstruktur (Direktori UKM Kampus UNPAS)** terintegrasi dalam satu aplikasi Next.js 16:
- **Root Layout & Active Navigation (`Navbar.jsx`)**: Menggunakan `<Link>` dan `usePathname()` untuk 6 halaman utama (`/`, `/buku`, `/ukm`, `/panduan`, `/tentang`, `/kontak`).
- **Katalog Perpustakaan Mini (Latihan 1 & 2)**: Halaman `/kontak`, Nested Layout `/buku/layout.js`, `FilterBuku.jsx` terhubung ke 13 buku referensi untuk 10 matkul KRS, serta Dynamic Route `/buku/[id]` (`await params` + `notFound()`).
- **Direktori UKM Kampus (Tugas Terstruktur)**: Nested Layout `/ukm/layout.js`, live search & filter (`FilterUKM.jsx`) untuk 10 UKM/Ormawa UNPAS, Dynamic Route `/ukm/[id]`, halaman `/panduan`, dan halaman `not-found.js`.

---

## 🔌 Modul 4: Data Fetching & Route Handlers (API)
Direktori kerja modul: [`praktikum-web-modul4/`](./praktikum-web-modul4/)

Pada Modul 4, seluruh materi praktikum laboratorium (**KopiKampus** + Latihan 1 & 2) serta **Tugas Terstruktur (UKM GearHub UNPAS — Inventaris Perlengkapan UKM)** disatukan rapi dalam satu proyek **Next.js 16** terpadu.

### 1. Praktikum Lab & Latihan In-Lab (KopiKampus)
- **Manajemen Menu KopiKampus (`/`)**: Terhubung dengan `app/api/menu` & `app/api/menu/[id]` (`lib/menuStore.js`). Mendukung tambah menu (`POST` + validasi `400`), pencarian `?cari=` & filter `?kategori=`, toggle ketersediaan (`PATCH`), hapus (`DELETE`), serta **[Latihan 1]** fitur edit harga inline (`PATCH /api/menu/[id]`).
- **Inspirasi Resep Kafe (`/inspirasi` & `/inspirasi/[id]`)**: Server Component yang mengambil data dari API publik `dummyjson.com/recipes` dengan `<Suspense>`, `loading.js`, `error.js`, serta **[Latihan 2]** halaman detail resep dinamis (`await params`) lengkap dengan daftar bahan (`ingredients`) dan validasi `notFound()`.

### 2. Tugas Terstruktur (Inventaris Perlengkapan UKM UNPAS)
- **Dashboard Inventaris UKM (`/inventaris`)**: Antarmuka Client Component (`InventarisClient.js`) dengan ringkasan KPI aset/unit, form tambah barang (`POST /api/inventaris`), multi-filter pencarian (kata kunci, kategori, nama UKM), edit inline jumlah/kondisi/lokasi (`PATCH`), toggle pinjam/kembalikan, hapus (`DELETE`), dan **Monitor Aktivitas Route Handler Real-Time**.
- **Referensi Pengadaan API Publik (`/pengadaan` & `/pengadaan/[id]`)**: Server Component yang menerapkan **Parallel Fetching (`Promise.all`)** dari dua kategori pada `dummyjson.com/products`, lengkap dengan `loading.js`, `error.js`, `not-found.js`, serta tombol **`+ Tambah ke Inventaris UKM`** (`AjukanInventarisButton.js`) yang langsung memanggil `POST /api/inventaris`.
- **Panduan Uji Endpoint (`/panduan-api`) & Koleksi Postman**: Menyediakan tabel skenario uji interaktif sekaligus file koleksi siap impor [`postman-collection-modul4.json`](./praktikum-web-modul4/postman-collection-modul4.json) untuk menguji seluruh metode CRUD dan kasus error (`400`/`404`).

### 3. Evaluasi & Kepatuhan Rubrik Modul 4
- **Konsumsi API Publik (Sangat Baik)**: Seluruh halaman API publik (`/inspirasi`, `/inspirasi/[id]`, `/pengadaan`, `/pengadaan/[id]`) berjalan dengan `async/await`, `cache: 'no-store'`, `loading.js`, `error.js`, `notFound()`, dan `Promise.all` tanpa galat.
- **Route Handlers & Validasi (Sangat Baik)**: Seluruh endpoint (`/api/menu` dan `/api/inventaris` beserta `[id]`) menerapkan `await params`, validasi input (`400 Bad Request`), pengecekan ID (`404 Not Found`), dan respon `NextResponse.json()` terstandar.
- **Integrasi Frontend & Uji Postman (Sangat Baik)**: Antarmuka interaktif bebas error konsol dan seluruh skenario sukses maupun error terdokumentasi untuk pengujian Postman.

---

## 🗄️ Modul 5: Integrasi Database (ORM & CRUD)
Direktori kerja modul: [`praktikum-web-modul5/`](./praktikum-web-modul5/)

Aplikasi **TaskFlow Mahasiswa** berbasis **Next.js 16 (App Router)**, **TypeScript**, **Prisma ORM v6**, dan **Supabase (PostgreSQL)** untuk manajemen tugas mahasiswa secara persisten di database cloud:
- **Skema Database (`prisma/schema.prisma`)**: Model `Task` dengan 4 tipe data (`Int`, `String`, `Boolean`, `DateTime`) yang disinkronkan ke PostgreSQL Supabase via `npx prisma db push`.
- **Siklus CRUD Lengkap via Server Actions (`src/app/actions.ts`)**:
  - **Create**: Tambah tugas baru (Judul, Mata Kuliah, Prioritas, Tenggat Waktu).
  - **Read & Search**: Menampilkan daftar tugas real-time dan pencarian kata kunci menggunakan operator `contains` (case-insensitive) pada Prisma `findMany`.
  - **Update**: Edit detail tugas melalui modal interaktif serta toggle status selesai/belum selesai.
  - **Delete**: Menghapus tugas permanen dari database disertai `revalidatePath("/")`.
- **Antarmuka & Statistik**: Ringkasan total tugas, tugas aktif, progress bar persentase penyelesaian dinamis, dan notifikasi toast.

---

## 📋 Modul 6: Spec-Driven Vibe Coding & GitHub Workflow
Direktori kerja modul: [`praktikum-web-modul6/papan-kanban-mandiri/`](./praktikum-web-modul6/papan-kanban-mandiri/)

Aplikasi **Papan Kanban Tugas Mandiri** berbasis **React 19** dan **Vite 8** yang dikembangkan menggunakan pendekatan **Spec-Driven Vibe Coding** (`PRD.md` & `RULES.md`), alur kerja kolaborasi **GitHub** (Feature Branch, Pull Request, & Merge Conflict Resolution), serta **Continuous Deployment** ke Vercel:
- **Tambah Tugas Berprioritas (`TaskForm.jsx`)**: Input judul tugas (maks. 60 karakter) dengan pilihan prioritas `Rendah`, `Sedang`, dan `Tinggi`.
- **Penyimpanan Otomatis**: Data tersimpan secara persisten di `localStorage` browser (`kanban-mandiri-tasks`).
- **Standar Kualitas**: Menggunakan `oxlint` untuk analisis statis kode.

---

## 📅 Daftar Rencana Studi (KRS 2026 Ganjil)
Data terverifikasi sesuai Kartu Rencana Studi (KRS) sistem SITU2 UNPAS:

| No | Kode | Nama Mata Kuliah | Kelas | SKS | Waktu & Ruangan |
| :-: | :--- | :--- | :-: | :-: | :--- |
| 1 | `IF21P1506` | Sistem Operasi Lanjut | A | 3 | Rabu, 13:00 - 15:30 @ SB405 - M |
| 2 | `IF21W0502` | Internet of Things | A | 2 | Kamis, 07:00 - 08:40 @ SB305 |
| 3 | `IF21W0503` | Intelegensia Buatan | C | 3 | Kamis, 09:40 - 12:10 @ SB401 |
| 4 | `IF21W0504` | Verifikasi dan Validasi Perangkat Lunak | A | 2 | Senin, 16:30 - 18:15 @ SB407 |
| 5 | `IF21W0505` | Perancangan Sistem | C | 3 | Rabu, 07:00 - 09:30 @ SB405 - M |
| 6 | `IF21W0506` | Praktikum Web | C | 2 | Selasa, 14:50 - 16:30 @ SB602 |
| 7 | `IF21W0507` | Praktikum Sistem Berorientasi Objek | C | 1 | Selasa, 13:00 - 14:40 @ SB603 |
| 8 | `IF21W0508` | Praktikum Pemrograman II | C | 2 | Senin, 13:00 - 14:40 @ SB601 |
| 9 | `IF21W0701` | Bahasa Inggris | C | 2 | Rabu, 16:30 - 18:05 @ SB109 |
| 10 | `IF21W0702` | Technopreneurship | A | 2 | Rabu, 10:40 - 12:20 @ SB410 |

> **Total Beban Studi: 22 SKS (10 Mata Kuliah)**

---

## 📂 Struktur Hierarki Direktori

```text
PrakWeb2026-C-243040090/
├── README.md                          # Dokumentasi utama repositori
├── .gitignore                         # Konfigurasi pengecualian Git root
│
├── praktikum-web-modul1/              # Proyek Modul 1 (Fondasi React, JSX, Props)
│   ├── README.md                      # Dokumentasi teknis Modul 1
│   ├── package.json                   # Manifes dependensi Modul 1
│   └── src/                           # Komponen React & pass foto praktikan
│
├── praktikum-web-modul2/              # Proyek Modul 2 (State, Hooks, Controlled Form)
│   ├── README.md                      # Dokumentasi teknis Modul 2
│   ├── package.json                   # Manifes dependensi Modul 2
│   └── src/                           # Daftar Tugas & Catatan Keuangan
│
├── praktikum-web-modul3/              # Proyek Modul 3 (Next.js 16 & App Router)
│   ├── README.md                      # Dokumentasi teknis Modul 3
│   ├── package.json                   # Manifes dependensi Next.js 16
│   ├── data/                          # buku.js & ukm.js
│   ├── components/                    # Navbar, FilterBuku, TombolSimpan, FilterUKM, TombolMinatUKM
│   └── app/                           # Halaman statis, /buku, /ukm, & dynamic routes
│
└── praktikum-web-modul4/              # Proyek Modul 4 (Data Fetching & Route Handlers API)
    ├── README.md                      # Dokumentasi teknis Modul 4
    ├── package.json                   # Manifes dependensi Next.js 16
    ├── next.config.mjs                # Konfigurasi Turbopack & cdn.dummyjson.com
    ├── postman-collection-modul4.json # Koleksi Postman siap impor (/api/menu & /api/inventaris)
    ├── lib/
    │   ├── menuStore.js               # Data store memori server KopiKampus
    │   └── inventarisStore.js         # [Tugas] Data store memori server Inventaris UKM
    └── app/
        ├── layout.js & not-found.js   # Root Layout & 404 kustom
        ├── page.js                    # Manajemen Menu KopiKampus (/)
        ├── components/                # NavbarKopi, KatalogMenuClient, InventarisClient, AjukanInventarisButton
        ├── inspirasi/                 # Fetch API publik DummyJSON Recipes + [id] detail [Latihan 2]
        ├── inventaris/                # [Tugas] Dashboard Inventaris UKM (/inventaris)
        ├── pengadaan/                 # [Tugas] Parallel Fetch API publik Products + [id] detail
        ├── panduan-api/               # Panduan pengujian endpoint Postman
        └── api/
            ├── menu/                  # CRUD Route Handlers KopiKampus (+ [id])
            └── inventaris/            # [Tugas] CRUD Route Handlers Inventaris UKM (+ [id])
│
└── praktikum-web-modul5/              # Proyek Modul 5 (Next.js 16 + TypeScript + Prisma + Supabase)
    ├── README.md                      # Dokumentasi teknis Modul 5
    ├── package.json                   # Manifes dependensi Prisma, Lucide, Next.js 16
    ├── prisma/
    │   └── schema.prisma              # Skema model Task PostgreSQL
    └── src/
        ├── lib/prisma.ts              # Singleton Prisma Client
        ├── components/                # Komponen UI TaskFlow (TypeScript)
        └── app/
            ├── actions.ts             # Server Actions CRUD & revalidatePath
            └── page.tsx               # Halaman utama TaskFlow Mahasiswa
│
└── praktikum-web-modul6/              # Proyek Modul 6 (Spec-Driven Vibe Coding & GitHub Workflow)
    └── papan-kanban-mandiri/          # Papan Kanban Tugas Mandiri (React 19 + Vite 8)
        ├── PRD.md                     # Product Requirements Document
        ├── RULES.md                   # Aturan & konvensi pengembangan
        ├── README.md                  # Dokumentasi teknis Modul 6
        ├── package.json               # Manifes dependensi & oxlint
        └── src/                       # Komponen UI Papan Kanban (TaskForm.jsx, App.jsx)
```

---

## 💻 Panduan Menjalankan Aplikasi Secara Lokal

### Prasyarat
- [Node.js](https://nodejs.org/) (versi LTS v20.9.0 atau yang lebih baru)
- npm (v10.x+)

### Menjalankan Proyek Modul 1, 2, & 6 (Vite):
```bash
cd praktikum-web-modul6/papan-kanban-mandiri   # atau praktikum-web-modul1 / praktikum-web-modul2
npm install
npm run dev
```
Akses: `http://localhost:5173/`

### Menjalankan Proyek Modul 3, 4, & 5 (Next.js 16):
```bash
cd praktikum-web-modul5   # atau praktikum-web-modul4 / praktikum-web-modul3
npm install
npm run dev
```
Akses: `http://localhost:3000/`

---

## 🏆 Rubrik Evaluasi & Kriteria Kualitas

Aplikasi pada repositori ini dirancang dan diuji untuk memenuhi kriteria **Skala Sangat Baik (85 - 100)**:
- **Modularitas & Single Responsibility**: Setiap modul komponen, data store, dan rute terpecah rapi sesuai peruntukan.
- **Kepatuhan Next.js 16**: Memanfaatkan Turbopack, App Router direktori, `await params`, `Promise.all`, Route Handlers CRUD, dan pemisahan Server/Client boundary yang disiplin.
- **Bebas Error & Warning**: Seluruh halaman terkompilasi bersih tanpa peringatan konsol peramban maupun linter (`npm run build` dan `npm run lint` sukses).

---
<div align="center">
  <sub>Praktikum Pemrograman Web © 2026 • Teknik Informatika • Universitas Pasundan</sub>
</div>
