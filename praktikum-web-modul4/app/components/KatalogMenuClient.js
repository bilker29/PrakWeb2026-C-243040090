'use client';

import { useEffect, useState } from 'react';

const KATEGORI_LIST = ['Semua', 'Kopi', 'Non-Kopi', 'Frappe', 'Camilan'];

const KATEGORI_IKON = {
  Kopi: '☕',
  'Non-Kopi': '🍵',
  Frappe: '🥤',
  Camilan: '🥐',
};

export default function KatalogMenuClient() {
  const [daftarMenu, setDaftarMenu] = useState([]);
  const [cari, setCari] = useState('');
  const [filterKategori, setFilterKategori] = useState('Semua');
  const [nama, setNama] = useState('');
  const [kategori, setKategori] = useState('Kopi');
  const [harga, setHarga] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [pesanError, setPesanError] = useState('');
  const [toast, setToast] = useState(null);

  // State untuk Latihan 1: Edit Harga Menu (PATCH /api/menu/[id])
  const [editingId, setEditingId] = useState(null);
  const [hargaEdit, setHargaEdit] = useState('');
  const [savingEditId, setSavingEditId] = useState(null);

  function tampilkanToast(pesan, tipe = 'sukses') {
    setToast({ pesan, tipe });
    setTimeout(() => {
      setToast((prev) => (prev?.pesan === pesan ? null : prev));
    }, 3200);
  }

  async function muatMenu(kata = cari, kat = filterKategori) {
    setLoading(true);
    setPesanError('');
    try {
      const params = new URLSearchParams();
      if (kata.trim()) params.set('cari', kata.trim());
      if (kat !== 'Semua') params.set('kategori', kat);
      const res = await fetch(`/api/menu?${params.toString()}`);
      if (!res.ok) throw new Error('Gagal memuat daftar menu.');
      const json = await res.json();
      setDaftarMenu(json.data);
    } catch (err) {
      setPesanError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    async function ambilAwal() {
      try {
        const res = await fetch('/api/menu');
        if (!res.ok) throw new Error('Gagal memuat daftar menu.');
        const json = await res.json();
        setDaftarMenu(json.data);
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
      const res = await fetch('/api/menu', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nama, kategori, harga: Number(harga) }),
      });
      const json = await res.json();
      if (!res.ok) {
        setPesanError(json.pesan || 'Gagal menambahkan menu.');
        return;
      }
      setNama('');
      setHarga('');
      tampilkanToast(`Menu "${json.data.nama}" ditambahkan (201 Created)`);
      await muatMenu(cari, filterKategori);
    } finally {
      setSubmitting(false);
    }
  }

  async function handleToggleStatus(menu) {
    setPesanError('');
    const res = await fetch(`/api/menu/${menu.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ tersedia: !menu.tersedia }),
    });
    const json = await res.json();
    if (!res.ok) {
      setPesanError(json.pesan || 'Gagal memperbarui status.');
      return;
    }
    tampilkanToast(
      `Status "${menu.nama}" diubah menjadi ${!menu.tersedia ? 'Tersedia' : 'Habis'} (200 OK)`
    );
    await muatMenu(cari, filterKategori);
  }

  function mulaiEditHarga(menu) {
    setEditingId(menu.id);
    setHargaEdit(String(menu.harga));
    setPesanError('');
  }

  async function handleSimpanHarga(e, menu) {
    e.preventDefault();
    setPesanError('');
    const nominal = Number(hargaEdit);
    if (!nominal || nominal <= 0) {
      setPesanError('Harga baru harus lebih dari Rp 0.');
      return;
    }

    setSavingEditId(menu.id);
    try {
      const res = await fetch(`/api/menu/${menu.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ harga: nominal }),
      });
      const json = await res.json();
      if (!res.ok) {
        setPesanError(json.pesan || 'Gagal memperbarui harga menu.');
        return;
      }
      setEditingId(null);
      setHargaEdit('');
      tampilkanToast(
        `Harga "${menu.nama}" diubah menjadi Rp ${nominal.toLocaleString('id-ID')} (200 OK)`
      );
      await muatMenu(cari, filterKategori);
    } finally {
      setSavingEditId(null);
    }
  }

  async function handleHapus(menu) {
    setPesanError('');
    const res = await fetch(`/api/menu/${menu.id}`, { method: 'DELETE' });
    const json = await res.json();
    if (!res.ok) {
      setPesanError(json.pesan || 'Gagal menghapus menu.');
      return;
    }
    tampilkanToast(`Menu "${menu.nama}" dihapus (200 OK)`, 'info');
    await muatMenu(cari, filterKategori);
  }

  const totalTersedia = daftarMenu.filter((m) => m.tersedia).length;

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Toast Feedback */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-2xl border border-stone-800/10 bg-stone-900 px-4 py-3 text-sm font-medium text-white shadow-xl animate-slide-up"
        >
          <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
          <span>{toast.pesan}</span>
        </div>
      )}

      {/* Hero Banner KopiKampus */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-stone-900 via-stone-800 to-amber-950 p-7 text-white shadow-lg sm:p-9">
        <div className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-amber-500/15 blur-3xl animate-float" />
        <div className="pointer-events-none absolute -bottom-16 left-1/3 h-48 w-48 rounded-full bg-amber-300/10 blur-3xl" />

        <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="space-y-2.5">
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/25 bg-amber-400/15 px-3.5 py-1 text-xs font-semibold text-amber-200 backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-amber-400 animate-pulse" />
              Next.js 16 Route Handlers CRUD + Latihan 1
            </span>
            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              Manajemen Menu KopiKampus
            </h1>
            <p className="max-w-xl text-sm leading-relaxed text-stone-300">
              Kelola daftar minuman dan camilan kedai secara real-time melalui endpoint{' '}
              <code className="rounded-md bg-white/10 px-1.5 py-0.5 font-mono text-xs text-amber-200">
                /api/menu
              </code>{' '}
              dan{' '}
              <code className="rounded-md bg-white/10 px-1.5 py-0.5 font-mono text-xs text-amber-200">
                /api/menu/[id]
              </code>
              . Mendukung tambah menu, edit harga, ubah status, dan hapus data.
            </p>
          </div>

          {/* Ringkasan KPI */}
          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-center backdrop-blur-md transition-transform duration-300 hover:-translate-y-1">
              <div className="text-2xl font-extrabold text-white">{daftarMenu.length}</div>
              <div className="text-[10px] font-bold tracking-wider text-stone-300">TOTAL MENU</div>
            </div>
            <div className="rounded-2xl border border-emerald-400/25 bg-emerald-500/15 px-4 py-3 text-center backdrop-blur-md transition-transform duration-300 hover:-translate-y-1">
              <div className="text-2xl font-extrabold text-emerald-300">{totalTersedia}</div>
              <div className="text-[10px] font-bold tracking-wider text-emerald-200">TERSEDIA</div>
            </div>
            <div className="rounded-2xl border border-amber-400/25 bg-amber-500/15 px-4 py-3 text-center backdrop-blur-md transition-transform duration-300 hover:-translate-y-1">
              <div className="text-2xl font-extrabold text-amber-300">
                {daftarMenu.length - totalTersedia}
              </div>
              <div className="text-[10px] font-bold tracking-wider text-amber-200">HABIS</div>
            </div>
          </div>
        </div>
      </section>

      {/* Form Tambah Menu */}
      <form
        onSubmit={handleTambah}
        className="rounded-2xl border border-stone-200/90 bg-white p-6 shadow-sm space-y-4 transition-all duration-300 hover:shadow-md"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-sm font-bold text-stone-900">
            Tambah Menu Baru{' '}
            <span className="ml-1 rounded-md bg-stone-100 px-2 py-0.5 font-mono text-xs font-semibold text-amber-700">
              POST /api/menu
            </span>
          </h2>
          <span className="text-xs text-stone-500">Validasi otomatis status 400 bila kosong</span>
        </div>

        <div className="grid gap-3 md:grid-cols-4">
          <input
            type="text"
            placeholder="Nama menu (mis. Caramel Macchiato)"
            value={nama}
            onChange={(e) => setNama(e.target.value)}
            className="rounded-xl border border-stone-300 bg-stone-50/70 px-3.5 py-2.5 text-sm transition-all focus:border-amber-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/20"
          />
          <select
            value={kategori}
            onChange={(e) => setKategori(e.target.value)}
            className="rounded-xl border border-stone-300 bg-stone-50/70 px-3.5 py-2.5 text-sm transition-all focus:border-amber-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/20"
          >
            <option value="Kopi">Kopi</option>
            <option value="Non-Kopi">Non-Kopi</option>
            <option value="Frappe">Frappe</option>
            <option value="Camilan">Camilan</option>
          </select>
          <input
            type="number"
            placeholder="Harga (Rp)"
            value={harga}
            onChange={(e) => setHarga(e.target.value)}
            className="rounded-xl border border-stone-300 bg-stone-50/70 px-3.5 py-2.5 text-sm transition-all focus:border-amber-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/20"
          />
          <button
            type="submit"
            disabled={submitting}
            className="rounded-xl bg-stone-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-amber-900 hover:shadow active:translate-y-0 disabled:opacity-60"
          >
            {submitting ? 'Menyimpan...' : '+ Simpan Menu'}
          </button>
        </div>
      </form>

      {/* Pencarian & Filter Kategori */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-1 min-w-[240px] gap-2">
          <input
            type="text"
            placeholder="Cari nama menu, misalnya latte atau matcha..."
            value={cari}
            onChange={(e) => setCari(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && muatMenu(cari, filterKategori)}
            className="flex-1 rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-sm shadow-sm transition-all focus:border-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
          />
          <button
            type="button"
            onClick={() => muatMenu(cari, filterKategori)}
            className="rounded-xl bg-stone-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-stone-800 active:translate-y-0"
          >
            Cari
          </button>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {KATEGORI_LIST.map((kat) => (
            <button
              key={kat}
              type="button"
              onClick={() => {
                setFilterKategori(kat);
                muatMenu(cari, kat);
              }}
              className={`rounded-full px-4 py-2 text-xs font-semibold border transition-all duration-200 ${
                filterKategori === kat
                  ? 'bg-stone-900 text-white border-stone-900 shadow-sm scale-[1.03]'
                  : 'bg-white text-stone-700 border-stone-300 hover:bg-stone-100'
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

      {/* Daftar Kartu Menu */}
      {loading ? (
        <div className="grid gap-4 md:grid-cols-2">
          {[1, 2, 3, 4].map((n) => (
            <div
              key={n}
              className="h-44 rounded-2xl border border-stone-200/70 bg-white p-5 shimmer-bg"
            />
          ))}
        </div>
      ) : daftarMenu.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-stone-300 bg-white/70 p-12 text-center text-sm text-stone-500 animate-fade-in">
          <div className="text-3xl mb-2">☕</div>
          Tidak ada menu yang cocok dengan pencarian atau filter.
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {daftarMenu.map((menu, index) => {
            const isEditing = editingId === menu.id;
            return (
              <div
                key={menu.id}
                style={{ animationDelay: `${index * 60}ms` }}
                className="group rounded-2xl border border-stone-200/90 bg-white p-5 shadow-sm flex flex-col justify-between gap-4 transition-all duration-300 hover:-translate-y-1 hover:border-amber-300/90 hover:shadow-md animate-slide-up"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-stone-100 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-stone-600 transition-colors group-hover:bg-amber-50 group-hover:text-amber-900">
                      <span>{KATEGORI_IKON[menu.kategori] || '🍽️'}</span>
                      <span>{menu.kategori}</span>
                      <span className="text-stone-400">• #{menu.id}</span>
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                        menu.tersedia
                          ? 'bg-emerald-100/80 text-emerald-800'
                          : 'bg-amber-100/80 text-amber-800'
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          menu.tersedia ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'
                        }`}
                      />
                      {menu.tersedia ? 'Tersedia' : 'Habis'}
                    </span>
                  </div>

                  <h3 className="mt-3 text-lg font-bold text-stone-900 transition-colors group-hover:text-amber-900">
                    {menu.nama}
                  </h3>

                  {isEditing ? (
                    <form
                      onSubmit={(e) => handleSimpanHarga(e, menu)}
                      className="mt-2.5 flex flex-wrap items-center gap-2 rounded-xl border border-amber-200 bg-amber-50/60 p-2.5 animate-fade-in"
                    >
                      <span className="text-xs font-bold text-amber-900">Rp</span>
                      <input
                        type="number"
                        min="1"
                        autoFocus
                        value={hargaEdit}
                        onChange={(e) => setHargaEdit(e.target.value)}
                        className="w-32 flex-1 rounded-lg border border-amber-300 bg-white px-2.5 py-1.5 text-sm font-semibold text-stone-900 focus:border-amber-600 focus:outline-none"
                        placeholder="Harga baru"
                      />
                      <button
                        type="submit"
                        disabled={savingEditId === menu.id}
                        className="rounded-lg bg-amber-700 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-amber-800 disabled:opacity-60"
                      >
                        {savingEditId === menu.id ? 'Simpan...' : 'Simpan Harga'}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setEditingId(null);
                          setHargaEdit('');
                        }}
                        className="rounded-lg border border-stone-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-stone-700 transition hover:bg-stone-100"
                      >
                        Batal
                      </button>
                    </form>
                  ) : (
                    <div className="mt-1 flex items-center justify-between">
                      <p className="text-base font-extrabold text-amber-800">
                        Rp {menu.harga.toLocaleString('id-ID')}
                      </p>
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap gap-2 border-t border-stone-100 pt-3.5">
                  <button
                    type="button"
                    onClick={() => handleToggleStatus(menu)}
                    className="flex-1 rounded-xl border border-stone-300 px-3 py-2 text-xs font-semibold text-stone-800 transition-all duration-200 hover:bg-stone-100 active:scale-[0.98]"
                  >
                    {menu.tersedia ? 'Tandai Habis' : 'Tandai Tersedia'}
                  </button>
                  <button
                    type="button"
                    onClick={() => (isEditing ? setEditingId(null) : mulaiEditHarga(menu))}
                    className="rounded-xl border border-amber-300 bg-amber-50/70 px-3 py-2 text-xs font-semibold text-amber-900 transition-all duration-200 hover:bg-amber-100 active:scale-[0.98]"
                  >
                    {isEditing ? 'Tutup Edit' : '✏️ Edit Harga'}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleHapus(menu)}
                    className="rounded-xl bg-red-50 px-3.5 py-2 text-xs font-semibold text-red-700 transition-all duration-200 hover:bg-red-100 active:scale-[0.98]"
                  >
                    Hapus
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
