'use client';

import Link from 'next/link';

export default function ErrorDetailPengadaan({ error, retry, reset }) {
  const cobaLagi = retry || reset;
  return (
    <div className="mx-auto max-w-lg rounded-2xl border border-red-200 bg-red-50/80 p-8 text-center shadow-sm animate-fade-in">
      <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-2xl">
        ⚠️
      </div>
      <h2 className="text-xl font-bold text-red-900">
        Gagal Memuat Detail Barang
      </h2>
      <p className="mt-2 text-sm text-red-700">
        {error?.message || 'Terjadi kendala saat menghubungi API publik.'}
      </p>
      <div className="mt-6 flex justify-center gap-3">
        <button
          type="button"
          onClick={() => cobaLagi?.()}
          className="rounded-xl bg-red-700 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-red-800"
        >
          Coba Lagi
        </button>
        <Link
          href="/pengadaan"
          className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
        >
          Kembali
        </Link>
      </div>
    </div>
  );
}
