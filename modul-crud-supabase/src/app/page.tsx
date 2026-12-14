import { Suspense } from "react";
import { createNote, deleteNote, getNotes, updateNote } from "./actions";

const CATEGORIES = ["Umum", "Kuliah", "Pribadi"] as const;

async function NotesList() {
  const notes = await getNotes();

  return (
    <section className="space-y-3">
      <h2 className="font-semibold text-sm">
        Daftar Catatan Tersimpan ({notes.length})
      </h2>

      {notes.length === 0 ? (
        <p className="text-sm text-gray-500">
          Belum ada catatan di database.
        </p>
      ) : (
        notes.map((note) => (
          <div key={note.id} className="border p-4 rounded space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-block rounded bg-gray-100 text-gray-800 px-2 py-0.5 text-xs font-medium border">
                {note.category}
              </span>
              <span className="text-xs text-gray-400">
                {new Date(note.createdAt).toLocaleString("id-ID")}
              </span>
            </div>

            {/* FORMULIR UPDATE (UBAH CATATAN) */}
            <form action={updateNote} className="space-y-2">
              <input type="hidden" name="id" value={note.id} />
              <input
                name="title"
                defaultValue={note.title}
                className="w-full font-semibold border-b pb-1 text-sm"
              />
              <select
                name="category"
                defaultValue={note.category}
                className="w-full border p-1.5 rounded text-xs bg-white text-black"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
              <textarea
                name="content"
                defaultValue={note.content}
                className="w-full text-sm border p-2 rounded"
              />
              <button
                type="submit"
                className="bg-blue-600 text-white px-3 py-1 rounded text-xs"
              >
                Simpan Perubahan
              </button>
            </form>

            {/* FORMULIR DELETE (HAPUS CATATAN) */}
            <form action={deleteNote}>
              <input type="hidden" name="id" value={note.id} />
              <button
                type="submit"
                className="bg-red-600 text-white px-3 py-1 rounded text-xs"
              >
                Hapus Catatan
              </button>
            </form>
          </div>
        ))
      )}
    </section>
  );
}

export default function HomePage() {
  return (
    <main className="max-w-xl mx-auto p-6 space-y-6">
      <h1 className="text-xl font-bold">
        Catatan Praktikum (Next.js + Prisma + Supabase)
      </h1>

      {/* FORMULIR CREATE (TAMBAH CATATAN BARU) */}
      <form action={createNote} className="space-y-3 border p-4 rounded">
        <h2 className="font-semibold text-sm">Tambah Catatan Baru</h2>
        <input
          name="title"
          placeholder="Judul catatan..."
          required
          className="w-full border p-2 rounded text-sm"
        />
        <select
          name="category"
          defaultValue="Umum"
          className="w-full border p-2 rounded text-sm bg-white text-black"
        >
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
        <textarea
          name="content"
          placeholder="Tulis isi catatan di sini..."
          required
          className="w-full border p-2 rounded text-sm"
        />
        <button
          type="submit"
          className="bg-black text-white px-4 py-2 rounded text-sm"
        >
          Simpan Catatan
        </button>
      </form>

      {/* DAFTAR READ, UPDATE, & DELETE */}
      <Suspense fallback={<p className="text-sm text-gray-500">Memuat catatan...</p>}>
        <NotesList />
      </Suspense>
    </main>
  );
}
