// app/tentang/page.js
import Link from 'next/link';

export const metadata = {
  title: 'Tentang Layanan & Kampus — BacaKampus & UKM Hub',
  description:
    'Profil ruang baca BacaKampus, layanan mahasiswa, dan pembinaan UKM Universitas Pasundan.',
};

export default function TentangPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Tentang BacaKampus &amp; UKM UNPAS Hub
        </h1>
        <p className="mt-2 leading-relaxed text-slate-600">
          Portal ini menggabungkan katalog buku ruang baca Teknik Informatika
          yang terhubung dengan 10 mata kuliah aktif semester berjalan
          (Intelegensia Buatan, IoT, Perancangan Sistem, Praktikum Pemrograman
          II, Praktikum SBO, Praktikum Web, Sistem Operasi Lanjut, Verifikasi &amp;
          Validasi Perangkat Lunak, Bahasa Inggris, dan Technopreneurship) serta
          direktori lengkap 10 UKM &amp; Organisasi Mahasiswa Universitas
          Pasundan.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="font-semibold text-slate-900">Jam Pelayanan Kampus</h2>
          <ul className="mt-2 space-y-1 text-sm text-slate-600">
            <li>Senin - Jumat: 08.00 - 16.30 WIB</li>
            <li>Istirahat: 12.00 - 13.00 WIB</li>
            <li>Sabtu, Minggu &amp; Hari Libur: Tutup</li>
          </ul>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="font-semibold text-slate-900">
            Lokasi &amp; Kontak Kampus
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Jl. Dr. Setiabudi No.193, Gegerkalong, Kec. Sukasari, Kota Bandung,
            Jawa Barat 40153.
          </p>
          <p className="mt-2 text-xs font-medium text-indigo-700">
            No Kontak: +62 851-1706-1962
          </p>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="font-semibold text-slate-900">
          Area Kampus Universitas Pasundan
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Aktivitas kemahasiswaan seperti DKM (Masjid Ulul Abshor, Ulul Ilmi,
          Ulul Albaab) dan unit usaha Kopma Unpas tersebar di Kampus Lengkong,
          Kampus Tamansari, dan Kampus Setiabudhi.
        </p>
      </div>

      <div className="flex flex-wrap gap-3">
        <Link
          href="/buku"
          className="inline-block rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
        >
          Jelajahi Katalog Buku
        </Link>
        <Link
          href="/ukm"
          className="inline-block rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
        >
          Lihat Direktori UKM
        </Link>
      </div>
    </div>
  );
}
