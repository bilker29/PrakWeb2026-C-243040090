import Image from 'next/image';
import Link from 'next/link';
import { Suspense } from 'react';

async function KatalogPengadaanPublik() {
  // Parallel Fetching (Promise.all) untuk 2 kategori perlengkapan dari API Publik DummyJSON
  const [resOlahraga, resAksesoris] = await Promise.all([
    fetch('https://dummyjson.com/products/category/sports-accessories?limit=6', {
      cache: 'no-store',
    }),
    fetch('https://dummyjson.com/products/category/mobile-accessories?limit=6', {
      cache: 'no-store',
    }),
  ]);

  if (!resOlahraga.ok || !resAksesoris.ok) {
    throw new Error('Gagal mengambil katalog referensi dari API publik DummyJSON.');
  }

  const [dataOlahraga, dataAksesoris] = await Promise.all([
    resOlahraga.json(),
    resAksesoris.json(),
  ]);

  const daftarBarang = [
    ...(dataOlahraga.products || []),
    ...(dataAksesoris.products || []),
  ];

  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {daftarBarang.map((item, index) => {
        const estimasiRupiah = Math.round(item.price * 16000);
        const labelKategori =
          item.category === 'sports-accessories'
            ? 'Olahraga & Outdoor'
            : 'Elektronik & Dokumentasi';

        return (
          <Link
            key={item.id}
            href={`/pengadaan/${item.id}`}
            style={{ animationDelay: `${index * 50}ms` }}
            className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-indigo-300 hover:shadow-lg animate-slide-up"
          >
            {item.thumbnail && (
              <div className="relative h-48 w-full overflow-hidden bg-slate-100">
                <Image
                  src={item.thumbnail}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-contain p-4 transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-lg bg-slate-900/85 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur-sm">
                  {labelKategori}
                </span>
                <span className="absolute right-3 top-3 rounded-lg bg-amber-400/95 px-2.5 py-1 text-xs font-bold text-slate-950 shadow-sm">
                  ★ {item.rating}
                </span>
              </div>
            )}

            <div className="flex flex-1 flex-col justify-between p-5">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-indigo-600">
                  {item.brand || 'Vendor Umum'} • Stok: {item.stock}
                </p>
                <h2 className="mt-1 text-base font-bold text-slate-900 transition-colors group-hover:text-indigo-700">
                  {item.title}
                </h2>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-500">
                  {item.description}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                <span className="text-sm font-extrabold text-slate-900">
                  ~ Rp {estimasiRupiah.toLocaleString('id-ID')}
                </span>
                <span className="text-xs font-bold text-indigo-600 transition-transform duration-200 group-hover:translate-x-1">
                  Spesifikasi &rarr;
                </span>
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
}

function PengadaanSkeleton() {
  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {[1, 2, 3, 4, 5, 6].map((n) => (
        <div
          key={n}
          className="h-80 rounded-2xl border border-slate-200/70 bg-white shimmer-bg"
        />
      ))}
    </div>
  );
}

export default function HalamanPengadaanPage() {
  return (
    <section className="space-y-8 animate-fade-in">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200/80 pb-6">
        <div className="space-y-1.5">
          <span className="inline-flex items-center gap-2 rounded-full bg-indigo-100/80 px-3 py-1 text-xs font-semibold text-indigo-800">
            <span className="h-1.5 w-1.5 rounded-full bg-indigo-600 animate-pulse" />
            Server Component • Parallel Fetch (Promise.all)
          </span>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
            Referensi Pengadaan Perlengkapan UKM
          </h1>
          <p className="max-w-2xl text-sm text-slate-600">
            Mengambil katalog referensi barang secara paralel di Server Component dari API publik gratis{' '}
            <code className="rounded bg-slate-200/80 px-1.5 py-0.5 font-mono text-xs text-slate-800">
              dummyjson.com/products
            </code>
            . Klik item untuk melihat detail spesifikasi dan mengajukannya ke inventaris lokal.
          </p>
        </div>

        <Link
          href="/inventaris"
          className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-slate-50"
        >
          <span>←</span> Kembali ke Inventaris
        </Link>
      </div>

      <Suspense fallback={<PengadaanSkeleton />}>
        <KatalogPengadaanPublik />
      </Suspense>
    </section>
  );
}
