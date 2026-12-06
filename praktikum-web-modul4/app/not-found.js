import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="mx-auto max-w-lg rounded-3xl border border-stone-200 bg-white p-8 text-center shadow-sm animate-fade-in">
      <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-100 text-3xl">
        ☕
      </div>
      <span className="rounded-full bg-stone-100 px-3 py-1 text-xs font-bold text-stone-700">
        404 • Halaman Tidak Ditemukan
      </span>
      <h1 className="mt-3 text-2xl font-extrabold text-stone-900">
        Halaman Tidak Tersedia
      </h1>
      <p className="mt-2 text-sm text-stone-600">
        Rute yang Anda tuju tidak ditemukan pada aplikasi KopiKampus &amp; UKM GearHub.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl bg-stone-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-stone-800"
        >
          ← Katalog KopiKampus
        </Link>
        <Link
          href="/inventaris"
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-indigo-700"
        >
          Dashboard Inventaris UKM
        </Link>
      </div>
    </div>
  );
}
