import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import AjukanInventarisButton from '@/app/components/AjukanInventarisButton';

async function KontenDetailBarang({ params }) {
  const { id } = await params;

  if (!/^\d+$/.test(id)) {
    notFound();
  }

  const res = await fetch(`https://dummyjson.com/products/${id}`, {
    cache: 'no-store',
  });

  if (res.status === 404 || res.status === 400) {
    notFound();
  }

  if (!res.ok) {
    throw new Error(`Gagal memuat detail barang ID ${id} dari DummyJSON.`);
  }

  const produk = await res.json();

  if (!produk || !produk.id) {
    notFound();
  }

  const estimasiRupiah = Math.round(produk.price * 16000);
  const kategoriInventaris =
    produk.category === 'sports-accessories' ? 'Olahraga' : 'Dokumentasi';

  return (
    <article className="space-y-8 animate-fade-in">
      <div className="overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-sm">
        <div className="grid md:grid-cols-5">
          {produk.thumbnail && (
            <div className="relative flex min-h-[280px] items-center justify-center bg-slate-50 p-6 md:col-span-2">
              <Image
                src={produk.images?.[0] || produk.thumbnail}
                alt={produk.title}
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-contain p-6"
              />
            </div>
          )}

          <div className="flex flex-col justify-between space-y-6 p-6 sm:p-8 md:col-span-3">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-bold text-indigo-800">
                  {produk.category}
                </span>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                  Merek: {produk.brand || 'Umum'}
                </span>
                <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
                  ★ {produk.rating} • {produk.availabilityStatus}
                </span>
              </div>

              <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                {produk.title}
              </h1>

              <p className="text-sm leading-relaxed text-slate-600">
                {produk.description}
              </p>

              <div className="pt-1 text-2xl font-extrabold text-indigo-700">
                ~ Rp {estimasiRupiah.toLocaleString('id-ID')}
                <span className="ml-2 text-xs font-medium text-slate-400">
                  (USD ${produk.price})
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 border-t border-slate-100 pt-4 sm:grid-cols-4">
              <div className="rounded-xl bg-slate-50 p-3 text-center">
                <div className="text-xs font-extrabold text-slate-900">{produk.sku}</div>
                <div className="text-[10px] font-semibold uppercase text-slate-500">KODE SKU</div>
              </div>
              <div className="rounded-xl bg-slate-50 p-3 text-center">
                <div className="text-xs font-extrabold text-slate-900">{produk.stock} unit</div>
                <div className="text-[10px] font-semibold uppercase text-slate-500">STOK VENDOR</div>
              </div>
              <div className="rounded-xl bg-slate-50 p-3 text-center">
                <div className="text-xs font-extrabold text-slate-900">
                  {produk.warrantyInformation || 'Standar'}
                </div>
                <div className="text-[10px] font-semibold uppercase text-slate-500">GARANSI</div>
              </div>
              <div className="rounded-xl bg-slate-50 p-3 text-center">
                <div className="text-xs font-extrabold text-slate-900">
                  {produk.shippingInformation || 'Normal'}
                </div>
                <div className="text-[10px] font-semibold uppercase text-slate-500">PENGIRIMAN</div>
              </div>
            </div>

            <AjukanInventarisButton
              namaBarang={produk.title}
              kategoriDefault={kategoriInventaris}
            />
          </div>
        </div>
      </div>

      {/* Ulasan & Tags */}
      {produk.reviews?.length > 0 && (
        <section className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm animate-slide-up">
          <h2 className="border-b border-slate-100 pb-3 text-lg font-bold text-slate-900">
            Ulasan Kualitas Produk ({produk.reviews.length})
          </h2>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {produk.reviews.map((rev, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-slate-100 bg-slate-50/70 p-4 text-xs"
              >
                <div className="flex items-center justify-between font-bold text-slate-800">
                  <span>{rev.reviewerName}</span>
                  <span className="text-amber-600">★ {rev.rating}</span>
                </div>
                <p className="mt-2 text-slate-600">{rev.comment}</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}

function DetailSkeleton() {
  return (
    <div className="space-y-6">
      <div className="h-96 rounded-3xl border border-slate-200/70 bg-white shimmer-bg" />
      <div className="h-44 rounded-2xl border border-slate-200/70 bg-white shimmer-bg" />
    </div>
  );
}

export default function DetailPengadaanPage({ params }) {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/pengadaan"
          className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-slate-50"
        >
          <span>←</span> Kembali ke Referensi Pengadaan
        </Link>
        <span className="rounded-lg bg-slate-200/70 px-2.5 py-1 font-mono text-xs text-slate-700">
          Dynamic Server Route • dummyjson.com/products/[id]
        </span>
      </div>

      <Suspense fallback={<DetailSkeleton />}>
        <KontenDetailBarang params={params} />
      </Suspense>
    </div>
  );
}
