import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';

async function KontenDetailResep({ params }) {
  const { id } = await params;

  if (!/^\d+$/.test(id)) {
    notFound();
  }

  const res = await fetch(`https://dummyjson.com/recipes/${id}`, {
    cache: 'no-store',
  });

  if (res.status === 404 || res.status === 400) {
    notFound();
  }

  if (!res.ok) {
    throw new Error(`Gagal memuat detail resep ID ${id} dari DummyJSON.`);
  }

  const resep = await res.json();

  if (!resep || !resep.id) {
    notFound();
  }

  return (
    <article className="space-y-8 animate-fade-in">
      {/* Header & Gambar Utama */}
      <div className="overflow-hidden rounded-3xl border border-stone-200/90 bg-white shadow-sm">
        <div className="grid md:grid-cols-5">
          {resep.image && (
            <div className="relative min-h-[260px] bg-stone-100 md:col-span-2">
              <Image
                src={resep.image}
                alt={resep.name}
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          )}

          <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-3">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-900">
                  {resep.cuisine}
                </span>
                <span className="rounded-full bg-stone-100 px-3 py-1 text-xs font-semibold text-stone-700">
                  Level: {resep.difficulty}
                </span>
                <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
                  ★ {resep.rating} ({resep.reviewCount} ulasan)
                </span>
              </div>

              <h1 className="text-3xl font-extrabold tracking-tight text-stone-900">
                {resep.name}
              </h1>

              {resep.tags?.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {resep.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-stone-200 bg-stone-50 px-2.5 py-0.5 text-xs font-medium text-stone-600"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 border-t border-stone-100 pt-5 sm:grid-cols-4">
              <div className="rounded-xl bg-stone-50 p-3 text-center">
                <div className="text-base font-extrabold text-stone-900">
                  {resep.prepTimeMinutes} mnt
                </div>
                <div className="text-[11px] font-semibold text-stone-500">PERSIAPAN</div>
              </div>
              <div className="rounded-xl bg-stone-50 p-3 text-center">
                <div className="text-base font-extrabold text-stone-900">
                  {resep.cookTimeMinutes} mnt
                </div>
                <div className="text-[11px] font-semibold text-stone-500">MEMASAK</div>
              </div>
              <div className="rounded-xl bg-stone-50 p-3 text-center">
                <div className="text-base font-extrabold text-stone-900">
                  {resep.servings} porsi
                </div>
                <div className="text-[11px] font-semibold text-stone-500">SAJIAN</div>
              </div>
              <div className="rounded-xl bg-stone-50 p-3 text-center">
                <div className="text-base font-extrabold text-stone-900">
                  {resep.caloriesPerServing} kkal
                </div>
                <div className="text-[11px] font-semibold text-stone-500">KALORI</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Daftar Bahan (Ingredients) & Langkah Pembuatan */}
      <div className="grid gap-6 lg:grid-cols-5">
        <section className="rounded-2xl border border-stone-200/90 bg-white p-6 shadow-sm lg:col-span-2 animate-slide-up">
          <div className="flex items-center justify-between border-b border-stone-100 pb-3">
            <h2 className="text-lg font-bold text-stone-900">Daftar Bahan</h2>
            <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-900">
              {resep.ingredients?.length || 0} item
            </span>
          </div>
          <ul className="mt-4 space-y-2.5">
            {(resep.ingredients || []).map((bahan, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 rounded-xl bg-stone-50/80 px-3.5 py-2.5 text-sm text-stone-800 transition-colors hover:bg-amber-50/70"
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-700 text-[11px] font-bold text-white">
                  ✓
                </span>
                <span>{bahan}</span>
              </li>
            ))}
          </ul>
        </section>

        <section
          style={{ animationDelay: '90ms' }}
          className="rounded-2xl border border-stone-200/90 bg-white p-6 shadow-sm lg:col-span-3 animate-slide-up"
        >
          <div className="flex items-center justify-between border-b border-stone-100 pb-3">
            <h2 className="text-lg font-bold text-stone-900">Cara Pembuatan</h2>
            <span className="rounded-full bg-stone-100 px-2.5 py-0.5 text-xs font-bold text-stone-700">
              {resep.instructions?.length || 0} langkah
            </span>
          </div>
          <ol className="mt-4 space-y-3">
            {(resep.instructions || []).map((langkah, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3.5 rounded-xl border border-stone-100 p-3.5 text-sm leading-relaxed text-stone-700 transition-colors hover:border-amber-200 hover:bg-amber-50/30"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-stone-900 text-xs font-bold text-white">
                  {idx + 1}
                </span>
                <span>{langkah}</span>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </article>
  );
}

function DetailSkeleton() {
  return (
    <div className="space-y-6">
      <div className="h-72 rounded-3xl border border-stone-200/70 bg-white shimmer-bg" />
      <div className="grid gap-6 lg:grid-cols-5">
        <div className="h-64 rounded-2xl border border-stone-200/70 bg-white lg:col-span-2 shimmer-bg" />
        <div className="h-64 rounded-2xl border border-stone-200/70 bg-white lg:col-span-3 shimmer-bg" />
      </div>
    </div>
  );
}

export default function DetailResepPage({ params }) {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/inspirasi"
          className="inline-flex items-center gap-2 rounded-xl border border-stone-300 bg-white px-4 py-2 text-sm font-semibold text-stone-800 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-stone-50"
        >
          <span>←</span> Kembali ke Inspirasi Resep
        </Link>
        <span className="rounded-lg bg-stone-200/70 px-2.5 py-1 font-mono text-xs text-stone-700">
          Dynamic Server Route • dummyjson.com/recipes/[id]
        </span>
      </div>

      <Suspense fallback={<DetailSkeleton />}>
        <KontenDetailResep params={params} />
      </Suspense>
    </div>
  );
}
