import { fetchAPI } from "./api";

export interface AlertMahasiswa {
  id: string;
  nim: string;
  nama: string;
  ipk: number;
  absensi: number;
  sks: number;
  status: "KRITIS" | "PERINGATAN";
  lastContact: string;
}

export const ewsService = {
  getAlerts: async (): Promise<AlertMahasiswa[]> => fetchAPI("/ews"),
};
