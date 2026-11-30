import Link from 'next/link';

export default function TentangPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Tentang Direktori UKM</h1>
        <p className="mt-2 text-slate-600">
          Direktori UKM Kampus membantu mahasiswa baru maupun lama menemukan unit kegiatan
          yang sesuai minat, mulai dari teknologi, seni, hingga olahraga. Data yang tampil
          di aplikasi ini adalah data contoh untuk keperluan praktikum.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="font-semibold text-slate-900">Fitur Aplikasi</h2>
          <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-slate-600">
            <li>Daftar UKM lengkap dengan kategori</li>
            <li>Halaman detail tiap UKM</li>
            <li>Tombol gabung interaktif</li>
            <li>Halaman 404 khusus</li>
          </ul>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="font-semibold text-slate-900">Teknologi</h2>
          <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-slate-600">
            <li>Next.js 16 (App Router)</li>
            <li>React 19</li>
            <li>Tailwind CSS</li>
            <li>Data lokal (tanpa database)</li>
          </ul>
        </div>
      </div>

      <Link
        href="/ukm"
        className="inline-block rounded-lg bg-indigo-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-800"
      >
        Jelajahi Daftar UKM
      </Link>
    </div>
  );
}
