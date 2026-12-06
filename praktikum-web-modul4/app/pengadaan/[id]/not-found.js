import Link from 'next/link';

export default function BarangTidakDitemukan() {
  return (
    <div className="mx-auto max-w-lg rounded-3xl border border-indigo-200 bg-white p-8 text-center shadow-sm animate-fade-in">
      <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-100 text-3xl">
        📦
      </div>
      <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-bold text-indigo-800">
        404 • Not Found
      </span>
      <h1 className="mt-3 text-2xl font-extrabold text-slate-900">
        Barang Tidak Ditemukan
      </h1>
      <p className="mt-2 text-sm text-slate-600">
        ID barang pengadaan tidak tersedia pada API publik DummyJSON. Silakan kembali ke katalog referensi.
      </p>
      <Link
        href="/pengadaan"
        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-indigo-700"
      >
        ← Kembali ke Referensi Pengadaan
      </Link>
    </div>
  );
}
