'use client';

import { useState } from 'react';
import Link from 'next/link';

const UKM_LIST = [
  'LPM Jumpa',
  'Mapak Alam',
  'LISMA',
  'KSR PMI',
  'BEM Unpas',
  'KOM',
  'DKM',
  'Menwa',
  'Pramuka',
  'Kopma',
];

export default function AjukanInventarisButton({ namaBarang, kategoriDefault }) {
  const [ukm, setUkm] = useState('KOM');
  const [jumlah, setJumlah] = useState('1');
  const [status, setStatus] = useState('idle'); // idle | loading | sukses | error
  const [pesan, setPesan] = useState('');

  async function handleAjukan(e) {
    e.preventDefault();
    setStatus('loading');
    setPesan('');

    try {
      const res = await fetch('/api/inventaris', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nama: namaBarang,
          ukm,
          kategori: kategoriDefault,
          jumlah: Number(jumlah),
          kondisi: 'Baik',
          lokasi: `Sekretariat ${ukm}`,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setStatus('error');
        setPesan(json.pesan || 'Gagal menambahkan ke inventaris.');
        return;
      }
      setStatus('sukses');
      setPesan(`Berhasil ditambahkan ke Inventaris ${ukm} (ID #${json.data.id}).`);
    } catch {
      setStatus('error');
      setPesan('Terjadi kesalahan jaringan saat menghubungi /api/inventaris.');
    }
  }

  return (
    <div className="rounded-2xl border border-indigo-200 bg-indigo-50/60 p-5 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-sm font-bold text-indigo-950">
          Masukkan ke Inventaris UKM Lokal
        </h3>
        <span className="rounded-md bg-white px-2 py-0.5 font-mono text-[11px] font-semibold text-indigo-700">
          POST /api/inventaris
        </span>
      </div>

      <form onSubmit={handleAjukan} className="flex flex-wrap items-center gap-2.5">
        <select
          value={ukm}
          onChange={(e) => setUkm(e.target.value)}
          className="rounded-xl border border-indigo-200 bg-white px-3 py-2 text-xs font-semibold text-slate-800 focus:border-indigo-500 focus:outline-none"
        >
          {UKM_LIST.map((u) => (
            <option key={u} value={u}>
              {u}
            </option>
          ))}
        </select>
        <input
          type="number"
          min="1"
          value={jumlah}
          onChange={(e) => setJumlah(e.target.value)}
          className="w-20 rounded-xl border border-indigo-200 bg-white px-3 py-2 text-xs font-semibold text-slate-800 focus:border-indigo-500 focus:outline-none"
          placeholder="Unit"
        />
        <button
          type="submit"
          disabled={status === 'loading'}
          className="rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-indigo-700 disabled:opacity-60"
        >
          {status === 'loading' ? 'Menyimpan...' : '+ Tambah ke Inventaris UKM'}
        </button>
      </form>

      {pesan && (
        <div
          className={`flex flex-wrap items-center justify-between gap-2 rounded-xl px-3 py-2 text-xs font-semibold animate-fade-in ${
            status === 'sukses'
              ? 'bg-emerald-100 text-emerald-900'
              : 'bg-red-100 text-red-900'
          }`}
        >
          <span>{pesan}</span>
          {status === 'sukses' && (
            <Link href="/inventaris" className="underline hover:text-emerald-700">
              Lihat di Dashboard &rarr;
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
