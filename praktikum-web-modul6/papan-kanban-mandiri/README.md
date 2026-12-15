<div align="center">

# Papan Kanban Tugas Mandiri

Aplikasi manajemen tugas praktikum berbasis **React + Vite** dengan pendekatan **Spec-Driven Vibe Coding** (`PRD.md` & `RULES.md`), alur kerja profesional **GitHub** (*Feature Branch*, *Pull Request*, `git pull`, & *Merge Conflict Resolution*), serta **Continuous Deployment** otomatis ke **Vercel**.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://papan-kanban-mandiri-gamma.vercel.app)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)

**[Buka Aplikasi Live (Vercel)](https://papan-kanban-mandiri-gamma.vercel.app)**

</div>

---

## Fitur Utama

- **Tambah Tugas Berprioritas (`TaskForm.jsx`)**
  - Input judul tugas wajib diisi dengan validasi maksimal **60 karakter**.
  - Pilihan tingkat prioritas: `Rendah`, `Sedang`, dan `Tinggi`.
  - Tombol submit otomatis nonaktif jika input tidak valid.
- **Daftar & Filter Tugas (`TaskList.jsx`)**
  - Filter status lokal: **Semua**, **Aktif**, dan **Selesai**.
  - Ringkasan progres jumlah tugas selesai dari total tugas.
  - Badge warna prioritas (`Tinggi` merah, `Sedang` kuning, `Rendah` hijau).
  - Tandai tugas selesai/belum selesai dan hapus tugas.
- **Persistensi Data Otomatis**
  - Seluruh data tugas tersimpan otomatis di `localStorage` browser dengan kunci `kanban-mandiri-tasks`.

---

## Struktur Proyek

```text
papan-kanban-mandiri/
├── PRD.md                    # Kontrak spesifikasi fitur & skema data JSON
├── RULES.md                  # Aturan teknis & pagar pembatas AI
├── index.html
├── package.json
└── src/
    ├── App.css               # Gaya modern, estetik & animasi
    ├── App.jsx               # Komponen induk & manajemen state tasks
    ├── main.jsx
    └── components/
        ├── TaskForm.jsx      # Formulir tambah tugas (Iterasi 1)
        └── TaskList.jsx      # Daftar & filter tugas (Iterasi 2)
```

---

## Menjalankan Secara Lokal

1. **Clone repositori:**
   ```bash
   git clone https://github.com/bilker29/papan-kanban-mandiri.git
   cd papan-kanban-mandiri
   ```
2. **Instalasi dependensi:**
   ```bash
   npm install
   ```
3. **Jalankan server pengembangan:**
   ```bash
   npm run dev
   ```
4. **Build produksi:**
   ```bash
   npm run build
   ```
