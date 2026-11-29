// app/page.js
import Link from 'next/link';
import { daftarBuku } from '@/data/buku';
import { daftarUKM } from '@/data/ukm';

export default function HomePage() {
  const bukuPilihan = [daftarBuku[6], daftarBuku[2], daftarBuku[0]];
  const ukmPilihan = [daftarUKM[0], daftarUKM[4], daftarUKM[5]];

  return (
    <div className="space-y-12">
      {/* Hero Banner */}
      <section className="rounded-3xl bg-slate-900 p-8 text-white shadow-sm sm:p-10">
        <span className="inline-block rounded-full bg-slate-800 px-3.5 py-1 text-xs font-semibold text-slate-200">
          Laboratorium Informatika UNPAS • Modul 3 Next.js 16
        </span>
        <h1 className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl">
          Portal Mahasiswa: BacaKampus &amp; Direktori UKM
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
          Aplikasi web terpadu untuk pencarian referensi buku mata kuliah
          Teknik Informatika UNPAS (Intelegensia Buatan, IoT, Perancangan
          Sistem, Praktikum Web, Sistem Operasi Lanjut, hingga
          Technopreneurship), sekaligus direktori resmi 10 UKM &amp; Ormawa
          Universitas Pasundan.
        </p>

        {/* Quick Action Buttons */}
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/buku"
            className="rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-slate-900 shadow-xs transition hover:bg-slate-100"
          >
            📚 Jelajahi Katalog Buku
          </Link>
          <Link
            href="/ukm"
            className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white shadow-xs transition hover:bg-indigo-700"
          >
            🏛️ Direktori UKM Kampus
          </Link>
          <Link
            href="/panduan"
            className="rounded-xl border border-slate-700 bg-slate-800/80 px-4 py-2.5 text-sm font-semibold text-slate-200 transition hover:bg-slate-800"
          >
            📖 Panduan UKM
          </Link>
          <Link
            href="/tentang"
            className="rounded-xl border border-slate-700 px-4 py-2.5 text-sm font-semibold text-slate-300 transition hover:bg-slate-800"
          >
            ℹ️ Info Layanan
          </Link>
        </div>
      </section>

      {/* Bagian 1: Buku Rekomendasi Mata Kuliah (BacaKampus) */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Koleksi Buku Referensi Mata Kuliah
            </h2>
            <p className="text-xs text-slate-500">
              Terhubung langsung dengan 10 mata kuliah KRS aktif semester berjalan
            </p>
          </div>
          <Link
            href="/buku"
            className="text-sm font-semibold text-slate-700 hover:text-slate-900 hover:underline"
          >
            Semua Koleksi ({daftarBuku.length}) &rarr;
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          {bukuPilihan.map((buku) => (
            <Link
              key={buku.id}
              href={`/buku/${buku.id}`}
              className="group rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-slate-400 hover:shadow-md"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-2xl transition group-hover:scale-105">
                {buku.ikon}
              </div>
              <h3 className="mt-4 font-bold text-slate-900 group-hover:text-slate-700">
                {buku.judul}
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                {buku.penulis} ({buku.tahun})
              </p>
              {buku.mataKuliah && (
                <p className="mt-2 line-clamp-1 rounded-md bg-indigo-50 px-2 py-1 text-[11px] font-medium text-indigo-700">
                  🎓 {buku.mataKuliah}
                </p>
              )}
              <span className="mt-3 inline-block rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
                {buku.kategori}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Bagian 2: Unit Kegiatan Mahasiswa Unggulan (Tugas Terstruktur) */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Organisasi &amp; UKM Universitas Pasundan
            </h2>
            <p className="text-xs text-slate-500">
              Direktori resmi 10 UKM &amp; Ormawa UNPAS (BEM, DKM, Jumpa, Menwa, LISMA, Mapak Alam, KSR, Pramuka, KOM, Kopma)
            </p>
          </div>
          <Link
            href="/ukm"
            className="text-sm font-semibold text-indigo-600 hover:text-indigo-800 hover:underline"
          >
            Lihat Semua ({daftarUKM.length}) &rarr;
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          {ukmPilihan.map((ukm) => (
            <Link
              key={ukm.id}
              href={`/ukm/${ukm.id}`}
              className="group rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-indigo-300 hover:shadow-md"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-2xl transition group-hover:scale-105">
                {ukm.ikon}
              </div>
              <h3 className="mt-4 font-bold text-slate-900 group-hover:text-indigo-600">
                {ukm.nama}
              </h3>
              <p className="mt-1 line-clamp-1 text-xs text-slate-500">
                {ukm.kepanjangan}
              </p>
              <span className="mt-3 inline-block rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-700">
                {ukm.kategori}
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
