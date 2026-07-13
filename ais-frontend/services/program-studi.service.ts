import { fetchAPI } from "./api";
import { Fakultas } from "./fakultas.service";

export interface ProgramStudi {
  id: string;
  kode: string;
  nama: string;
  jenjang: string;
  fakultasId: string;
  fakultas?: Fakultas;
}

export const programStudiService = {
  getAll: async (): Promise<ProgramStudi[]> => fetchAPI("/program-studi"),
  getById: async (id: string): Promise<ProgramStudi> => fetchAPI(`/program-studi/${id}`),
  create: async (data: Omit<ProgramStudi, "id" | "fakultas">) =>
    fetchAPI("/program-studi", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  update: async (id: string, data: Partial<ProgramStudi>) =>
    fetchAPI(`/program-studi/${id}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    }),
  delete: async (id: string) => fetchAPI(`/program-studi/${id}`, { method: "DELETE" }),
};
