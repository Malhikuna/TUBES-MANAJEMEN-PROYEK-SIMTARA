import { fetchAPI } from "@/services/api";
import { Mahasiswa } from "@/services/mahasiswa.service";
import { TahunAkademik } from "@/services/tahun-akademik.service";
import { KelasKuliah } from "@/services/kelas-kuliah.service";

export type StatusKRS = "DRAFT" | "DIAJUKAN" | "DISETUJUI" | "DITOLAK";

export interface KrsItem {
  id: string;
  krsId: string;
  kelasKuliahId: string;
  kelasKuliah?: KelasKuliah;

  nilaiTugas?: number | null;
  nilaiUts?: number | null;
  nilaiUas?: number | null;
  nilaiAkhir?: number | null;
  hurufMutu?: string | null;
}

export interface Krs {
  id: string;
  tanggalPengajuan: string | null;
  status: StatusKRS;
  catatanDosen: string | null;
  mahasiswaId: string;
  tahunAkademikId: string;

  // Relasi opsional
  mahasiswa?: Mahasiswa;
  tahunAkademik?: TahunAkademik;
  items?: KrsItem[];
}

export const krsService = {
  getAll: async (): Promise<Krs[]> => fetchAPI("/krs"),

  getById: async (id: string): Promise<Krs> => fetchAPI(`/krs/${id}`),

  // Mengambil lembar KRS spesifik milik 1 mahasiswa pada semester tertentu
  getByMahasiswaDanTA: async (mahasiswaId: string, tahunAkademikId: string): Promise<Krs> => fetchAPI(`/krs/mahasiswa/${mahasiswaId}/tahun-akademik/${tahunAkademikId}`),

  // Inisialisasi lembar KRS baru (Draft) [cite: 20]
  createDraft: async (data: { mahasiswaId: string; tahunAkademikId: string }): Promise<Krs> =>
    fetchAPI("/krs", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  // Menyimpan item pilihan kelas sekaligus mengajukannya ke dosen wali [cite: 20]
  submitKrs: async (krsId: string, kelasKuliahIds: string[]): Promise<Krs> =>
    fetchAPI(`/krs/${krsId}/submit`, {
      method: "POST",
      body: JSON.stringify({ kelasKuliahIds }),
    }),

  // Dipakai oleh Dosen Wali untuk menyetujui / menolak KRS [cite: 20]
  processApproval: async (krsId: string, status: "DISETUJUI" | "DITOLAK", catatanDosen?: string): Promise<Krs> =>
    fetchAPI(`/krs/${krsId}`, {
      // 👈 Berubah menjadi /krs/:id
      method: "PATCH", // 👈 Berubah menjadi PATCH
      body: JSON.stringify({ status, catatanDosen }),
    }),

  delete: async (id: string): Promise<void> => fetchAPI(`/krs/${id}`, { method: "DELETE" }),
};
