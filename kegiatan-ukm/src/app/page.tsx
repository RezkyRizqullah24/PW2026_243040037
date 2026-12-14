import Link from "next/link";
import { Suspense } from "react";
import {
  createKegiatan,
  deleteKegiatan,
  getKegiatan,
  updateKegiatan,
} from "./actions";

function formatDateInput(date: Date) {
  return new Date(date).toISOString().split("T")[0];
}

async function KegiatanContent({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;
  const kegiatanList = await getKegiatan(q);
  const openCount = kegiatanList.filter((item) => item.isOpen).length;
  const totalQuota = kegiatanList.reduce((sum, item) => sum + item.quota, 0);

  return (
    <>
      {/* RINGKASAN */}
      <section className="grid grid-cols-3 gap-3 text-center">
        <div className="border rounded p-3">
          <p className="text-xs text-gray-500">Total Kegiatan</p>
          <p className="text-lg font-bold">{kegiatanList.length}</p>
        </div>
        <div className="border rounded p-3">
          <p className="text-xs text-gray-500">Pendaftaran Dibuka</p>
          <p className="text-lg font-bold text-green-600">{openCount}</p>
        </div>
        <div className="border rounded p-3">
          <p className="text-xs text-gray-500">Total Kuota Peserta</p>
          <p className="text-lg font-bold">{totalQuota}</p>
        </div>
      </section>

      {/* PENCARIAN (CONTAINS) */}
      <form method="GET" className="flex gap-2">
        <input
          type="text"
          name="q"
          defaultValue={q}
          placeholder="Cari nama kegiatan, UKM, atau lokasi..."
          className="flex-1 border p-2 rounded text-sm"
        />
        <button
          type="submit"
          className="bg-gray-900 text-white px-4 py-2 rounded text-sm"
        >
          Cari
        </button>
        {q ? (
          <Link
            href="/"
            className="border px-4 py-2 rounded text-sm flex items-center"
          >
            Reset
          </Link>
        ) : null}
      </form>

      {/* FORMULIR CREATE */}
      <form action={createKegiatan} className="space-y-3 border p-4 rounded">
        <h2 className="font-semibold text-sm">Tambah Kegiatan UKM Baru</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input
            name="title"
            placeholder="Nama kegiatan (mis. Workshop Web Next.js)"
            required
            className="border p-2 rounded text-sm"
          />
          <input
            name="ukmName"
            placeholder="Nama UKM (mis. UKM Informatika)"
            required
            className="border p-2 rounded text-sm"
          />
          <input
            name="location"
            placeholder="Lokasi (mis. Aula Fakultas Teknik)"
            required
            className="border p-2 rounded text-sm"
          />
          <input
            type="number"
            name="quota"
            min={1}
            defaultValue={30}
            placeholder="Kuota peserta"
            required
            className="border p-2 rounded text-sm"
          />
          <input
            type="date"
            name="eventDate"
            required
            className="border p-2 rounded text-sm"
          />
          <label className="flex items-center gap-2 text-sm border p-2 rounded">
            <input type="checkbox" name="isOpen" defaultChecked />
            Pendaftaran Dibuka
          </label>
        </div>
        <button
          type="submit"
          className="bg-black text-white px-4 py-2 rounded text-sm"
        >
          Simpan Kegiatan
        </button>
      </form>

      {/* DAFTAR KEGIATAN (READ, UPDATE, DELETE) */}
      <section className="space-y-3">
        <h2 className="font-semibold text-sm">
          Daftar Agenda UKM ({kegiatanList.length})
          {q ? ` untuk kata kunci "${q}"` : ""}
        </h2>

        {kegiatanList.length === 0 ? (
          <p className="text-sm text-gray-500">
            {q
              ? "Tidak ada kegiatan yang cocok dengan kata kunci pencarian."
              : "Belum ada agenda kegiatan UKM di database."}
          </p>
        ) : (
          kegiatanList.map((item) => (
            <div key={item.id} className="border p-4 rounded space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`inline-block px-2 py-0.5 rounded text-xs font-medium border ${
                    item.isOpen
                      ? "bg-green-50 text-green-700 border-green-200"
                      : "bg-red-50 text-red-700 border-red-200"
                  }`}
                >
                  {item.isOpen ? "Pendaftaran Dibuka" : "Pendaftaran Ditutup"}
                </span>
                <span className="text-xs text-gray-500">
                  Pelaksanaan:{" "}
                  {new Date(item.eventDate).toLocaleDateString("id-ID", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </span>
              </div>

              {/* FORMULIR UPDATE */}
              <form action={updateKegiatan} className="space-y-2">
                <input type="hidden" name="id" value={item.id} />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    name="title"
                    defaultValue={item.title}
                    required
                    className="border p-2 rounded text-sm font-semibold"
                  />
                  <input
                    name="ukmName"
                    defaultValue={item.ukmName}
                    required
                    className="border p-2 rounded text-sm"
                  />
                  <input
                    name="location"
                    defaultValue={item.location}
                    required
                    className="border p-2 rounded text-sm"
                  />
                  <input
                    type="number"
                    name="quota"
                    min={1}
                    defaultValue={item.quota}
                    required
                    className="border p-2 rounded text-sm"
                  />
                  <input
                    type="date"
                    name="eventDate"
                    defaultValue={formatDateInput(item.eventDate)}
                    required
                    className="border p-2 rounded text-sm"
                  />
                  <label className="flex items-center gap-2 text-sm border p-2 rounded">
                    <input
                      type="checkbox"
                      name="isOpen"
                      defaultChecked={item.isOpen}
                    />
                    Pendaftaran Dibuka
                  </label>
                </div>
                <button
                  type="submit"
                  className="bg-blue-600 text-white px-3 py-1.5 rounded text-xs"
                >
                  Simpan Perubahan
                </button>
              </form>

              {/* FORMULIR DELETE */}
              <form action={deleteKegiatan}>
                <input type="hidden" name="id" value={item.id} />
                <button
                  type="submit"
                  className="bg-red-600 text-white px-3 py-1.5 rounded text-xs"
                >
                  Hapus Kegiatan
                </button>
              </form>
            </div>
          ))
        )}
      </section>
    </>
  );
}

export default function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  return (
    <main className="max-w-3xl mx-auto p-6 space-y-6">
      <header className="space-y-1 border-b pb-4">
        <h1 className="text-2xl font-bold">
          Agenda & Program Kerja UKM
        </h1>
        <p className="text-sm text-gray-600">
          Manajemen Kegiatan UKM Mahasiswa (Next.js + Prisma ORM + Supabase)
        </p>
      </header>

      <Suspense fallback={<p className="text-sm text-gray-500">Memuat agenda kegiatan UKM...</p>}>
        <KegiatanContent searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
