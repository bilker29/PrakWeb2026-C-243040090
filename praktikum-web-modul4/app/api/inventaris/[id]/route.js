import { NextResponse } from 'next/server';
import {
  getSemuaInventaris,
  setSemuaInventaris,
  KONDISI_VALID,
} from '@/lib/inventarisStore';

function parseId(rawId) {
  const num = Number(rawId);
  return Number.isInteger(num) && num > 0 ? num : null;
}

// GET /api/inventaris/:id
export async function GET(_request, { params }) {
  const { id } = await params; // Wajib await params di Next.js 16
  const numericId = parseId(id);
  const item = numericId
    ? getSemuaInventaris().find((i) => i.id === numericId)
    : null;

  if (!item) {
    return NextResponse.json(
      { pesan: `Barang inventaris dengan ID ${id} tidak ditemukan.` },
      { status: 404 }
    );
  }

  return NextResponse.json({ data: item }, { status: 200 });
}

// PATCH /api/inventaris/:id
export async function PATCH(request, { params }) {
  const { id } = await params;
  const numericId = parseId(id);
  const item = numericId
    ? getSemuaInventaris().find((i) => i.id === numericId)
    : null;

  if (!item) {
    return NextResponse.json(
      { pesan: `Barang inventaris dengan ID ${id} tidak ditemukan.` },
      { status: 404 }
    );
  }

  try {
    const body = await request.json();
    let adaPerubahan = false;

    if (body.tersedia !== undefined) {
      if (typeof body.tersedia !== 'boolean') {
        return NextResponse.json(
          { pesan: 'Field "tersedia" harus bernilai boolean (true/false).' },
          { status: 400 }
        );
      }
      item.tersedia = body.tersedia;
      adaPerubahan = true;
    }

    if (body.jumlah !== undefined) {
      const jumlahBaru = Number(body.jumlah);
      if (!Number.isInteger(jumlahBaru) || jumlahBaru <= 0) {
        return NextResponse.json(
          { pesan: 'Field "jumlah" harus berupa bilangan bulat lebih dari 0.' },
          { status: 400 }
        );
      }
      item.jumlah = jumlahBaru;
      adaPerubahan = true;
    }

    if (body.kondisi !== undefined) {
      if (!KONDISI_VALID.includes(body.kondisi)) {
        return NextResponse.json(
          {
            pesan: `Field "kondisi" harus salah satu dari: ${KONDISI_VALID.join(', ')}.`,
          },
          { status: 400 }
        );
      }
      item.kondisi = body.kondisi;
      adaPerubahan = true;
    }

    if (body.nama !== undefined) {
      if (typeof body.nama !== 'string' || !body.nama.trim()) {
        return NextResponse.json(
          { pesan: 'Field "nama" tidak boleh kosong.' },
          { status: 400 }
        );
      }
      item.nama = body.nama.trim();
      adaPerubahan = true;
    }

    if (body.lokasi !== undefined) {
      if (typeof body.lokasi !== 'string' || !body.lokasi.trim()) {
        return NextResponse.json(
          { pesan: 'Field "lokasi" tidak boleh kosong.' },
          { status: 400 }
        );
      }
      item.lokasi = body.lokasi.trim();
      adaPerubahan = true;
    }

    if (!adaPerubahan) {
      return NextResponse.json(
        {
          pesan:
            'Sertakan minimal satu field yang ingin diperbarui (tersedia, jumlah, kondisi, nama, atau lokasi).',
        },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { pesan: 'Data inventaris berhasil diperbarui.', data: item },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { pesan: 'Format body JSON tidak valid.' },
      { status: 400 }
    );
  }
}

// DELETE /api/inventaris/:id
export async function DELETE(_request, { params }) {
  const { id } = await params;
  const numericId = parseId(id);
  const daftar = getSemuaInventaris();
  const ada = numericId ? daftar.some((i) => i.id === numericId) : false;

  if (!ada) {
    return NextResponse.json(
      { pesan: `Barang inventaris dengan ID ${id} tidak ditemukan.` },
      { status: 404 }
    );
  }

  setSemuaInventaris(daftar.filter((i) => i.id !== numericId));

  return NextResponse.json(
    { pesan: `Barang inventaris dengan ID ${id} berhasil dihapus.` },
    { status: 200 }
  );
}
