import { fetchAPI } from "./api";

// Definisi tipe data agar TypeScript di frontend tahu bentuk datanya
export interface TahunAkademik {
  id: string;
  kode: string;
  nama: string;
  statusAktif: boolean;
  createdAt: string;
}

export const tahunAkademikService = {
  // Mengambil semua data (GET)
  getAll: async (): Promise<TahunAkademik[]> => {
    return fetchAPI("/tahun-akademik");
  },

  // Mengambil satu data (GET)
  getById: async (id: string): Promise<TahunAkademik> => {
    return fetchAPI(`/tahun-akademik/${id}`);
  },

  // Menambah data baru (POST)
  create: async (data: { kode: string; nama: string; statusAktif?: boolean }) => {
    return fetchAPI("/tahun-akademik", {
      method: "POST",
      body: JSON.stringify(data),
    });
  },

  // Mengubah data (PATCH)
  update: async (id: string, data: Partial<TahunAkademik>) => {
    return fetchAPI(`/tahun-akademik/${id}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    });
  },

  // Menghapus data (DELETE)
  delete: async (id: string) => {
    return fetchAPI(`/tahun-akademik/${id}`, {
      method: "DELETE",
    });
  },
};
