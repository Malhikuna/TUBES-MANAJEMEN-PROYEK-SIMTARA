import { fetchAPI } from "./api";
import { ProgramStudi } from "./program-studi.service";

export interface MataKuliah {
  id: string;
  kode: string;
  nama: string;
  sks: number;
  semester: number;
  prodiId: string;
  programStudi?: ProgramStudi;

  // PERBAIKAN: Ubah prasyaratDari menjadi prasyaratUntuk
  prasyaratUntuk?: {
    syaratMataKuliah: {
      id: string;
      kode: string;
      nama: string;
    };
  }[];
}

export interface MataKuliahPayload {
  kode: string;
  nama: string;
  sks: number;
  semester: number;
  prodiId: string;
  prasyaratIds?: string[];
}

export const mataKuliahService = {
  getAll: async (): Promise<MataKuliah[]> => fetchAPI("/mata-kuliah"),
  getById: async (id: string): Promise<MataKuliah> => fetchAPI(`/mata-kuliah/${id}`),
  create: async (data: MataKuliahPayload) =>
    fetchAPI("/mata-kuliah", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  update: async (id: string, data: Partial<MataKuliahPayload>) =>
    fetchAPI(`/mata-kuliah/${id}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    }),
  delete: async (id: string) => fetchAPI(`/mata-kuliah/${id}`, { method: "DELETE" }),
};
