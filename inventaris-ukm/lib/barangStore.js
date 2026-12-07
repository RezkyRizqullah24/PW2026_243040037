// Penyimpanan sementara di memori server (globalThis agar tidak reset saat Hot Reload)
export const KATEGORI = ['Elektronik', 'Olahraga', 'Seni', 'Perlengkapan'];
export const KONDISI = ['Baik', 'Rusak'];

const dataAwal = [
  { id: 1, nama: 'Proyektor Epson EB-X06', kategori: 'Elektronik', jumlah: 2, kondisi: 'Baik', ukm: 'UKM Multimedia' },
  { id: 2, nama: 'Bola Futsal Mitre', kategori: 'Olahraga', jumlah: 10, kondisi: 'Baik', ukm: 'UKM Futsal' },
  { id: 3, nama: 'Kamera Mirrorless Sony A6000', kategori: 'Elektronik', jumlah: 1, kondisi: 'Baik', ukm: 'UKM Fotografi' },
  { id: 4, nama: 'Gitar Akustik Yamaha', kategori: 'Seni', jumlah: 3, kondisi: 'Rusak', ukm: 'UKM Musik' },
  { id: 5, nama: 'Tenda Dome 4 Orang', kategori: 'Perlengkapan', jumlah: 4, kondisi: 'Baik', ukm: 'UKM Pecinta Alam' },
];

if (!globalThis.daftarBarangStore) {
  globalThis.daftarBarangStore = dataAwal.map((b) => ({ ...b }));
}

export function getSemuaBarang() {
  return globalThis.daftarBarangStore;
}

export function setSemuaBarang(daftarBaru) {
  globalThis.daftarBarangStore = daftarBaru;
}
