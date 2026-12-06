export default function LoadingDetailPengadaan() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="h-9 w-56 rounded-xl bg-slate-200 animate-pulse" />
        <div className="h-6 w-56 rounded-lg bg-slate-200 animate-pulse" />
      </div>
      <div className="h-96 rounded-3xl border border-slate-200/70 bg-white shimmer-bg" />
      <div className="h-44 rounded-2xl border border-slate-200/70 bg-white shimmer-bg" />
    </div>
  );
}
