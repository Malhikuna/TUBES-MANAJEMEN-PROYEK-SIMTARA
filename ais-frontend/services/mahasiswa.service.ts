import { fetchAPI } from "@/services/api";
import { ProgramStudi } from "@/services/program-studi.service";
import { Dosen } from "@/services/dosen.service";

// Enum status mahasiswa yang disinkronkan dengan Prisma
export type StatusMhs = "AKTIF" | "CUTI" | "LULUS" | "DROP_OUT" | "MUTASI";

export interface Mahasiswa {
  id: string;
  nim: string;
  namaLengkap: string;
  angkatan: number;
  status: StatusMhs;
  prodiId: string;
  dosenWaliId?: string | null;

  // Relasi
  programStudi?: ProgramStudi;
  dosenWali?: Dosen;
}

export const mahasiswaService = {
  getAll: async (): Promise<Mahasiswa[]> => fetchAPI("/mahasiswa"),

  getById: async (id: string): Promise<Mahasiswa> => fetchAPI(`/mahasiswa/${id}`),

  create: async (data: Omit<Mahasiswa, "id" | "programStudi" | "dosenWali">) =>
    fetchAPI("/mahasiswa", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  update: async (id: string, data: Partial<Omit<Mahasiswa, "id" | "programStudi" | "dosenWali">>) =>
    fetchAPI(`/mahasiswa/${id}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    }),

  delete: async (id: string) => fetchAPI(`/mahasiswa/${id}`, { method: "DELETE" }),
};
