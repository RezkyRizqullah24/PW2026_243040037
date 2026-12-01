import Link from 'next/link';

export default function ResepTidakDitemukan() {
  return (
    <div className="rounded-xl border border-stone-200 bg-white p-8 text-center">
      <h2 className="text-lg font-bold text-stone-900">Resep Tidak Ditemukan</h2>
      <p className="mt-1 text-sm text-stone-600">
        ID resep yang kamu buka tidak tersedia di API publik DummyJSON.
      </p>
      <Link
        href="/inspirasi"
        className="mt-4 inline-block rounded-lg bg-stone-900 px-4 py-2 text-sm font-semibold text-white hover:bg-stone-800"
      >
        Kembali ke Inspirasi Resep
      </Link>
    </div>
  );
}