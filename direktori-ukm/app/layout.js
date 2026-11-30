import Navbar from '@/components/Navbar';
import './globals.css';

export const metadata = {
  title: 'Direktori UKM Kampus',
  description:
    'Direktori Unit Kegiatan Mahasiswa (UKM) kampus — dibuat dengan Next.js 16 dan App Router.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className="h-full antialiased">
      <body className="flex min-h-full flex-col">
        <Navbar />
        <main className="mx-auto w-full max-w-4xl flex-1 px-6 py-8">{children}</main>
        <footer className="border-t border-slate-200 bg-white py-5 text-center text-sm text-slate-500">
          Direktori UKM Kampus &copy; 2026 — Tugas Terstruktur Modul 3 Praktikum Web
        </footer>
      </body>
    </html>
  );
}
