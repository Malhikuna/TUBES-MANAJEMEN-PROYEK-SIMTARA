// services/penilaian.service.ts
import { fetchAPI } from "./api";
import { KrsItem } from "./krs.service";

// Struktur data untuk mengirim nilai ke backend
export interface NilaiMahasiswaInput {
  krsItemId: string;
  nilaiTugas?: number;
  nilaiUts?: number;
  nilaiUas?: number;
}

export const penilaianService = {
  // Dosen: Mengambil daftar mahasiswa di suatu kelas untuk diisi nilainya
  getPesertaKelas: async (kelasKuliahId: string): Promise<KrsItem[]> => fetchAPI(`/penilaian/kelas/${kelasKuliahId}`),

  // Dosen: Menyimpan nilai banyak mahasiswa sekaligus (Bulk Update)
  inputNilai: async (kelasKuliahId: string, mahasiswa: NilaiMahasiswaInput[]) =>
    fetchAPI(`/penilaian/kelas/${kelasKuliahId}`, {
      method: "POST",
      body: JSON.stringify({ mahasiswa }),
    }),

  // Mahasiswa: Mengambil rekap Kartu Hasil Studi (KHS) dan nilai IPS
  getKhs: async (mahasiswaId: string, tahunAkademikId: string) => fetchAPI(`/penilaian/khs/${mahasiswaId}/ta/${tahunAkademikId}`),
};
