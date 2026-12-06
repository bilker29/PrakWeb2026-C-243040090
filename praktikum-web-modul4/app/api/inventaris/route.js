import { NextResponse } from 'next/server';
import { getSemuaInventaris, KONDISI_VALID } from '@/lib/inventarisStore';

// GET /api/inventaris
// Mendukung query: ?cari=...&kategori=...&ukm=...&tersedia=true|false
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const kataKunci = (searchParams.get('cari') || '').trim().toLowerCase();
  const kategori = (searchParams.get('kategori') || '').trim();
  const ukm = (searchParams.get('ukm') || '').trim();
  const tersediaParam = (searchParams.get('tersedia') || '').trim().toLowerCase();

  let hasil = getSemuaInventaris();

  if (kataKunci) {
    hasil = hasil.filter(
      (item) =>
        item.nama.toLowerCase().includes(kataKunci) ||
        item.ukm.toLowerCase().includes(kataKunci) ||
        item.lokasi.toLowerCase().includes(kataKunci)
    );
  }

  if (kategori && kategori !== 'Semua') {
    hasil = hasil.filter(
      (item) => item.kategori.toLowerCase() === kategori.toLowerCase()
    );
  }

  if (ukm && ukm !== 'Semua') {
    hasil = hasil.filter((item) => item.ukm.toLowerCase() === ukm.toLowerCase());
  }

  if (tersediaParam === 'true' || tersediaParam === 'false') {
    const target = tersediaParam === 'true';
    hasil = hasil.filter((item) => item.tersedia === target);
  }

  const totalUnit = hasil.reduce((acc, item) => acc + item.jumlah, 0);
  const siapPinjam = hasil.filter((item) => item.tersedia).length;

  return NextResponse.json(
    {
      total: hasil.length,
      ringkasan: {
        totalUnit,
        siapPinjam,
        sedangDipinjam: hasil.length - siapPinjam,
      },
      data: hasil,
    },
    { status: 200 }
  );
}

// POST /api/inventaris
export async function POST(request) {
  try {
    const body = await request.json();
    const nama = typeof body.nama === 'string' ? body.nama.trim() : '';
    const ukm = typeof body.ukm === 'string' ? body.ukm.trim() : '';
    const kategori = typeof body.kategori === 'string' ? body.kategori.trim() : '';
    const lokasi =
      typeof body.lokasi === 'string' && body.lokasi.trim()
        ? body.lokasi.trim()
        : `Sekretariat ${ukm || 'UKM'}`;
    const jumlah = Number(body.jumlah);
    const kondisi =
      typeof body.kondisi === 'string' && body.kondisi.trim()
        ? body.kondisi.trim()
        : 'Baik';

    if (!nama || !ukm || !kategori || !Number.isInteger(jumlah) || jumlah <= 0) {
      return NextResponse.json(
        {
          pesan:
            'Nama barang, nama UKM, kategori, dan jumlah unit (bilangan bulat > 0) wajib diisi.',
        },
        { status: 400 }
      );
    }

    if (!KONDISI_VALID.includes(kondisi)) {
      return NextResponse.json(
        {
          pesan: `Kondisi harus salah satu dari: ${KONDISI_VALID.join(', ')}.`,
        },
        { status: 400 }
      );
    }

    const daftar = getSemuaInventaris();
    const idBaru = daftar.length > 0 ? Math.max(...daftar.map((i) => i.id)) + 1 : 1;

    const itemBaru = {
      id: idBaru,
      nama,
      ukm,
      kategori,
      jumlah,
      kondisi,
      lokasi,
      tersedia: typeof body.tersedia === 'boolean' ? body.tersedia : kondisi === 'Baik',
    };

    daftar.push(itemBaru);

    return NextResponse.json(
      { pesan: 'Barang inventaris berhasil ditambahkan.', data: itemBaru },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { pesan: 'Format body JSON tidak valid.' },
      { status: 400 }
    );
  }
}
