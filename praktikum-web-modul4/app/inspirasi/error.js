'use client';

export default function ErrorInspirasi({ error, retry, reset }) {
  const cobaLagi = retry || reset;
  return (
    <div className="mx-auto max-w-lg rounded-2xl border border-red-200 bg-red-50/80 p-8 text-center shadow-sm animate-fade-in">
      <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-2xl">
        ⚠️
      </div>
      <h2 className="text-xl font-bold text-red-900">Gagal Memuat Resep</h2>
      <p className="mt-2 text-sm text-red-700">
        {error?.message || 'Terjadi kendala saat mengambil data dari API publik.'}
      </p>
      <button
        type="button"
        onClick={() => cobaLagi?.()}
        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-red-700 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-red-800 hover:shadow active:translate-y-0"
      >
        Coba Muat Ulang
      </button>
    </div>
  );
}
