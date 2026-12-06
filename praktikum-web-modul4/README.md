<div align="center">

# ☕ KopiKampus & 🏛️ UKM GearHub — Modul 4 Praktikum Web
### Data Fetching & Route Handlers (API) dengan Next.js 16 (App Router)

[![Next.js](https://img.shields.io/badge/Next.js-16.4-black?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.3-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)

| Parameter | Keterangan |
| :--- | :--- |
| **Nama Praktikan** | **Billy Wicaksono** |
| **NPM** | **243040090** |
| **Kelas** | **C** |
| **Program Studi** | Teknik Informatika — Universitas Pasundan (UNPAS) |
| **Dosen Pengampu** | R. Sandhika Galih Amalga, ST., MT. |

</div>

---

## 📖 Deskripsi Proyek
Proyek **Modul 4** ini menggabungkan seluruh kegiatan praktikum laboratorium (**KopiKampus** + Latihan 1 & 2) dan **Tugas Terstruktur** (**UKM GearHub UNPAS — Inventaris Perlengkapan UKM**) ke dalam satu aplikasi terpadu berbasis **Next.js 16 App Router**:

1. **Konsumsi API Publik Gratis di Server Component** (`/inspirasi`, `/inspirasi/[id]`, `/pengadaan`, dan `/pengadaan/[id]`):
   Mengambil data dari API publik [DummyJSON](https://dummyjson.com/) menggunakan `async/await`, `fetch(..., { cache: 'no-store' })`, **Parallel Fetching (`Promise.all`)**, batas `<Suspense>`, serta file konvensi `loading.js`, `error.js`, dan `not-found.js` (`notFound()`).
2. **Route Handlers (`route.js`) & Integrasi Client Component** (`/api/menu` & `/api/inventaris`):
   Operasi CRUD lengkap (`GET`, `POST`, `PATCH`, `DELETE`), membaca parameter rute dinamis dengan `await params`, validasi input (`400 Bad Request`), dan pengecekan ID (`404 Not Found`).

---

## ✨ Fitur & Pemenuhan Spesifikasi Modul 4

### Bagian A — Praktikum Lab & Latihan In-Lab (KopiKampus)
1. **Manajemen Menu KopiKampus (`/`) — Langkah 3, 4, 6 & Latihan 1**
   - **Data Store Server (`lib/menuStore.js`)**: Penyimpanan di memori server (`globalThis`) berisi 10 menu awal (*Palm Sugar Latte, Iced Long Black, Butter Croissant, Matcha Frappe*, dll.).
   - **KPI Ringkasan Stok**: Menampilkan jumlah **Total Menu**, **Tersedia**, dan **Habis** secara real-time.
   - **CRUD & Pencarian (`KatalogMenuClient.js`)**: Tambah menu (`POST /api/menu`), pencarian `?cari=` & filter kategori `?kategori=`, toggle status ketersediaan (`PATCH`), dan hapus menu (`DELETE`).
   - **[Latihan 1 In-Lab] Edit Harga Menu (`PATCH /api/menu/[id]`)**: Form edit harga inline pada kartu menu yang memanggil `PATCH /api/menu/[id]` dengan validasi harga $> 0$.
2. **Inspirasi Resep Kafe (`/inspirasi` & `/inspirasi/[id]`) — Langkah 2 & Latihan 2**
   - **Daftar Resep (`/inspirasi`)**: Server Component mengambil data resep dari `https://dummyjson.com/recipes`, dilengkapi `loading.js` (skeleton shimmer) dan `error.js` (tombol coba muat ulang).
   - **[Latihan 2 In-Lab] Detail Resep (`/inspirasi/[id]`)**: Server Component dinamis membaca `await params`, mengambil detail resep dari `https://dummyjson.com/recipes/[id]`, menampilkan **daftar bahan (`ingredients`)**, cara pembuatan, dan validasi `notFound()`.

### Bagian B — Tugas Terstruktur (UKM GearHub UNPAS — Inventaris Perlengkapan UKM)
1. **Dashboard Inventaris UKM (`/inventaris`) — `InventarisClient.js`**
   - **Data Store Server (`lib/inventarisStore.js`)**: Menyimpan daftar perlengkapan dari berbagai UKM UNPAS (*LPM Jumpa, Mapak Alam, LISMA, KSR PMI, BEM Unpas, KOM*, dll.).
   - **CRUD Terhubung ke `/api/inventaris`**: Tambah aset baru (`POST` + validasi `400`), multi-filter pencarian (`?cari=`, `?kategori=`, `?ukm=`), edit inline jumlah/kondisi/lokasi (`PATCH`), toggle pinjam/kembalikan (`PATCH`), hapus aset (`DELETE`), dan **Monitor Aktivitas Route Handler Real-Time**.
2. **Referensi Pengadaan API Publik (`/pengadaan` & `/pengadaan/[id]`)**
   - **Parallel Fetching (`Promise.all`)**: Mengambil 2 kategori sekaligus (`sports-accessories` & `mobile-accessories`) dari `dummyjson.com/products` di Server Component, lengkap dengan `loading.js` & `error.js`.
   - **Detail Produk & Integrasi Lokal (`/pengadaan/[id]`)**: Membaca `await params`, validasi `notFound()`, plus tombol **`+ Tambah ke Inventaris UKM`** (`AjukanInventarisButton.js`) yang mengirim request `POST /api/inventaris`.
3. **Panduan Uji Endpoint (`/panduan-api`)**
   - Halaman dokumentasi interaktif berisi seluruh skenario uji Postman untuk endpoint `/api/menu` maupun `/api/inventaris` (kasus sukses `200/201` dan galat `400/404`).

---

## 📂 Struktur Folder Proyek

```text
praktikum-web-modul4/
├── lib/
│   ├── menuStore.js                       # Data store server KopiKampus (globalThis)
│   └── inventarisStore.js                 # [Tugas] Data store server Inventaris UKM
├── app/
│   ├── globals.css                        # Konfigurasi Tailwind v4 & animasi CSS
│   ├── layout.js                          # Root Layout terpadu (Plus Jakarta Sans, JetBrains Mono)
│   ├── not-found.js                       # Halaman 404 kustom global
│   ├── page.js                            # Halaman Utama: Manajemen Menu KopiKampus (/)
│   ├── components/
│   │   ├── NavbarKopi.js                  # Navigasi terpadu + active link (Suspense-safe)
│   │   ├── KatalogMenuClient.js           # UI Client KopiKampus + Edit Harga [Latihan 1]
│   │   ├── InventarisClient.js            # [Tugas] UI Client Dashboard Inventaris UKM
│   │   └── AjukanInventarisButton.js      # [Tugas] Tombol tambah aset dari API publik
│   ├── inspirasi/
│   │   ├── page.js                        # Fetch API publik DummyJSON Recipes
│   │   ├── loading.js                     # Skeleton UI daftar resep
│   │   ├── error.js                       # Error Boundary ('use client')
│   │   └── [id]/
│   │       ├── page.js                    # [Latihan 2] Detail resep + ingredients + notFound()
│   │       ├── loading.js                 # Skeleton detail resep
│   │       ├── error.js                   # Error Boundary detail resep
│   │       └── not-found.js               # 404 khusus resep tidak ditemukan
│   ├── inventaris/
│   │   └── page.js                        # [Tugas] Halaman Dashboard Inventaris UKM (/inventaris)
│   ├── pengadaan/
│   │   ├── page.js                        # [Tugas] Parallel Fetch API DummyJSON Products
│   │   ├── loading.js                     # Skeleton katalog pengadaan
│   │   ├── error.js                       # Error Boundary pengadaan
│   │   └── [id]/
│   │       ├── page.js                    # [Tugas] Detail pengadaan + await params + notFound()
│   │       ├── loading.js                 # Skeleton detail pengadaan
│   │       ├── error.js                   # Error Boundary detail pengadaan
│   │       └── not-found.js               # 404 khusus barang tidak ditemukan
│   ├── panduan-api/
│   │   └── page.js                        # Panduan skenario uji Postman (/api/menu & /api/inventaris)
│   └── api/
│       ├── menu/
│       │   ├── route.js                   # GET (cari/filter) & POST (201/400)
│       │   └── [id]/route.js              # GET, PATCH (status/harga), DELETE (200/400/404)
│       └── inventaris/
│           ├── route.js                   # [Tugas] GET (multi-filter) & POST (201/400)
│           └── [id]/route.js              # [Tugas] GET, PATCH, DELETE (200/400/404)
├── postman-collection-modul4.json         # Koleksi Postman siap impor untuk seluruh endpoint
└── next.config.mjs                        # Konfigurasi Next.js 16 & remotePatterns cdn.dummyjson.com
```

---

## 🧪 Panduan Uji Endpoint di Postman

Anda dapat mengimpor berkas [`postman-collection-modul4.json`](./postman-collection-modul4.json) langsung ke **Postman Desktop** atau melihat panduan visualnya di halaman **`http://localhost:3000/panduan-api`**.

### A. Endpoint KopiKampus (`/api/menu`)
| No | Skenario Uji | Method & URL | Body JSON / Params | Status Diharapkan |
| :-: | :--- | :--- | :--- | :--- |
| 1 | Ambil semua menu | `GET http://localhost:3000/api/menu` | Kosong (`none`) | `200 OK` |
| 2 | Cari menu (`?cari=latte`) | `GET http://localhost:3000/api/menu?cari=latte` | Params: `cari = latte` | `200 OK` |
| 3 | Tambah menu baru | `POST http://localhost:3000/api/menu` | `{"nama":"Caramel Macchiato","kategori":"Kopi","harga":26000}` | `201 Created` |
| 4 | Validasi input kosong | `POST http://localhost:3000/api/menu` | `{"nama":"","harga":0}` | `400 Bad Request` |
| 5 | Ubah status & harga (Latihan 1) | `PATCH http://localhost:3000/api/menu/1` | `{"tersedia":false,"harga":24000}` | `200 OK` |
| 6 | Hapus & cek ID fiktif | `DELETE /api/menu/3` lalu `/api/menu/999` | Kosong (`none`) | ID 3: `200 OK`, ID 999: `404 Not Found` |

### B. Endpoint Inventaris UKM (`/api/inventaris`)
| No | Skenario Uji | Method & URL | Body JSON / Params | Status Diharapkan |
| :-: | :--- | :--- | :--- | :--- |
| 1 | Ambil semua inventaris | `GET http://localhost:3000/api/inventaris` | Kosong (`none`) | `200 OK` |
| 2 | Cari & filter kategori | `GET http://localhost:3000/api/inventaris?cari=kamera&kategori=Dokumentasi` | Params: `cari`, `kategori` | `200 OK` |
| 3 | Detail 1 aset (`await params`) | `GET http://localhost:3000/api/inventaris/1` | Kosong (`none`) | `200 OK` |
| 4 | Tambah barang valid | `POST http://localhost:3000/api/inventaris` | `{"nama":"Tripod Carbon Pro","ukm":"LPM Jumpa","kategori":"Dokumentasi","jumlah":2,"kondisi":"Baik"}` | `201 Created` |
| 5 | Validasi input kosong | `POST http://localhost:3000/api/inventaris` | `{"nama":"","ukm":"","kategori":"","jumlah":0}` | `400 Bad Request` |
| 6 | Ubah jumlah & status | `PATCH http://localhost:3000/api/inventaris/1` | `{"jumlah":5,"tersedia":false}` | `200 OK` |
| 7 | Hapus & cek ID fiktif | `DELETE /api/inventaris/6` lalu `/api/inventaris/999` | Kosong (`none`) | ID 6: `200 OK`, ID 999: `404 Not Found` |

---

## 💻 Cara Menjalankan Secara Lokal

```bash
# Masuk ke direktori project
cd praktikum-web-modul4

# Instal dependensi (jika belum)
npm install

# Jalankan server development
npm run dev
```
Akses aplikasi melalui browser:
- **KopiKampus (Utama):** `http://localhost:3000/`
- **Inspirasi Resep (API Publik):** `http://localhost:3000/inspirasi`
- **Inventaris UKM (Tugas Terstruktur):** `http://localhost:3000/inventaris`
- **Pengadaan UKM (Parallel Fetch API):** `http://localhost:3000/pengadaan`
- **Panduan Uji Postman:** `http://localhost:3000/panduan-api`

Untuk menguji linter dan build produksi:
```bash
npm run lint
npm run build
```
