// app/ukm/page.js
import { daftarUKM } from '@/data/ukm';
import FilterUKM from '@/components/FilterUKM';

export const metadata = {
  title: 'Direktori Unit Kegiatan Mahasiswa — UKM UNPAS Hub',
  description:
    'Daftar lengkap 10 UKM dan Organisasi Mahasiswa resmi di Universitas Pasundan.',
};

export default function DirektoriUKMPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900">
          Direktori UKM &amp; Organisasi Mahasiswa UNPAS
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Jelajahi 10 organisasi dan Unit Kegiatan Mahasiswa resmi Universitas
          Pasundan — gunakan filter bidang atau kotak pencarian untuk menemukan
          kegiatan yang sesuai dengan minatmu.
        </p>
      </div>

      {/* Client Component: Filter & Search UKM */}
      <FilterUKM daftarUKM={daftarUKM} />
    </div>
  );
}
