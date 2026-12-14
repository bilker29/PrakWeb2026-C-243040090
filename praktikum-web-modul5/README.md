# TaskFlow Mahasiswa — Praktikum Web Modul 5

![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)
![Prisma](https://img.shields.io/badge/Prisma_ORM-6-2D3748?style=flat-square&logo=prisma)
![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL-3ECF8E?style=flat-square&logo=supabase)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?style=flat-square&logo=tailwind-css)

Aplikasi web **Manajemen Tugas Mahasiswa (To-Do List)** modern berbasis **Next.js App Router**, **Prisma ORM**, dan **Supabase (PostgreSQL)** yang dibangun untuk memenuhi Tugas Terstruktur **Modul 5: Integrasi Database (ORM & CRUD)** — Program Studi Teknik Informatika, Universitas Pasundan.

---

## Fitur Utama

- **Siklus CRUD Lengkap (Server Actions)**:
  - **Create**: Menambahkan tugas baru (Judul, Mata Kuliah, Prioritas, Tenggat Waktu).
  - **Read**: Menampilkan daftar tugas secara *real-time* dari Supabase PostgreSQL.
  - **Update**: Mengedit detail tugas melalui modal interaktif serta *toggle* status selesai/belum selesai.
  - **Delete**: Menghapus tugas secara permanen dari database.
- **Pencarian Kata Kunci (`contains`)**: Mencari tugas berdasarkan judul atau nama mata kuliah menggunakan operator `contains` (*case-insensitive*) pada `prisma.task.findMany()`.
- **Statistik & Progress Bar**: Ringkasan jumlah total tugas, tugas aktif, dan persentase penyelesaian secara dinamis.
- **Antarmuka Modern & Animasi**: Desain *dark-slate* responsif dengan animasi transisi halus, *staggered card entrance*, modal interaktif, dan notifikasi *toast*.

---

## Struktur Folder Proyek

```text
praktikum-web-modul5/
├── .env                    # Kredensial database Supabase (diabaikan Git)
├── .env.example            # Template konfigurasi environment variables
├── prisma/
│   └── schema.prisma       # Definisi model tabel Task & koneksi PostgreSQL
└── src/
    ├── lib/
    │   └── prisma.ts       # Singleton Prisma Client
    ├── components/
    │   └── TaskDashboard.tsx # Antarmuka interaktif & animasi UI
    └── app/
        ├── actions.ts      # Server Actions (CRUD & pencarian contains)
        ├── globals.css     # Animasi CSS & konfigurasi Tailwind
        ├── layout.tsx      # Root layout & metadata aplikasi
        └── page.tsx        # Server Component utama
```

---

## Struktur Skema Database (`prisma/schema.prisma`)

Model `Task` menggunakan **4 tipe data berbeda** (`Int`, `String`, `Boolean`, `DateTime`):

```prisma
model Task {
  id          Int      @id @default(autoincrement())
  title       String
  course      String
  priority    String   @default("Medium")
  isCompleted Boolean  @default(false)
  dueDate     DateTime
  createdAt   DateTime @default(now())
}
```

---

## Panduan Instalasi & Menjalankan Proyek

### 1. Clone Repositori & Install Dependensi
```bash
npm install
```

### 2. Siapkan Database di Supabase
1. Buka [https://supabase.com](https://supabase.com) dan buat proyek baru.
2. Klik tombol **Connect** (atau masuk ke **Project Settings → Database → Connection string → URI**).
3. Salin dua jenis *connection string*:
   - **Transaction Pooler (Port `6543`)** dengan parameter `?pgbouncer=true` untuk `DATABASE_URL`.
   - **Session Pooler / Direct Connection (Port `5432`)** tanpa parameter `pgbouncer` untuk `DIRECT_URL`.

### 3. Konfigurasi File `.env`
Buat file `.env` di folder utama proyek (berdasarkan `.env.example`):

```env
DATABASE_URL="postgresql://postgres.[PROJECT-REF]:[PASSWORD]@[HOST-POOLER]:6543/postgres?pgbouncer=true"
DIRECT_URL="postgresql://postgres.[PROJECT-REF]:[PASSWORD]@[HOST-POOLER]:5432/postgres"
```

> **Catatan**: Jika password database mengandung karakter spesial (misal `#` atau `@`), lakukan *percent-encoding* pada URL (contoh: `#` menjadi `%23`, `@` menjadi `%40`).

### 4. Sinkronisasi Skema ke Supabase
```bash
npx prisma db push
```

### 5. Jalankan Server Pengembangan
```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser untuk mulai menggunakan aplikasi.

---

## Troubleshooting Umum

| Masalah | Penyebab | Solusi |
| :--- | :--- | :--- |
| `P1013: invalid port number` | Tanda `[ ]` belum dihapus atau ada karakter spesial (`#`, `@`) di password | Hapus `[ ]` dan encode karakter spesial (`#` → `%23`) |
| `ENOTFOUND tenant/user not found` | Host pooler tidak sesuai dengan proyek Supabase | Salin host persis dari menu **Connect** di dasbor Supabase |
| `npx prisma db push` macet | `DIRECT_URL` memakai port `6543` atau `?pgbouncer=true` | Gunakan port `5432` tanpa `?pgbouncer=true` pada `DIRECT_URL` |
| Data tidak langsung berubah | `revalidatePath("/")` belum dipanggil | Pastikan `revalidatePath("/")` ada di akhir setiap Server Action |
