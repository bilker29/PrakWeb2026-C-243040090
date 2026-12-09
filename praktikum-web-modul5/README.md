# TaskFlow Mahasiswa — Praktikum Web Modul 5

Aplikasi web **Manajemen Tugas Mahasiswa (To-Do List)** modern berbasis **Next.js App Router**, **Prisma ORM**, dan **Supabase (PostgreSQL)** yang dibangun untuk memenuhi Tugas Terstruktur **Modul 5: Integrasi Database (ORM & CRUD)**.

---

## Fitur Utama

- **Siklus CRUD Lengkap (Server Actions)**:
  - **Create**: Menambahkan tugas baru (Judul, Mata Kuliah, Prioritas, Tenggat Waktu).
  - **Read**: Menampilkan daftar tugas secara real-time dari Supabase PostgreSQL.
  - **Update**: Mengedit detail tugas melalui modal interaktif serta toggle status selesai/belum selesai.
  - **Delete**: Menghapus tugas secara permanen dari database.
- **Pencarian Kata Kunci (`contains`)**: Mencari tugas berdasarkan judul atau nama mata kuliah menggunakan operator `contains` (case-insensitive) pada Prisma `findMany`.
- **Statistik & Progress Bar**: Ringkasan jumlah total tugas, tugas aktif, dan persentase penyelesaian secara dinamis.
- **Antarmuka Modern & Animasi**: Desain *dark-slate* responsif dengan animasi transisi halus, *staggered card entrance*, modal interaktif, dan notifikasi *toast*.

---

## Teknologi yang Digunakan

| Teknologi | Peran |
| :--- | :--- |
| **Next.js (App Router)** | Framework full-stack React & Server Actions |
| **TypeScript** | Type-safety pada komponen dan query database |
| **Prisma ORM v6** | Object-Relational Mapping & sinkronisasi skema |
| **Supabase (PostgreSQL)** | Database relasional berbasis cloud |
| **Tailwind CSS** | Styling antarmuka modern & responsif |
| **Lucide React** | Ikonografi antarmuka |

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

### 1. Siapkan Database di Supabase
1. Buka [https://supabase.com](https://supabase.com) dan buat proyek baru (misal: `praktikum-modul5`).
2. Masuk ke **Project Settings → Database → Connection string (URI)**.
3. Salin dua jenis *connection string*:
   - **Transaction Pooler (Port `6543`)** dengan parameter `?pgbouncer=true` untuk `DATABASE_URL`.
   - **Direct Connection (Port `5432`)** tanpa parameter `pgbouncer` untuk `DIRECT_URL`.

### 2. Konfigurasi File `.env`
Salin atau edit file `.env` pada folder utama proyek (pastikan file `.env` tidak ikut terunggah ke GitHub):

```env
DATABASE_URL="postgresql://postgres.[PROJECT-REF]:[PASSWORD]@aws-0-ap-southeast-1.pooler.supabase.com:6543/postgres?pgbouncer=true"
DIRECT_URL="postgresql://postgres.[PROJECT-REF]:[PASSWORD]@aws-0-ap-southeast-1.pooler.supabase.com:5432/postgres"
```

### 3. Sinkronisasi Skema ke Supabase
Jalankan perintah berikut di terminal untuk membuat tabel `Task` di Supabase:

```bash
npx prisma db push
```

### 4. Jalankan Server Pengembangan
```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser untuk mulai menggunakan aplikasi.

---

## Troubleshooting Umum

- **`Authentication failed against database server`**: Periksa kembali kata sandi di `.env` dan pastikan tanda kurung siku `[PASSWORD]` sudah dihapus.
- **`npx prisma db push` macet / timeout**: Pastikan `DIRECT_URL` menggunakan port `5432` tanpa `?pgbouncer=true`.
- **Data tidak langsung berubah setelah CRUD**: Pastikan `revalidatePath("/")` dipanggil di akhir setiap Server Action pada `src/app/actions.ts`.
