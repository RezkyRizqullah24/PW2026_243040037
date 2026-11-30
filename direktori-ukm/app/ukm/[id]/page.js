import Link from 'next/link';
import { notFound } from 'next/navigation';
import { daftarUkm } from '@/data/ukm';
import TombolGabung from '@/components/TombolGabung';

export function generateStaticParams() {
  return daftarUkm.map((ukm) => ({ id: ukm.id }));
}

export default async function DetailUkmPage({ params }) {
  const { id } = await params;
  const ukm = daftarUkm.find((item) => item.id === id);

  if (!ukm) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <Link
        href="/ukm"
        className="inline-block text-sm font-medium text-indigo-700 hover:underline"
      >
        &larr; Kembali ke Daftar UKM
      </Link>

      <article className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-indigo-50 text-4xl">
            {ukm.ikon}
          </div>
          <div>
            <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
              {ukm.kategori}
            </span>
            <h1 className="mt-2 text-2xl font-bold text-slate-900">{ukm.nama}</h1>
          </div>
        </div>

        <p className="mt-6 leading-relaxed text-slate-700">{ukm.ringkasan}</p>

        <dl className="mt-5 grid gap-3 rounded-lg bg-slate-50 p-4 text-sm sm:grid-cols-2">
          <div>
            <dt className="font-semibold text-slate-800">Jadwal</dt>
            <dd className="text-slate-600">{ukm.jadwal}</dd>
          </div>
          <div>
            <dt className="font-semibold text-slate-800">Lokasi</dt>
            <dd className="text-slate-600">{ukm.lokasi}</dd>
          </div>
        </dl>

        <div className="mt-5">
          <h2 className="font-semibold text-slate-900">Kegiatan Rutin</h2>
          <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-slate-600">
            {ukm.kegiatan.map((k) => (
              <li key={k}>{k}</li>
            ))}
          </ul>
        </div>

        <div className="mt-6 border-t border-slate-100 pt-6">
          <TombolGabung namaUkm={ukm.nama} anggotaAwal={ukm.anggota} />
        </div>
      </article>
    </div>
  );
}
