export default function LoadingPengadaan() {
  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200/80 pb-6">
        <div className="space-y-2">
          <div className="h-6 w-52 rounded-full bg-slate-200 animate-pulse" />
          <div className="h-9 w-80 rounded-xl bg-slate-200 animate-pulse" />
          <p className="text-sm font-medium text-slate-500 animate-pulse">
            Memuat katalog referensi pengadaan dari API publik DummyJSON...
          </p>
        </div>
        <div className="h-10 w-44 rounded-xl bg-slate-200 animate-pulse" />
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <div
            key={n}
            className="h-80 rounded-2xl border border-slate-200/70 bg-white shimmer-bg"
          />
        ))}
      </div>
    </div>
  );
}
