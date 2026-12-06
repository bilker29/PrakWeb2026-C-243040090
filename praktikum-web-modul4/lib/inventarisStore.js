const dataAwalInventaris = [
  {
    id: 1,
    nama: 'Kamera Mirrorless Sony A6400',
    ukm: 'LPM Jumpa',
    kategori: 'Dokumentasi',
    jumlah: 3,
    kondisi: 'Baik',
    lokasi: 'Sekretariat Jumpa Lt. 2',
    tersedia: true,
  },
  {
    id: 2,
    nama: 'Tenda Dome Kapasitas 4 Orang',
    ukm: 'Mapak Alam',
    kategori: 'Outdoor',
    jumlah: 6,
    kondisi: 'Baik',
    lokasi: 'Gudang Logistik Mapak Alam',
    tersedia: true,
  },
  {
    id: 3,
    nama: 'Mixer Audio & Sound System Portable',
    ukm: 'LISMA',
    kategori: 'Audio & Panggung',
    jumlah: 2,
    kondisi: 'Perlu Servis',
    lokasi: 'Studio Musik LISMA',
    tersedia: false,
  },
  {
    id: 4,
    nama: 'Tas P3K & Tandu Evakuasi Lapangan',
    ukm: 'KSR PMI',
    kategori: 'Medis',
    jumlah: 4,
    kondisi: 'Baik',
    lokasi: 'Posko KSR Student Center',
    tersedia: true,
  },
  {
    id: 5,
    nama: 'Proyektor Epson Full HD 3600 Lumens',
    ukm: 'BEM Unpas',
    kategori: 'Multimedia',
    jumlah: 2,
    kondisi: 'Baik',
    lokasi: 'Ruang Rapat BEM Setiabudi',
    tersedia: true,
  },
  {
    id: 6,
    nama: 'Set Raket & Net Badminton Turnamen',
    ukm: 'KOM',
    kategori: 'Olahraga',
    jumlah: 8,
    kondisi: 'Baik',
    lokasi: 'GOR Mini Kampus IV',
    tersedia: false,
  },
];

if (!globalThis.inventarisUkmStore) {
  globalThis.inventarisUkmStore = dataAwalInventaris.map((item) => ({ ...item }));
}

export const KONDISI_VALID = ['Baik', 'Perlu Servis', 'Rusak'];

export function getSemuaInventaris() {
  return globalThis.inventarisUkmStore;
}

export function setSemuaInventaris(daftarBaru) {
  globalThis.inventarisUkmStore = daftarBaru;
}
