export default function LoadingDetailResep() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="h-9 w-52 rounded-xl bg-stone-200 animate-pulse" />
        <div className="h-6 w-56 rounded-lg bg-stone-200 animate-pulse" />
      </div>
      <div className="h-72 rounded-3xl border border-stone-200/70 bg-white shimmer-bg" />
      <div className="grid gap-6 lg:grid-cols-5">
        <div className="h-64 rounded-2xl border border-stone-200/70 bg-white lg:col-span-2 shimmer-bg" />
        <div className="h-64 rounded-2xl border border-stone-200/70 bg-white lg:col-span-3 shimmer-bg" />
      </div>
    </div>
  );
}
