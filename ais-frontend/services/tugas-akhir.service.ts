import { fetchAPI } from "./api";

export interface TugasAkhir {
  id: string;
  judul: string;
  abstrak: string | null;
  status: "PENGAJUAN" | "REVISI_PROPOSAL" | "PROSES_BIMBINGAN" | "SIAP_SIDANG" | "LULUS";
  mahasiswaId: string;
  pembimbing1Id: string;
  pembimbing2Id: string | null;
  createdAt: string;
  updatedAt: string;
  mahasiswa: {
    nim: string;
    namaLengkap: string;
  };
  pembimbing1: {
    nidn: string;
    namaLengkap: string;
  };
}

export const tugasAkhirService = {
  getAll: async (): Promise<TugasAkhir[]> => fetchAPI("/tugas-akhir"),
};
