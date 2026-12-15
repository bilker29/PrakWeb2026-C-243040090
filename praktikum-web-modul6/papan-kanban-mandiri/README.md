# Papan Kanban Tugas Mandiri

Aplikasi manajemen tugas praktikum berbasis React + Vite yang dibangun menggunakan pendekatan **Spec-Driven Vibe Coding** (`PRD.md` & `RULES.md`), alur kerja **GitHub** (Feature Branch, Pull Request, Collaborator, `git pull`, & Merge Conflict Resolution), serta **Continuous Deployment** ke Vercel.

## Fitur
- **Tambah Tugas Berprioritas** (`TaskForm.jsx`): Input judul tugas (maks. 60 karakter) dengan pilihan prioritas `Rendah`, `Sedang`, dan `Tinggi`.
- **Daftar & Filter Tugas** (`TaskList.jsx` — Iterasi 2): Filter status (`Semua`, `Aktif`, `Selesai`), badge prioritas, tandai selesai, dan hapus tugas.
- **Penyimpanan Otomatis**: Data tersimpan secara persisten di `localStorage` browser (`kanban-mandiri-tasks`).

## Menjalankan Secara Lokal
```bash
npm install
npm run dev
```

## Build Produksi
```bash
npm run build
```
