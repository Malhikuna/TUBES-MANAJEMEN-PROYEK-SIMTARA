// services/dosen.service.ts
import { fetchAPI } from "./api";
import { ProgramStudi } from "./program-studi.service";

// ─── INTERFACES ─────────────────────────────────────────────────────────

export interface Dosen {
  id: string;
  nidn: string;
  namaLengkap: string;
  prodiId: string;
  programStudi?: ProgramStudi;
}

// Tambahkan Interface Baru untuk Jadwal Mengajar
export interface JadwalMengajar {
  id: string;
  namaKelas: string;
  kuota: number;
  hari: string;
  jamMulai: string;
  jamSelesai: string;
  ruangan: string;
  mataKuliah: {
    kode: string;
    nama: string;
    sks: number;
  };
}

// ─── SERVICE OBJECT ─────────────────────────────────────────────────────

export const dosenService = {
  // Fungsi CRUD bawaan (Tetap dipertahankan)
  getAll: async (): Promise<Dosen[]> => fetchAPI("/dosen"),

  getById: async (id: string): Promise<Dosen> => fetchAPI(`/dosen/${id}`),

  create: async (data: { nidn: string; namaLengkap: string; prodiId: string }) =>
    fetchAPI("/dosen", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  update: async (id: string, data: Partial<{ nidn: string; namaLengkap: string; prodiId: string }>) =>
    fetchAPI(`/dosen/${id}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    }),

  delete: async (id: string) => fetchAPI(`/dosen/${id}`, { method: "DELETE" }),

  // ─── FUNGSI BARU UNTUK JADWAL MENGAJAR ───
  getJadwal: async (nidn: string): Promise<JadwalMengajar[]> => fetchAPI(`/dosen/jadwal?nidn=${nidn}`),
};
