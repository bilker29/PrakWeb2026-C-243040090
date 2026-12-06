const dataAwal = [
  { id: 1, nama: 'Palm Sugar Latte', kategori: 'Kopi', harga: 22000, tersedia: true },
  { id: 2, nama: 'Iced Long Black (Americano)', kategori: 'Kopi', harga: 20000, tersedia: true },
  { id: 3, nama: 'Butter Croissant (Say Bread)', kategori: 'Camilan', harga: 18000, tersedia: false },
  { id: 4, nama: 'Iced Cappuccino Coffee Jelly', kategori: 'Kopi', harga: 25000, tersedia: true },
  { id: 5, nama: 'Iced Signature Chocolate', kategori: 'Non-Kopi', harga: 25000, tersedia: true },
  { id: 6, nama: 'Iced Matcha Green Tea', kategori: 'Non-Kopi', harga: 25000, tersedia: true },
  { id: 7, nama: 'Matcha Frappe', kategori: 'Frappe', harga: 30000, tersedia: true },
  { id: 8, nama: 'Cookies & Cream Frappe', kategori: 'Frappe', harga: 30000, tersedia: true },
  { id: 9, nama: 'Avocadofee Frappe', kategori: 'Frappe', harga: 30000, tersedia: false },
  { id: 10, nama: 'Choco Topping Pie (Say Bread)', kategori: 'Camilan', harga: 12000, tersedia: true },
];

if (!globalThis.daftarMenuStore) {
  globalThis.daftarMenuStore = [...dataAwal];
}

export function getSemuaMenu() {
  return globalThis.daftarMenuStore;
}

export function setSemuaMenu(daftarBaru) {
  globalThis.daftarMenuStore = daftarBaru;
}
