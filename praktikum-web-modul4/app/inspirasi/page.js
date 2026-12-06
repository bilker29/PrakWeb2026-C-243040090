import Image from 'next/image';
import Link from 'next/link';
import { Suspense } from 'react';

async function DaftarResepGrid() {
  // Mengambil data dari API publik gratis di Server Component
  const res = await fetch('https://dummyjson.com/recipes?limit=9', {
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error('Gagal mengambil data dari API publik DummyJSON.');
  }

  const hasil = await res.json();
  const daftarResep = hasil.recipes || [];

  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {daftarResep.map((resep, index) => (
        <Link
          key={resep.id}
          href={`/inspirasi/${resep.id}`}
          style={{ animationDelay: `${index * 70}ms` }}
          className="group relative flex flex-col overflow-hidden rounded-2xl border border-stone-200/90 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-amber-300 hover:shadow-lg animate-slide-up"
        >
          {resep.image && (
            <div className="relative h-44 w-full overflow-hidden bg-stone-100">
              <Image
                src={resep.image}
                alt={resep.name}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/60 via-transparent to-transparent" />
              <span className="absolute left-3 top-3 rounded-lg bg-white/90 px-2.5 py-1 text-xs font-bold text-stone-800 backdrop-blur-sm">
                {resep.cuisine}
              </span>
              <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-lg bg-amber-500/95 px-2.5 py-1 text-xs font-bold text-white shadow-sm">
                ★ {resep.rating}
              </span>
            </div>
          )}

          <div className="flex flex-1 flex-col justify-between p-5">
            <div>
              <h2 className="text-lg font-bold text-stone-900 transition-colors group-hover:text-amber-800">
                {resep.name}
              </h2>
              <p className="mt-1 text-xs text-stone-500">
                {resep.ingredients?.length || 0} bahan • {resep.servings || 1} porsi
              </p>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-stone-100 pt-3 text-xs">
              <span className="text-stone-600">
                ⏱️ {resep.prepTimeMinutes} mnt • {resep.difficulty}
              </span>
              <span className="font-bold text-amber-800 transition-transform duration-200 group-hover:translate-x-1">
                Detail &rarr;
              </span>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}

function GridSkeleton() {
  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {[1, 2, 3, 4, 5, 6].map((n) => (
        <div
          key={n}
          className="h-72 rounded-2xl border border-stone-200/70 bg-white p-4 shimmer-bg"
        />
      ))}
    </div>
  );
}

export default function HalamanInspirasi() {
  return (
    <section className="space-y-8 animate-fade-in">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-stone-200/80 pb-6">
        <div className="space-y-1.5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100/80 px-3 py-1 text-xs font-semibold text-amber-800">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-500 animate-pulse" />
            Server Component Fetch
          </span>
          <h1 className="text-3xl font-extrabold tracking-tight text-stone-900">
            Inspirasi Resep Kafe
          </h1>
          <p className="text-sm text-stone-600">
            Data diambil langsung di Server Component dari{' '}
            <code className="rounded bg-stone-200/70 px-1.5 py-0.5 text-xs font-mono text-stone-800">
              dummyjson.com/recipes
            </code>
            . Klik kartu resep untuk melihat detail bahan (Latihan 2).
          </p>
        </div>

        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-sm font-semibold text-stone-800 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-stone-400 hover:bg-stone-50 hover:shadow"
        >
          <span>←</span> Kembali ke Katalog Menu
        </Link>
      </div>

      <Suspense fallback={<GridSkeleton />}>
        <DaftarResepGrid />
      </Suspense>
    </section>
  );
}
