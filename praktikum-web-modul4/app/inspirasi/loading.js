export default function LoadingInspirasi() {
  return (
    <div className="space-y-8">
      <div className="flex items-end justify-between border-b border-stone-200/80 pb-6">
        <div className="space-y-2">
          <div className="h-6 w-36 rounded-full bg-stone-200 animate-pulse" />
          <div className="h-9 w-64 rounded-xl bg-stone-200 animate-pulse" />
          <p className="text-sm font-medium text-stone-500 animate-pulse">
            Sedang mengambil inspirasi resep dari API publik...
          </p>
        </div>
        <div className="h-10 w-44 rounded-xl bg-stone-200 animate-pulse" />
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <div
            key={n}
            className="h-40 rounded-2xl border border-stone-200/60 bg-white p-5 shadow-sm flex flex-col justify-between"
          >
            <div className="flex justify-between">
              <div className="h-6 w-20 rounded-lg bg-stone-200 animate-pulse" />
              <div className="h-6 w-14 rounded-lg bg-amber-100/70 animate-pulse" />
            </div>
            <div className="h-6 w-3/4 rounded-lg bg-stone-200 animate-pulse" />
            <div className="flex justify-between border-t border-stone-100 pt-3">
              <div className="h-4 w-20 rounded bg-stone-200 animate-pulse" />
              <div className="h-4 w-24 rounded bg-stone-200 animate-pulse" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
