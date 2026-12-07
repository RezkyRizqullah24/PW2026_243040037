import Link from 'next/link';

export default async function HalamanReferensi() {
  // Server Component: mengambil data dari API publik gratis (DummyJSON Products)
  const res = await fetch('https://dummyjson.com/products?limit=6', {
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error('Gagal mengambil data dari API publik DummyJSON.');
  }

  const hasil = await res.json();
  const daftarProduk = hasil.products;

  return (
    <section className="space-y-6">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Referensi Harga Perlengkapan (API Publik)</h1>
          <p className="text-sm text-slate-600">
            Data diambil di Server Component dari dummyjson.com/products sebagai bahan acuan pengadaan.
          </p>
        </div>
        <Link href="/" className="text-sm font-semibold underline text-slate-800">
          Kembali ke Inventaris
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {daftarProduk.map((produk) => (
          <article key={produk.id} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
              <span className="uppercase">{produk.category}</span>
              <span>Rating: {produk.rating}</span>
            </div>
            <h2 className="mt-1 text-base font-bold text-slate-900">{produk.title}</h2>
            <p className="mt-2 text-xs text-slate-600">
              Harga acuan: ${produk.price} | Stok pemasok: {produk.stock}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
