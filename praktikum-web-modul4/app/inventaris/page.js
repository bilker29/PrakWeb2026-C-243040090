import InventarisClient from '../components/InventarisClient';

export const metadata = {
  title: 'Inventaris UKM UNPAS — Modul 4 Praktikum Web',
  description:
    'Sistem Inventaris Perlengkapan UKM Kampus UNPAS terhubung dengan Route Handlers /api/inventaris.',
};

export default function InventarisPage() {
  return <InventarisClient />;
}
