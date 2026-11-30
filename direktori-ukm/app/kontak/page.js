import Link from 'next/link';

export default function KontakPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Kontak Kemahasiswaan</h1>
        <p className="mt-2 text-slate-600">
          Ingin mendaftarkan UKM baru atau memperbarui data UKM? Hubungi bagian
          kemahasiswaan pada jam layanan berikut.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="font-semibold text-slate-900">Jam Layanan</h2>
          <ul className="mt-2 space-y-1 text-sm text-slate-600">
            <li>Senin - Jumat: 08.00 - 16.00 WIB</li>
            <li>Sabtu &amp; Minggu: Tutup</li>
          </ul>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="font-semibold text-slate-900">Hubungi Kami</h2>
          <ul className="mt-2 space-y-1 text-sm text-slate-600">
            <li>Email: kemahasiswaan@kampus.example</li>
            <li>WhatsApp: 0812-0000-0000</li>
            <li>Ruang: Gedung Rektorat Lt. 1</li>
          </ul>
        </div>
      </div>

      <Link
        href="/ukm"
        className="inline-block rounded-lg bg-indigo-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-800"
      >
        Lihat Daftar UKM
      </Link>
    </div>
  );
}
