import { fetchAPI } from "./api";

export interface DashboardStats {
  totalMahasiswa: number;
  totalDosen: number;
  totalFakultas: number;
  totalProdi: number;
  totalKelas: number;
  krs: { disetujui: number; menunggu: number; total: number };
}

export const dashboardService = {
  getStats: async (): Promise<DashboardStats> => fetchAPI("/dashboard/stats"),
};
