// app/kontak/page.js
import Link from 'next/link';

export const metadata = {
  title: 'Kontak Layanan Kampus — BacaKampus & UKM Hub',
  description:
    'Alamat resmi, jam pelayanan, dan nomor kontak layanan kampus Universitas Pasundan.',
};

export default function KontakPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Kontak &amp; Jam Pelayanan Kampus
        </h1>
        <p className="mt-2 text-slate-600">
          Memerlukan bantuan pencarian referensi buku mata kuliah atau informasi
          kegiatan UKM di Universitas Pasundan? Hubungi layanan kampus kami di
          bawah ini.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        {/* Kartu Jam Pelayanan */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-xl">
              🕒
            </span>
            <h2 className="text-lg font-semibold text-slate-900">
              Jam Pelayanan
            </h2>
          </div>
          <ul className="mt-4 space-y-2 text-sm text-slate-600">
            <li className="flex justify-between border-b border-slate-100 pb-2">
              <span className="font-medium text-slate-700">Senin – Jumat</span>
              <span>08.00 – 16.30 WIB</span>
            </li>
            <li className="flex justify-between border-b border-slate-100 pb-2">
              <span className="font-medium text-slate-700">Istirahat</span>
              <span>12.00 – 13.00 WIB</span>
            </li>
            <li className="flex justify-between text-slate-400">
              <span className="font-medium">Sabtu, Minggu &amp; Libur</span>
              <span className="font-semibold text-rose-500">Tutup</span>
            </li>
          </ul>
        </div>

        {/* Kartu Informasi Kontak & Alamat */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-xl">
              📍
            </span>
            <h2 className="text-lg font-semibold text-slate-900">
              Alamat &amp; Nomor Kontak
            </h2>
          </div>
          <div className="mt-4 space-y-3 text-sm text-slate-600">
            <div>
              <p className="font-semibold text-slate-900">
                Universitas Pasundan — Kampus IV Setiabudhi
              </p>
              <p className="text-xs text-slate-500">
                Layanan Ruang Baca &amp; Informasi Kemahasiswaan
              </p>
            </div>
            <div className="space-y-2 border-t border-slate-100 pt-3">
              <p className="flex items-center gap-2">
                <span className="text-slate-400">📞</span>
                <span className="font-medium text-slate-800">
                  +62 851-1706-1962
                </span>
              </p>
              <p className="flex items-start gap-2">
                <span className="text-slate-400">📍</span>
                <span>
                  Jl. Dr. Setiabudi No.193, Gegerkalong, Kec. Sukasari, Kota
                  Bandung, Jawa Barat 40153
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Kembali ke Katalog atau Uji 404 */}
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 text-center">
        <h3 className="font-semibold text-slate-900">
          Jelajahi Layanan atau Uji Penanganan Error 404
        </h3>
        <p className="mt-1 text-sm text-slate-600">
          Buka katalog buku mata kuliah, direktori UKM UNPAS, atau uji rute
          404 kustom secara langsung.
        </p>
        <div className="mt-4 flex flex-wrap justify-center gap-3">
          <Link
            href="/buku"
            className="rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            Lihat Katalog Buku
          </Link>
          <Link
            href="/ukm"
            className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
          >
            Lihat Direktori UKM
          </Link>
          <Link
            href="/buku/tidak-ada"
            className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
          >
            Uji 404 (/buku/tidak-ada)
          </Link>
          <Link
            href="/ukm/tidak-ada"
            className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
          >
            Uji 404 (/ukm/tidak-ada)
          </Link>
        </div>
      </div>
    </div>
  );
}
