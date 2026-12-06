import { NextResponse } from 'next/server';
import { getSemuaMenu, setSemuaMenu } from '@/lib/menuStore';

function parseId(rawId) {
  const num = Number(rawId);
  return Number.isInteger(num) && num > 0 ? num : null;
}

// GET /api/menu/:id
export async function GET(_request, { params }) {
  const { id } = await params; // Wajib await params di Next.js 16
  const numericId = parseId(id);
  const menu = numericId ? getSemuaMenu().find((m) => m.id === numericId) : null;

  if (!menu) {
    return NextResponse.json(
      { pesan: `Menu dengan ID ${id} tidak ditemukan.` },
      { status: 404 }
    );
  }
  return NextResponse.json({ data: menu }, { status: 200 });
}

// PATCH /api/menu/:id (mendukung ubah status tersedia, edit harga, atau nama)
export async function PATCH(request, { params }) {
  const { id } = await params;
  const numericId = parseId(id);
  const menu = numericId ? getSemuaMenu().find((m) => m.id === numericId) : null;

  if (!menu) {
    return NextResponse.json(
      { pesan: `Menu dengan ID ${id} tidak ditemukan.` },
      { status: 404 }
    );
  }

  try {
    const body = await request.json();

    if (body.harga !== undefined) {
      const hargaBaru = Number(body.harga);
      if (Number.isNaN(hargaBaru) || hargaBaru <= 0) {
        return NextResponse.json(
          { pesan: 'Harga menu harus berupa angka lebih dari 0.' },
          { status: 400 }
        );
      }
      menu.harga = hargaBaru;
    }

    if (body.tersedia !== undefined) {
      if (typeof body.tersedia !== 'boolean') {
        return NextResponse.json(
          { pesan: 'Status tersedia harus bernilai boolean (true/false).' },
          { status: 400 }
        );
      }
      menu.tersedia = body.tersedia;
    }

    if (typeof body.nama === 'string' && body.nama.trim()) {
      menu.nama = body.nama.trim();
    }

    return NextResponse.json(
      { pesan: 'Data menu berhasil diperbarui.', data: menu },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { pesan: 'Format JSON tidak valid.' },
      { status: 400 }
    );
  }
}

// DELETE /api/menu/:id
export async function DELETE(_request, { params }) {
  const { id } = await params;
  const numericId = parseId(id);
  const daftarMenu = getSemuaMenu();
  const ada = numericId ? daftarMenu.some((m) => m.id === numericId) : false;

  if (!ada) {
    return NextResponse.json(
      { pesan: `Menu dengan ID ${id} tidak ditemukan.` },
      { status: 404 }
    );
  }

  setSemuaMenu(daftarMenu.filter((m) => m.id !== numericId));
  return NextResponse.json(
    { pesan: `Menu dengan ID ${id} berhasil dihapus.` },
    { status: 200 }
  );
}
