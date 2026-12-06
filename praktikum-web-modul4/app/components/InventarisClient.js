'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

const KATEGORI_LIST = [
  'Semua',
  'Dokumentasi',
  'Outdoor',
  'Audio & Panggung',
  'Medis',
  'Multimedia',
  'Olahraga',
];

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

const KONDISI_STYLE = {
  Baik: 'bg-emerald-100/80 text-emerald-800 border-emerald-200',
  'Perlu Servis': 'bg-amber-100/80 text-amber-800 border-amber-200',
  Rusak: 'bg-red-100/80 text-red-800 border-red-200',
};

const KATEGORI_IKON = {
  Dokumentasi: '📷',
  Outdoor: '⛺',
  'Audio & Panggung': '🎛️',
  Medis: '🩺',
  Multimedia: '📽️',
  Olahraga: '🏸',
};

export default function InventarisClient() {
  const [daftar, setDaftar] = useState([]);
  const [cari, setCari] = useState('');
  const [filterKategori, setFilterKategori] = useState('Semua');
  const [filterUkm, setFilterUkm] = useState('Semua');

  // Form tambah
  const [nama, setNama] = useState('');
  const [ukm, setUkm] = useState('LPM Jumpa');
  const [kategori, setKategori] = useState('Dokumentasi');
  const [jumlah, setJumlah] = useState('1');
  const [kondisi, setKondisi] = useState('Baik');
  const [lokasi, setLokasi] = useState('');

  // State edit inline
  const [editingId, setEditingId] = useState(null);
  const [editJumlah, setEditJumlah] = useState('');
  const [editKondisi, setEditKondisi] = useState('Baik');
  const [editLokasi, setEditLokasi] = useState('');
  const [savingId, setSavingId] = useState(null);

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [pesanError, setPesanError] = useState('');
  const [toast, setToast] = useState(null);
  const [apiLogs, setApiLogs] = useState([]);

  function catatLog(method, url, status, ringkasan) {
    const waktu = new Date().toLocaleTimeString('id-ID', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
    setApiLogs((prev) => [{ id: Date.now(), method, url, status, ringkasan, waktu }, ...prev].slice(0, 5));
  }

  function tampilkanToast(pesan) {
    setToast(pesan);
    setTimeout(() => {
      setToast((prev) => (prev === pesan ? null : prev));
    }, 3200);
  }

  async function muatInventaris(
    kata = cari,
    kat = filterKategori,
    ukmDipilih = filterUkm
  ) {
    setLoading(true);
    setPesanError('');
    try {
      const params = new URLSearchParams();
      if (kata.trim()) params.set('cari', kata.trim());
      if (kat !== 'Semua') params.set('kategori', kat);
      if (ukmDipilih !== 'Semua') params.set('ukm', ukmDipilih);

      const url = params.toString()
        ? `/api/inventaris?${params.toString()}`
        : '/api/inventaris';
      const res = await fetch(url);
      if (!res.ok) throw new Error('Gagal memuat data inventaris UKM.');
      const json = await res.json();
      setDaftar(json.data || []);
      catatLog('GET', url, res.status, `Menampilkan ${json.total} item`);
    } catch (err) {
      setPesanError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    async function ambilAwal() {
      try {
        const res = await fetch('/api/inventaris');
        if (!res.ok) throw new Error('Gagal memuat data inventaris UKM.');
        const json = await res.json();
        setDaftar(json.data || []);
        catatLog('GET', '/api/inventaris', res.status, `Inisialisasi ${json.total} item`);
      } catch (err) {
        setPesanError(err.message);
      } finally {
        setLoading(false);
      }
    }
    ambilAwal();
  }, []);

  async function handleTambah(e) {
    e.preventDefault();
    setPesanError('');
    setSubmitting(true);
    try {
      const res = await fetch('/api/inventaris', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nama,
          ukm,
          kategori,
          jumlah: Number(jumlah),
          kondisi,
          lokasi: lokasi.trim() || `Sekretariat ${ukm}`,
        }),
      });
      const json = await res.json();
      catatLog('POST', '/api/inventaris', res.status, json.pesan || 'Selesai');

      if (!res.ok) {
        setPesanError(json.pesan || 'Gagal menambahkan perlengkapan.');
        return;
      }

      setNama('');
      setJumlah('1');
      setLokasi('');
      tampilkanToast(`"${json.data.nama}" berhasil ditambahkan (201 Created)`);
      await muatInventaris(cari, filterKategori, filterUkm);
    } finally {
      setSubmitting(false);
    }
  }

  async function handleToggleTersedia(item) {
    setPesanError('');
    const res = await fetch(`/api/inventaris/${item.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ tersedia: !item.tersedia }),
    });
    const json = await res.json();
    catatLog('PATCH', `/api/inventaris/${item.id}`, res.status, json.pesan || 'Update status');

    if (!res.ok) {
      setPesanError(json.pesan || 'Gagal memperbarui status.');
      return;
    }

    tampilkanToast(
      `Status "${item.nama}" diubah menjadi ${!item.tersedia ? 'Siap Dipinjam' : 'Sedang Dipinjam'} (200 OK)`
    );
    await muatInventaris(cari, filterKategori, filterUkm);
  }

  function mulaiEdit(item) {
    setEditingId(item.id);
    setEditJumlah(String(item.jumlah));
    setEditKondisi(item.kondisi);
    setEditLokasi(item.lokasi);
    setPesanError('');
  }

  async function handleSimpanEdit(e, item) {
    e.preventDefault();
    setPesanError('');
    setSavingId(item.id);
    try {
      const res = await fetch(`/api/inventaris/${item.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          jumlah: Number(editJumlah),
          kondisi: editKondisi,
          lokasi: editLokasi.trim(),
        }),
      });
      const json = await res.json();
      catatLog('PATCH', `/api/inventaris/${item.id}`, res.status, json.pesan || 'Edit item');

      if (!res.ok) {
        setPesanError(json.pesan || 'Gagal memperbarui data item.');
        return;
      }

      setEditingId(null);
      tampilkanToast(`Data "${item.nama}" diperbarui (200 OK)`);
      await muatInventaris(cari, filterKategori, filterUkm);
    } finally {
      setSavingId(null);
    }
  }

  async function handleHapus(item) {
    setPesanError('');
    const res = await fetch(`/api/inventaris/${item.id}`, { method: 'DELETE' });
    const json = await res.json();
    catatLog('DELETE', `/api/inventaris/${item.id}`, res.status, json.pesan || 'Hapus item');

    if (!res.ok) {
      setPesanError(json.pesan || 'Gagal menghapus perlengkapan.');
      return;
    }

    tampilkanToast(`"${item.nama}" dihapus dari inventaris (200 OK)`);
    await muatInventaris(cari, filterKategori, filterUkm);
  }

  const totalUnit = daftar.reduce((acc, item) => acc + item.jumlah, 0);
  const siapPinjam = daftar.filter((item) => item.tersedia).length;
  const sedangDipinjam = daftar.length - siapPinjam;

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-2xl border border-indigo-400/20 bg-slate-900 px-4 py-3 text-sm font-medium text-white shadow-xl animate-slide-up"
        >
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-ping" />
          <span>{toast}</span>
        </div>
      )}

      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 p-7 text-white shadow-xl sm:p-10">
        <div className="pointer-events-none absolute -right-14 -top-14 h-64 w-64 rounded-full bg-indigo-500/25 blur-3xl animate-float" />
        <div className="pointer-events-none absolute -bottom-20 left-1/4 h-56 w-56 rounded-full bg-cyan-400/15 blur-3xl" />

        <div className="relative flex flex-col justify-between gap-7 lg:flex-row lg:items-end">
          <div className="space-y-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/20 px-3.5 py-1 text-xs font-semibold text-indigo-200 backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
              Tugas Terstruktur Modul 4 • Next.js 16 Route Handlers
            </span>
            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              Inventaris Perlengkapan UKM UNPAS
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed text-slate-300">
              Kelola aset dan peralatan unit kegiatan mahasiswa secara terpadu melalui REST API{' '}
              <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs text-cyan-200">
                /api/inventaris
              </code>
              . Cek juga rekomendasi barang dari API Publik pada halaman{' '}
              <Link
                href="/pengadaan"
                className="font-bold text-cyan-300 underline decoration-cyan-400/50 underline-offset-4 transition hover:text-white"
              >
                Referensi Pengadaan &rarr;
              </Link>
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-center backdrop-blur-md transition-transform duration-300 hover:-translate-y-1">
              <div className="text-2xl font-extrabold text-white">{daftar.length}</div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-300">
                JENIS ASET
              </div>
            </div>
            <div className="rounded-2xl border border-indigo-400/25 bg-indigo-500/20 px-4 py-3 text-center backdrop-blur-md transition-transform duration-300 hover:-translate-y-1">
              <div className="text-2xl font-extrabold text-indigo-200">{totalUnit}</div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-indigo-200">
                TOTAL UNIT
              </div>
            </div>
            <div className="rounded-2xl border border-emerald-400/25 bg-emerald-500/20 px-4 py-3 text-center backdrop-blur-md transition-transform duration-300 hover:-translate-y-1">
              <div className="text-2xl font-extrabold text-emerald-300">{siapPinjam}</div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-200">
                SIAP PINJAM
              </div>
            </div>
            <div className="rounded-2xl border border-amber-400/25 bg-amber-500/20 px-4 py-3 text-center backdrop-blur-md transition-transform duration-300 hover:-translate-y-1">
              <div className="text-2xl font-extrabold text-amber-300">{sedangDipinjam}</div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-amber-200">
                DIPINJAM/SERVIS
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Form Tambah Barang Baru */}
      <form
        onSubmit={handleTambah}
        className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm space-y-4 transition-all duration-300 hover:shadow-md"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-sm font-bold text-slate-900">
            Daftarkan Perlengkapan Baru{' '}
            <span className="ml-1 rounded-md bg-indigo-50 px-2 py-0.5 font-mono text-xs font-semibold text-indigo-700">
              POST /api/inventaris
            </span>
          </h2>
          <span className="text-xs text-slate-500">
            Input kosong/jumlah &le; 0 mengembalikan 400 Bad Request
          </span>
        </div>

        <div className="grid gap-3 md:grid-cols-3 lg:grid-cols-6">
          <input
            type="text"
            placeholder="Nama barang (mis. Tripod Carbon)"
            value={nama}
            onChange={(e) => setNama(e.target.value)}
            className="lg:col-span-2 rounded-xl border border-slate-300 bg-slate-50/70 px-3.5 py-2.5 text-sm transition-all focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
          <select
            value={ukm}
            onChange={(e) => setUkm(e.target.value)}
            className="rounded-xl border border-slate-300 bg-slate-50/70 px-3 py-2.5 text-sm transition-all focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          >
            {UKM_LIST.map((u) => (
              <option key={u} value={u}>
                {u}
              </option>
            ))}
          </select>
          <select
            value={kategori}
            onChange={(e) => setKategori(e.target.value)}
            className="rounded-xl border border-slate-300 bg-slate-50/70 px-3 py-2.5 text-sm transition-all focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          >
            {KATEGORI_LIST.filter((k) => k !== 'Semua').map((k) => (
              <option key={k} value={k}>
                {k}
              </option>
            ))}
          </select>
          <div className="flex gap-2">
            <input
              type="number"
              min="1"
              placeholder="Jml"
              value={jumlah}
              onChange={(e) => setJumlah(e.target.value)}
              className="w-20 rounded-xl border border-slate-300 bg-slate-50/70 px-3 py-2.5 text-sm transition-all focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
            <select
              value={kondisi}
              onChange={(e) => setKondisi(e.target.value)}
              className="flex-1 rounded-xl border border-slate-300 bg-slate-50/70 px-2.5 py-2.5 text-sm transition-all focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            >
              <option value="Baik">Baik</option>
              <option value="Perlu Servis">Perlu Servis</option>
              <option value="Rusak">Rusak</option>
            </select>
          </div>
          <button
            type="submit"
            disabled={submitting}
            className="rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-indigo-700 hover:shadow active:translate-y-0 disabled:opacity-60"
          >
            {submitting ? 'Menyimpan...' : '+ Tambah Aset'}
          </button>
        </div>

        <input
          type="text"
          placeholder="Lokasi penyimpanan (opsional, mis. Lemari Logistik Gedung Student Center Lt. 1)"
          value={lokasi}
          onChange={(e) => setLokasi(e.target.value)}
          className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-3.5 py-2 text-xs text-slate-700 transition-all focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
        />
      </form>

      {/* Pencarian & Multi-Filter */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex flex-1 min-w-[240px] gap-2">
            <input
              type="text"
              placeholder="Cari nama barang, nama UKM, atau lokasi..."
              value={cari}
              onChange={(e) => setCari(e.target.value)}
              onKeyDown={(e) =>
                e.key === 'Enter' && muatInventaris(cari, filterKategori, filterUkm)
              }
              className="flex-1 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm shadow-sm transition-all focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
            <button
              type="button"
              onClick={() => muatInventaris(cari, filterKategori, filterUkm)}
              className="rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-slate-800 active:translate-y-0"
            >
              Cari
            </button>
          </div>

          <select
            value={filterUkm}
            onChange={(e) => {
              const nextUkm = e.target.value;
              setFilterUkm(nextUkm);
              muatInventaris(cari, filterKategori, nextUkm);
            }}
            className="rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-700 shadow-sm focus:border-indigo-500 focus:outline-none"
          >
            <option value="Semua">Semua UKM</option>
            {UKM_LIST.map((u) => (
              <option key={u} value={u}>
                UKM: {u}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {KATEGORI_LIST.map((kat) => (
            <button
              key={kat}
              type="button"
              onClick={() => {
                setFilterKategori(kat);
                muatInventaris(cari, kat, filterUkm);
              }}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold border transition-all duration-200 ${
                filterKategori === kat
                  ? 'bg-slate-900 text-white border-slate-900 shadow-sm scale-[1.03]'
                  : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
              }`}
            >
              {kat !== 'Semua' ? `${KATEGORI_IKON[kat] || ''} ` : ''}
              {kat}
            </button>
          ))}
        </div>
      </div>

      {pesanError && (
        <div className="flex items-center justify-between rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700 animate-fade-in">
          <span>⚠️ {pesanError}</span>
          <button
            type="button"
            onClick={() => setPesanError('')}
            className="text-xs font-bold text-red-800 hover:underline"
          >
            Tutup
          </button>
        </div>
      )}

      {/* Daftar Kartu Inventaris */}
      {loading ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div
              key={n}
              className="h-52 rounded-2xl border border-slate-200/70 bg-white p-5 shimmer-bg"
            />
          ))}
        </div>
      ) : daftar.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white/80 p-12 text-center text-sm text-slate-500 animate-fade-in">
          <div className="mb-2 text-3xl">📦</div>
          Tidak ada perlengkapan UKM yang cocok dengan kriteria pencarian.
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {daftar.map((item, index) => {
            const isEditing = editingId === item.id;
            return (
              <div
                key={item.id}
                style={{ animationDelay: `${index * 55}ms` }}
                className="group flex flex-col justify-between gap-4 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-indigo-300 hover:shadow-lg animate-slide-up"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-slate-700 transition-colors group-hover:bg-indigo-50 group-hover:text-indigo-800">
                      <span>{KATEGORI_IKON[item.kategori] || '📦'}</span>
                      <span>{item.ukm}</span>
                    </span>

                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${
                        item.tersedia
                          ? 'bg-emerald-100/80 text-emerald-800'
                          : 'bg-amber-100/80 text-amber-800'
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          item.tersedia ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'
                        }`}
                      />
                      {item.tersedia ? 'Siap Pinjam' : 'Dipinjam'}
                    </span>
                  </div>

                  <h3 className="mt-3 text-base font-bold leading-snug text-slate-900 transition-colors group-hover:text-indigo-900">
                    {item.nama}
                  </h3>

                  <div className="mt-2.5 flex flex-wrap items-center gap-2 text-xs">
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 font-semibold text-slate-700">
                      {item.kategori}
                    </span>
                    <span
                      className={`rounded-md border px-2 py-0.5 font-semibold ${
                        KONDISI_STYLE[item.kondisi] || 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {item.kondisi}
                    </span>
                    <span className="rounded-md bg-indigo-50 px-2 py-0.5 font-bold text-indigo-800">
                      {item.jumlah} unit
                    </span>
                  </div>

                  <p className="mt-2.5 text-xs text-slate-500">
                    📍 {item.lokasi} <span className="text-slate-400">• ID #{item.id}</span>
                  </p>

                  {isEditing && (
                    <form
                      onSubmit={(e) => handleSimpanEdit(e, item)}
                      className="mt-3 space-y-2 rounded-xl border border-indigo-200 bg-indigo-50/60 p-3 animate-fade-in"
                    >
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="number"
                          min="1"
                          value={editJumlah}
                          onChange={(e) => setEditJumlah(e.target.value)}
                          className="rounded-lg border border-indigo-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-900 focus:border-indigo-500 focus:outline-none"
                          placeholder="Jumlah unit"
                        />
                        <select
                          value={editKondisi}
                          onChange={(e) => setEditKondisi(e.target.value)}
                          className="rounded-lg border border-indigo-200 bg-white px-2 py-1.5 text-xs font-semibold text-slate-900 focus:border-indigo-500 focus:outline-none"
                        >
                          <option value="Baik">Baik</option>
                          <option value="Perlu Servis">Perlu Servis</option>
                          <option value="Rusak">Rusak</option>
                        </select>
                      </div>
                      <input
                        type="text"
                        value={editLokasi}
                        onChange={(e) => setEditLokasi(e.target.value)}
                        className="w-full rounded-lg border border-indigo-200 bg-white px-2.5 py-1.5 text-xs text-slate-800 focus:border-indigo-500 focus:outline-none"
                        placeholder="Lokasi penyimpanan"
                      />
                      <div className="flex gap-2">
                        <button
                          type="submit"
                          disabled={savingId === item.id}
                          className="flex-1 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-60"
                        >
                          {savingId === item.id ? 'Menyimpan...' : 'Simpan PATCH'}
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingId(null)}
                          className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                        >
                          Batal
                        </button>
                      </div>
                    </form>
                  )}
                </div>

                <div className="flex flex-wrap gap-2 border-t border-slate-100 pt-3">
                  <button
                    type="button"
                    onClick={() => handleToggleTersedia(item)}
                    className="flex-1 rounded-xl border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-800 transition-all duration-200 hover:bg-slate-100 active:scale-[0.98]"
                  >
                    {item.tersedia ? 'Tandai Dipinjam' : 'Kembalikan'}
                  </button>
                  <button
                    type="button"
                    onClick={() => (isEditing ? setEditingId(null) : mulaiEdit(item))}
                    className="rounded-xl border border-indigo-200 bg-indigo-50/70 px-3 py-2 text-xs font-semibold text-indigo-800 transition-all duration-200 hover:bg-indigo-100 active:scale-[0.98]"
                  >
                    {isEditing ? 'Tutup' : '✏️ Edit'}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleHapus(item)}
                    className="rounded-xl bg-red-50 px-3 py-2 text-xs font-semibold text-red-700 transition-all duration-200 hover:bg-red-100 active:scale-[0.98]"
                  >
                    Hapus
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Live API Activity Monitor */}
      {apiLogs.length > 0 && (
        <section className="rounded-2xl border border-slate-200 bg-slate-900 p-5 text-slate-200 shadow-sm">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              Monitor Aktivitas Route Handler (Real-Time)
            </h2>
            <span className="font-mono text-[11px] text-slate-400">
              5 request terakhir
            </span>
          </div>
          <div className="space-y-1.5 font-mono text-xs">
            {apiLogs.map((log) => (
              <div
                key={log.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-slate-800/80 px-3 py-2"
              >
                <div className="flex items-center gap-2">
                  <span
                    className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${
                      log.method === 'GET'
                        ? 'bg-sky-500/20 text-sky-300'
                        : log.method === 'POST'
                          ? 'bg-emerald-500/20 text-emerald-300'
                          : log.method === 'PATCH'
                            ? 'bg-amber-500/20 text-amber-300'
                            : 'bg-red-500/20 text-red-300'
                    }`}
                  >
                    {log.method}
                  </span>
                  <span className="text-slate-200">{log.url}</span>
                </div>
                <div className="flex items-center gap-3 text-[11px]">
                  <span className="text-slate-400">{log.ringkasan}</span>
                  <span
                    className={`font-bold ${
                      log.status < 300 ? 'text-emerald-400' : 'text-red-400'
                    }`}
                  >
                    {log.status}
                  </span>
                  <span className="text-slate-500">{log.waktu}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
