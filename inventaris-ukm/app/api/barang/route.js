import { NextResponse } from 'next/server';
import { getSemuaBarang, KATEGORI } from '@/lib/barangStore';

// GET /api/barang, /api/barang?cari=bola, atau /api/barang?kategori=Olahraga
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const kataKunci = (searchParams.get('cari') || '').trim().toLowerCase();
  const kategori = (searchParams.get('kategori') || '').trim();

  let hasil = getSemuaBarang();

  if (kataKunci) {
    hasil = hasil.filter(
      (b) => b.nama.toLowerCase().includes(kataKunci) || b.ukm.toLowerCase().includes(kataKunci)
    );
  }
  if (kategori && kategori !== 'Semua') {
    hasil = hasil.filter((b) => b.kategori.toLowerCase() === kategori.toLowerCase());
  }

  return NextResponse.json({ total: hasil.length, data: hasil }, { status: 200 });
}

// POST /api/barang untuk menambah barang baru (dengan validasi -> 400)
export async function POST(request) {
  try {
    const body = await request.json();
    const nama = typeof body.nama === 'string' ? body.nama.trim() : '';
    const kategori = typeof body.kategori === 'string' && body.kategori.trim() ? body.kategori.trim() : 'Perlengkapan';
    const ukm = typeof body.ukm === 'string' && body.ukm.trim() ? body.ukm.trim() : 'Umum';
    const jumlah = Number(body.jumlah);

    if (!nama || nama.length > 60) {
      return NextResponse.json(
        { pesan: 'Nama barang wajib diisi (maksimal 60 karakter).' },
        { status: 400 }
      );
    }
    if (!KATEGORI.includes(kategori)) {
      return NextResponse.json(
        { pesan: `Kategori harus salah satu dari: ${KATEGORI.join(', ')}.` },
        { status: 400 }
      );
    }
    if (!Number.isInteger(jumlah) || jumlah < 1) {
      return NextResponse.json(
        { pesan: 'Jumlah harus berupa bilangan bulat minimal 1.' },
        { status: 400 }
      );
    }

    const daftarBarang = getSemuaBarang();
    const idBaru = daftarBarang.length > 0 ? Math.max(...daftarBarang.map((b) => b.id)) + 1 : 1;
    const barangBaru = { id: idBaru, nama, kategori, jumlah, kondisi: 'Baik', ukm };

    daftarBarang.push(barangBaru);

    return NextResponse.json(
      { pesan: 'Barang berhasil ditambahkan.', data: barangBaru },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ pesan: 'Format JSON tidak valid.' }, { status: 400 });
  }
}
