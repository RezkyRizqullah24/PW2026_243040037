'use client';

import { useState } from 'react';

export default function TombolGabung({ namaUkm, anggotaAwal }) {
  const [bergabung, setBergabung] = useState(false);
  const [anggota, setAnggota] = useState(anggotaAwal);

  function handleKlik() {
    if (bergabung) {
      setBergabung(false);
      setAnggota((prev) => prev - 1);
    } else {
      setBergabung(true);
      setAnggota((prev) => prev + 1);
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-4">
      <button
        type="button"
        onClick={handleKlik}
        className={`cursor-pointer rounded-lg px-5 py-2.5 text-sm font-semibold transition ${
          bergabung
            ? 'bg-emerald-600 text-white hover:bg-emerald-700'
            : 'bg-indigo-700 text-white hover:bg-indigo-800'
        }`}
      >
        {bergabung ? '✓ Kamu Sudah Bergabung' : '+ Gabung UKM Ini'}
      </button>
      <span className="text-sm text-slate-600">
        <strong>{anggota}</strong> anggota di {namaUkm}
      </span>
    </div>
  );
}
