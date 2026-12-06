import Link from 'next/link';

export default function ResepTidakDitemukan() {
  return (
    <div className="mx-auto max-w-lg rounded-3xl border border-amber-200 bg-white p-8 text-center shadow-sm animate-fade-in">
      <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-100 text-3xl">
        🍽️
      </div>
      <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800">
        404 • Not Found
      </span>
      <h1 className="mt-3 text-2xl font-extrabold text-stone-900">
        Resep Tidak Ditemukan
      </h1>
      <p className="mt-2 text-sm text-stone-600">
        ID resep yang Anda akses tidak tersedia di API publik DummyJSON. Silakan pilih resep lain dari daftar inspirasi.
      </p>
      <Link
        href="/inspirasi"
        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-stone-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-stone-800"
      >
        ← Kembali ke Daftar Resep
      </Link>
    </div>
  );
}
