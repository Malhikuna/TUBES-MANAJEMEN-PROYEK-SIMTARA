// services/fakultas.service.ts
import { fetchAPI } from "./api";

// Definisi antarmuka/tipe data agar TypeScript tidak protes
export interface Fakultas {
  id: string;
  kode: string;
  nama: string;
  createdAt?: string;
  updatedAt?: string;
}

export const fakultasService = {
  // Mengambil semua data (GET)
  getAll: async (): Promise<Fakultas[]> => {
    return fetchAPI("/fakultas");
  },

  // Mengambil satu data (GET)
  getById: async (id: string): Promise<Fakultas> => {
    return fetchAPI(`/fakultas/${id}`);
  },

  // Menambah data baru (POST)
  create: async (data: { kode: string; nama: string }) => {
    return fetchAPI("/fakultas", {
      method: "POST",
      body: JSON.stringify(data),
    });
  },

  // Mengubah data (PATCH)
  update: async (id: string, data: Partial<Fakultas>) => {
    return fetchAPI(`/fakultas/${id}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    });
  },

  // Menghapus data (DELETE)
  delete: async (id: string) => {
    return fetchAPI(`/fakultas/${id}`, {
      method: "DELETE",
    });
  },
};
