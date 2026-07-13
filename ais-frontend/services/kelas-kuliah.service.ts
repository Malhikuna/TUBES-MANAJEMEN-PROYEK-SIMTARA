import { fetchAPI } from "@/services/api";
import { MataKuliah } from "@/services/mata-kuliah.service";
import { Dosen } from "@/services/dosen.service";
import { TahunAkademik } from "@/services/tahun-akademik.service";

export interface KelasKuliah {
  id: string;
  namaKelas: string;
  kuota: number;
  hari: string;
  jamMulai: string;
  jamSelesai: string;
  ruangan: string;
  mataKuliahId: string;
  dosenId: string;
  tahunAkademikId: string;
  mataKuliah?: MataKuliah;
  dosen?: Dosen;
  tahunAkademik?: TahunAkademik;
}

export const kelasKuliahService = {
  getAll: async (): Promise<KelasKuliah[]> => fetchAPI("/kelas-kuliah"),

  getById: async (id: string): Promise<KelasKuliah> => fetchAPI(`/kelas-kuliah/${id}`),

  create: async (data: Omit<KelasKuliah, "id" | "mataKuliah" | "dosen" | "tahunAkademik">): Promise<KelasKuliah> =>
    fetchAPI("/kelas-kuliah", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  update: async (id: string, data: Partial<Omit<KelasKuliah, "id" | "mataKuliah" | "dosen" | "tahunAkademik">>): Promise<KelasKuliah> =>
    fetchAPI(`/kelas-kuliah/${id}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    }),

  delete: async (id: string): Promise<void> => fetchAPI(`/kelas-kuliah/${id}`, { method: "DELETE" }),
};
