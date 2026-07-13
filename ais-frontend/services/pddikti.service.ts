import { fetchAPI } from "./api";

export interface SyncLog {
  id: string;
  modul: string;
  entri: number;
  payload: string;
  status: "SUCCESS" | "WARNING" | "ERROR";
  time: string;
  note: string;
}

export const pddiktiService = {
  getLogs: async (): Promise<SyncLog[]> => fetchAPI("/pddikti/logs"),
};
