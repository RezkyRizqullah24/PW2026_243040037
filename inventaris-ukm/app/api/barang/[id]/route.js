import { NextResponse } from 'next/server';
import { getSemuaBarang, setSemuaBarang, KONDISI } from '@/lib/barangStore';

function tidakDitemukan(id) {
  return NextResponse.json({ pesan: `Barang dengan ID ${id} tidak ditemukan.` }, { status: 404 });
}

// GET /api/barang/:id
export async function GET(_request, { params }) {
  const { id } = await params; // Wajib await params di Next.js 16
  const barang = getSemuaBarang().find((b) => b.id === Number(id));

  if (!barang) return tidakDitemukan(id);

  return NextResponse.json({ data: barang }, { status: 200 });
}

// PATCH /api/barang/:id  (ubah jumlah dan/atau kondisi)
export async function PATCH(request, { params }) {
  const { id } = await params;
  const barang = getSemuaBarang().find((b) => b.id === Number(id));

  if (!barang) return tidakDitemukan(id);

  try {
    const body = await request.json();
    const perubahan = {};

    if ('jumlah' in body) {
      if (!Number.isInteger(body.jumlah) || body.jumlah < 0) {
        return NextResponse.json(
          { pesan: 'Jumlah harus berupa bilangan bulat 0 atau lebih.' },
          { status: 400 }
        );
      }
      perubahan.jumlah = body.jumlah;
    }
    if ('kondisi' in body) {
      if (!KONDISI.includes(body.kondisi)) {
        return NextResponse.json(
          { pesan: `Kondisi harus salah satu dari: ${KONDISI.join(', ')}.` },
          { status: 400 }
        );
      }
      perubahan.kondisi = body.kondisi;
    }
    if (Object.keys(perubahan).length === 0) {
      return NextResponse.json(
        { pesan: 'Kirim minimal satu field: jumlah atau kondisi.' },
        { status: 400 }
      );
    }

    Object.assign(barang, perubahan);

    return NextResponse.json(
      { pesan: 'Data barang berhasil diperbarui.', data: barang },
      { status: 200 }
    );
  } catch {
    return NextResponse.json({ pesan: 'Format JSON tidak valid.' }, { status: 400 });
  }
}

// DELETE /api/barang/:id
export async function DELETE(_request, { params }) {
  const { id } = await params;
  const daftarBarang = getSemuaBarang();
  const ada = daftarBarang.some((b) => b.id === Number(id));

  if (!ada) return tidakDitemukan(id);

  setSemuaBarang(daftarBarang.filter((b) => b.id !== Number(id)));
  return NextResponse.json({ pesan: `Barang dengan ID ${id} berhasil dihapus.` }, { status: 200 });
}
