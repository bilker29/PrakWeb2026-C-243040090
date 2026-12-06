import Link from 'next/link';

const SKENARIO_KOPI = [
  {
    no: 1,
    judul: 'Ambil semua menu kedai kopi',
    method: 'GET',
    url: 'http://localhost:3000/api/menu',
    body: 'Kosong (none)',
    hasil: '200 OK • Menampilkan 10 menu awal KopiKampus dalam format JSON.',
    warna: 'bg-sky-100 text-sky-800',
  },
  {
    no: 2,
    judul: 'Cari menu dengan query (?cari=latte)',
    method: 'GET',
    url: 'http://localhost:3000/api/menu?cari=latte',
    body: 'Query Params: cari = latte',
    hasil: '200 OK • Menampilkan 1 menu Palm Sugar Latte.',
    warna: 'bg-sky-100 text-sky-800',
  },
  {
    no: 3,
    judul: 'Tambah menu baru (Valid)',
    method: 'POST',
    url: 'http://localhost:3000/api/menu',
    body: '{"nama":"Caramel Macchiato","kategori":"Kopi","harga":26000}',
    hasil: '201 Created • Menu baru tersimpan dengan id baru.',
    warna: 'bg-emerald-100 text-emerald-800',
  },
  {
    no: 4,
    judul: 'Validasi input kosong / harga 0',
    method: 'POST',
    url: 'http://localhost:3000/api/menu',
    body: '{"nama":"","harga":0}',
    hasil: '400 Bad Request • Ditolak dengan pesan validasi.',
    warna: 'bg-rose-100 text-rose-800',
  },
  {
    no: 5,
    judul: 'Ubah status & edit harga menu (Latihan 1)',
    method: 'PATCH',
    url: 'http://localhost:3000/api/menu/1',
    body: '{"tersedia":false,"harga":24000}',
    hasil: '200 OK • Status tersedia dan harga ID 1 diperbarui.',
    warna: 'bg-amber-100 text-amber-800',
  },
  {
    no: 6,
    judul: 'Hapus menu & cek ID fiktif (404)',
    method: 'DELETE',
    url: 'http://localhost:3000/api/menu/3 lalu /api/menu/999',
    body: 'Kosong (none)',
    hasil: 'ID 3: 200 OK (terhapus) • ID 999: 404 Not Found.',
    warna: 'bg-red-100 text-red-800',
  },
];

const SKENARIO_INVENTARIS = [
  {
    no: 1,
    judul: 'Ambil semua inventaris UKM',
    method: 'GET',
    url: 'http://localhost:3000/api/inventaris',
    body: 'Kosong (none)',
    hasil: '200 OK • Menampilkan 6 data inventaris awal + ringkasan unit.',
    warna: 'bg-sky-100 text-sky-800',
  },
  {
    no: 2,
    judul: 'Cari & filter inventaris (query)',
    method: 'GET',
    url: 'http://localhost:3000/api/inventaris?cari=kamera&kategori=Dokumentasi',
    body: 'Query Params: cari = kamera, kategori = Dokumentasi',
    hasil: '200 OK • Menampilkan 1 aset Kamera Mirrorless Sony A6400.',
    warna: 'bg-sky-100 text-sky-800',
  },
  {
    no: 3,
    judul: 'Ambil detail 1 inventaris (await params)',
    method: 'GET',
    url: 'http://localhost:3000/api/inventaris/1',
    body: 'Kosong (none)',
    hasil: '200 OK • Menampilkan detail lengkap aset ID 1.',
    warna: 'bg-sky-100 text-sky-800',
  },
  {
    no: 4,
    judul: 'Tambah perlengkapan baru (Valid)',
    method: 'POST',
    url: 'http://localhost:3000/api/inventaris',
    body: '{"nama":"Tripod Carbon Pro","ukm":"LPM Jumpa","kategori":"Dokumentasi","jumlah":2,"kondisi":"Baik","lokasi":"Sekretariat Jumpa"}',
    hasil: '201 Created • Tersimpan dengan id: 7.',
    warna: 'bg-emerald-100 text-emerald-800',
  },
  {
    no: 5,
    judul: 'Validasi input kosong / salah',
    method: 'POST',
    url: 'http://localhost:3000/api/inventaris',
    body: '{"nama":"","ukm":"","kategori":"","jumlah":0}',
    hasil: '400 Bad Request • Ditolak dengan pesan validasi yang jelas.',
    warna: 'bg-rose-100 text-rose-800',
  },
  {
    no: 6,
    judul: 'Perbarui jumlah & status pinjam',
    method: 'PATCH',
    url: 'http://localhost:3000/api/inventaris/1',
    body: '{"jumlah":5,"tersedia":false}',
    hasil: '200 OK • Jumlah berubah menjadi 5 dan tersedia menjadi false.',
    warna: 'bg-amber-100 text-amber-800',
  },
  {
    no: 7,
    judul: 'Hapus aset valid & uji ID fiktif (404)',
    method: 'DELETE',
    url: 'http://localhost:3000/api/inventaris/6 lalu /api/inventaris/999',
    body: 'Kosong (none)',
    hasil: 'ID 6: 200 OK (terhapus) • ID 999: 404 Not Found.',
    warna: 'bg-red-100 text-red-800',
  },
];

function DaftarSkenario({ daftar }) {
  return (
    <div className="grid gap-4">
      {daftar.map((item, idx) => (
        <div
          key={item.no}
          style={{ animationDelay: `${idx * 45}ms` }}
          className="rounded-2xl border border-stone-200/90 bg-white p-5 shadow-sm transition-all duration-200 hover:border-indigo-300 hover:shadow-md animate-slide-up"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-stone-900 text-xs font-bold text-white">
                {item.no}
              </span>
              <h3 className="text-base font-bold text-stone-900">{item.judul}</h3>
            </div>
            <span className={`rounded-lg px-2.5 py-1 font-mono text-xs font-bold ${item.warna}`}>
              {item.method}
            </span>
          </div>

          <div className="mt-3 grid gap-2 rounded-xl bg-stone-50 p-3.5 text-xs">
            <div>
              <span className="font-bold text-stone-700">Endpoint: </span>
              <code className="break-all font-mono text-indigo-700">{item.url}</code>
            </div>
            <div>
              <span className="font-bold text-stone-700">Body / Params: </span>
              <code className="break-all font-mono text-stone-800">{item.body}</code>
            </div>
            <div>
              <span className="font-bold text-stone-700">Hasil Diharapkan: </span>
              <span className="font-semibold text-emerald-700">{item.hasil}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function PanduanApiPage() {
  return (
    <section className="space-y-10 animate-fade-in">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-stone-200/80 pb-6">
        <div className="space-y-1.5">
          <span className="inline-flex items-center gap-2 rounded-full bg-stone-200 px-3 py-1 text-xs font-semibold text-stone-800">
            Dokumentasi &amp; Pengujian Postman — Modul 4
          </span>
          <h1 className="text-3xl font-extrabold tracking-tight text-stone-900">
            Panduan Uji Endpoint REST API
          </h1>
          <p className="max-w-2xl text-sm text-stone-600">
            Gunakan daftar skenario berikut pada aplikasi <strong>Postman Desktop</strong> untuk menguji seluruh skenario sukses (<code className="font-mono text-xs">200/201</code>) maupun skenario error (<code className="font-mono text-xs">400/404</code>) pada API KopiKampus dan Inventaris UKM.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link
            href="/"
            className="rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-sm font-semibold text-stone-800 shadow-sm transition hover:-translate-y-0.5 hover:bg-stone-50"
          >
            ← Katalog KopiKampus
          </Link>
          <Link
            href="/inventaris"
            className="rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-indigo-700"
          >
            Dashboard Inventaris UKM →
          </Link>
        </div>
      </div>

      {/* Bagian 1: KopiKampus API */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-xl font-extrabold text-stone-900">
              1. Route Handlers KopiKampus (/api/menu)
            </h2>
            <p className="text-xs text-stone-500">
              Sesuai Langkah 5 &amp; Latihan 1 Modul 4 (CRUD Menu Kedai Kopi + Edit Harga)
            </p>
          </div>
          <Link
            href="/api/menu"
            target="_blank"
            className="rounded-lg border border-stone-200 bg-white px-3 py-1.5 font-mono text-xs font-semibold text-stone-700 hover:border-amber-300 hover:bg-amber-50"
          >
            Buka /api/menu ↗
          </Link>
        </div>
        <DaftarSkenario daftar={SKENARIO_KOPI} />
      </div>

      {/* Bagian 2: Inventaris UKM API */}
      <div className="space-y-4 border-t border-stone-200/80 pt-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-xl font-extrabold text-stone-900">
              2. Route Handlers Inventaris UKM (/api/inventaris)
            </h2>
            <p className="text-xs text-stone-500">
              Sesuai Tugas Terstruktur Modul 4 (Manajemen Aset &amp; Perlengkapan UKM UNPAS)
            </p>
          </div>
          <Link
            href="/api/inventaris"
            target="_blank"
            className="rounded-lg border border-stone-200 bg-white px-3 py-1.5 font-mono text-xs font-semibold text-indigo-700 hover:border-indigo-300 hover:bg-indigo-50"
          >
            Buka /api/inventaris ↗
          </Link>
        </div>
        <DaftarSkenario daftar={SKENARIO_INVENTARIS} />
      </div>
    </section>
  );
}
