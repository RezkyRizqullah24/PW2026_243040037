'use client';

import { useEffect, useState } from 'react';

const KATEGORI_FILTER = ['Semua', 'Elektronik', 'Olahraga', 'Seni', 'Perlengkapan'];
const KATEGORI_FORM = ['Elektronik', 'Olahraga', 'Seni', 'Perlengkapan'];

export default function InventarisClient() {
  const [daftarBarang, setDaftarBarang] = useState([]);
  const [cari, setCari] = useState('');
  const [filterKategori, setFilterKategori] = useState('Semua');
  const [nama, setNama] = useState('');
  const [kategori, setKategori] = useState('Elektronik');
  const [jumlah, setJumlah] = useState('');
  const [ukm, setUkm] = useState('');
  const [loading, setLoading] = useState(true);
  const [pesanError, setPesanError] = useState('');

  async function muatData(kata = cari, kat = filterKategori) {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (kata.trim()) params.set('cari', kata.trim());
      if (kat !== 'Semua') params.set('kategori', kat);
      const res = await fetch(`/api/barang?${params.toString()}`);
      if (!res.ok) throw new Error('Gagal memuat data inventaris.');
      const json = await res.json();
      setDaftarBarang(json.data);
    } catch (err) {
      setPesanError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    async function ambilAwal() {
      try {
        const res = await fetch('/api/barang');
        if (!res.ok) throw new Error('Gagal memuat data inventaris.');
        const json = await res.json();
        setDaftarBarang(json.data);
      } catch (err) {
        setPesanError(err.message);
      } finally {
        setLoading(false);
      }
    }
    ambilAwal();
  }, []);

  // POST /api/barang
  async function handleTambah(e) {
    e.preventDefault();
    setPesanError('');
    const res = await fetch('/api/barang', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nama, kategori, jumlah: Number(jumlah), ukm }),
    });
    const json = await res.json();
    if (!res.ok) {
      setPesanError(json.pesan || 'Gagal menambahkan barang.');
      return;
    }
    setNama('');
    setJumlah('');
    setUkm('');
    muatData(cari, filterKategori);
  }

  // PATCH /api/barang/:id (ubah jumlah atau kondisi)
  async function handlePatch(id, perubahan) {
    setPesanError('');
    const res = await fetch(`/api/barang/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(perubahan),
    });
    if (!res.ok) {
      const json = await res.json();
      setPesanError(json.pesan || 'Gagal memperbarui data.');
      return;
    }
    muatData(cari, filterKategori);
  }

  // DELETE /api/barang/:id
  async function handleHapus(id) {
    setPesanError('');
    const res = await fetch(`/api/barang/${id}`, { method: 'DELETE' });
    if (!res.ok) {
      const json = await res.json();
      setPesanError(json.pesan || 'Gagal menghapus barang.');
      return;
    }
    muatData(cari, filterKategori);
  }

  const totalUnit = daftarBarang.reduce((total, b) => total + b.jumlah, 0);
  const totalRusak = daftarBarang.filter((b) => b.kondisi === 'Rusak').length;

  return (
    <div className="space-y-6">
      {/* Ringkasan */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Inventaris UKM Kampus</h1>
          <p className="text-sm text-slate-600">
            Kelola data barang UKM melalui Route Handler /api/barang.
          </p>
        </div>
        <div className="flex gap-3">
          <div className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-center">
            <div className="text-lg font-bold text-slate-900">{daftarBarang.length}</div>
            <div className="text-[11px] font-semibold text-slate-500">JENIS BARANG</div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-center">
            <div className="text-lg font-bold text-slate-900">{totalUnit}</div>
            <div className="text-[11px] font-semibold text-slate-500">TOTAL UNIT</div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-center">
            <div className="text-lg font-bold text-slate-900">{totalRusak}</div>
            <div className="text-[11px] font-semibold text-slate-500">PERLU PERBAIKAN</div>
          </div>
        </div>
      </div>

      {/* Form Tambah Barang */}
      <form onSubmit={handleTambah} className="space-y-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-sm font-bold text-slate-900">Tambah Barang Baru (POST /api/barang)</h2>
        <div className="grid gap-3 md:grid-cols-5">
          <input
            type="text"
            placeholder="Nama barang"
            value={nama}
            onChange={(e) => setNama(e.target.value)}
            className="rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm md:col-span-2"
          />
          <select
            value={kategori}
            onChange={(e) => setKategori(e.target.value)}
            className="rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm"
          >
            {KATEGORI_FORM.map((k) => (
              <option key={k} value={k}>{k}</option>
            ))}
          </select>
          <input
            type="number"
            placeholder="Jumlah"
            value={jumlah}
            onChange={(e) => setJumlah(e.target.value)}
            className="rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm"
          />
          <input
            type="text"
            placeholder="Nama UKM"
            value={ukm}
            onChange={(e) => setUkm(e.target.value)}
            className="rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm"
          />
        </div>
        <button
          type="submit"
          className="rounded-lg bg-emerald-700 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-800"
        >
          + Simpan Barang
        </button>
      </form>

      {/* Pencarian & Filter */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-1 gap-2">
          <input
            type="text"
            placeholder="Cari nama barang atau nama UKM..."
            value={cari}
            onChange={(e) => setCari(e.target.value)}
            className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
          />
          <button
            onClick={() => muatData(cari, filterKategori)}
            className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white"
          >
            Cari
          </button>
        </div>
        <div className="flex gap-1.5">
          {KATEGORI_FILTER.map((kat) => (
            <button
              key={kat}
              onClick={() => { setFilterKategori(kat); muatData(cari, kat); }}
              className={`rounded-full border px-3 py-1.5 text-xs font-semibold ${
                filterKategori === kat
                  ? 'border-slate-900 bg-slate-900 text-white'
                  : 'border-slate-300 bg-white text-slate-700'
              }`}
            >
              {kat}
            </button>
          ))}
        </div>
      </div>

      {pesanError && (
        <p className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">{pesanError}</p>
      )}

      {/* Daftar Barang */}
      {loading ? (
        <p className="text-sm text-slate-500">Memuat data dari /api/barang...</p>
      ) : daftarBarang.length === 0 ? (
        <p className="text-sm text-slate-500">Tidak ada barang yang cocok.</p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {daftarBarang.map((barang) => (
            <div key={barang.id} className="flex flex-col justify-between gap-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase text-slate-500">{barang.kategori}</span>
                  <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                    barang.kondisi === 'Baik' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                  }`}>
                    {barang.kondisi}
                  </span>
                </div>
                <h3 className="mt-1 text-base font-bold text-slate-900">{barang.nama}</h3>
                <p className="text-xs text-slate-500">{barang.ukm}</p>
                <div className="mt-3 flex items-center gap-2">
                  <button
                    onClick={() => handlePatch(barang.id, { jumlah: barang.jumlah - 1 })}
                    disabled={barang.jumlah <= 0}
                    className="h-7 w-7 rounded-lg border border-slate-300 text-sm font-bold text-slate-800 hover:bg-slate-50 disabled:opacity-40"
                  >
                    −
                  </button>
                  <span className="min-w-16 text-center text-sm font-semibold text-slate-800">
                    {barang.jumlah} unit
                  </span>
                  <button
                    onClick={() => handlePatch(barang.id, { jumlah: barang.jumlah + 1 })}
                    className="h-7 w-7 rounded-lg border border-slate-300 text-sm font-bold text-slate-800 hover:bg-slate-50"
                  >
                    +
                  </button>
                </div>
              </div>
              <div className="flex gap-2 border-t border-slate-100 pt-3">
                <button
                  onClick={() => handlePatch(barang.id, { kondisi: barang.kondisi === 'Baik' ? 'Rusak' : 'Baik' })}
                  className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-50"
                >
                  {barang.kondisi === 'Baik' ? 'Tandai Rusak (PATCH)' : 'Tandai Baik (PATCH)'}
                </button>
                <button
                  onClick={() => handleHapus(barang.id)}
                  className="rounded-lg bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-100"
                >
                  Hapus (DELETE)
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
