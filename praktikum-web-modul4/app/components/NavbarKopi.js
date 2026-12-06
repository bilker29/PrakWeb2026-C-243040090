'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Suspense } from 'react';

function NavLinks({ activePath = '' }) {
  const isMenu = activePath === '/';
  const isInspirasi = activePath.startsWith('/inspirasi');
  const isInventaris = activePath.startsWith('/inventaris');
  const isPengadaan = activePath.startsWith('/pengadaan');
  const isPanduan = activePath.startsWith('/panduan-api');

  return (
    <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs sm:text-sm font-semibold">
      <Link
        href="/"
        className={`rounded-xl px-3 py-2 transition-all duration-200 ${
          isMenu
            ? 'bg-stone-900 text-white shadow-sm'
            : 'text-stone-600 hover:bg-stone-100 hover:text-stone-950'
        }`}
      >
        Katalog Menu
      </Link>
      <Link
        href="/inspirasi"
        className={`rounded-xl px-3 py-2 transition-all duration-200 ${
          isInspirasi
            ? 'bg-stone-900 text-white shadow-sm'
            : 'text-stone-600 hover:bg-stone-100 hover:text-stone-950'
        }`}
      >
        Inspirasi Resep
      </Link>
      <Link
        href="/inventaris"
        className={`rounded-xl px-3 py-2 transition-all duration-200 ${
          isInventaris
            ? 'bg-indigo-600 text-white shadow-sm'
            : 'text-stone-600 hover:bg-indigo-50 hover:text-indigo-800'
        }`}
      >
        Inventaris UKM
      </Link>
      <Link
        href="/pengadaan"
        className={`rounded-xl px-3 py-2 transition-all duration-200 ${
          isPengadaan
            ? 'bg-indigo-600 text-white shadow-sm'
            : 'text-stone-600 hover:bg-indigo-50 hover:text-indigo-800'
        }`}
      >
        Pengadaan UKM
      </Link>
      <Link
        href="/panduan-api"
        className={`rounded-xl px-3 py-2 transition-all duration-200 ${
          isPanduan
            ? 'bg-stone-900 text-white shadow-sm'
            : 'text-stone-600 hover:bg-stone-100 hover:text-stone-950'
        }`}
      >
        Panduan API
      </Link>
      <Link
        href="/api/menu"
        target="_blank"
        className="rounded-xl border border-stone-200 bg-stone-50 px-2.5 py-2 font-mono text-[11px] text-stone-700 transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-300 hover:bg-amber-50 hover:text-amber-900"
      >
        /api/menu ↗
      </Link>
      <Link
        href="/api/inventaris"
        target="_blank"
        className="rounded-xl border border-stone-200 bg-stone-50 px-2.5 py-2 font-mono text-[11px] text-indigo-700 transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-900"
      >
        /api/inventaris ↗
      </Link>
    </div>
  );
}

function ActiveNavLinks() {
  const pathname = usePathname() || '';
  return <NavLinks activePath={pathname} />;
}

export default function NavbarKopi() {
  return (
    <nav className="sticky top-0 z-40 border-b border-stone-200/80 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-3.5">
        <Link
          href="/"
          className="group flex items-center gap-2.5 font-extrabold tracking-tight text-stone-900"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-stone-900 text-base text-amber-300 shadow-sm transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105">
            ☕
          </span>
          <div className="leading-tight">
            <span className="block text-base">KopiKampus &amp; UKM Hub</span>
            <span className="block text-[10px] font-semibold tracking-wider text-amber-700 uppercase">
              Modul 4 • Praktikum &amp; Tugas
            </span>
          </div>
        </Link>

        <Suspense fallback={<NavLinks />}>
          <ActiveNavLinks />
        </Suspense>
      </div>
    </nav>
  );
}
