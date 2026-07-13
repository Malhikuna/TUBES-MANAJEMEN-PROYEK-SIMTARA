// services/presensi.service.ts
import { fetchAPI } from "./api";
import { KelasKuliah } from "./kelas-kuliah.service";
import { Mahasiswa } from "./mahasiswa.service";

export interface PertemuanKelas {
  id: string;
  pertemuanKe: number;
  tanggal: string;
  materi: string;
  metode: "ONLINE" | "OFFLINE" | "HYBRID";
  kelasKuliahId: string;
  kelasKuliah?: KelasKuliah;
}

export interface Presensi {
  id: string;
  status: "HADIR" | "IZIN" | "SAKIT" | "ALPA";
  waktuAbsen?: string | null;
  pertemuanKelasId: string;
  mahasiswaId: string;
  mahasiswa?: Mahasiswa;
}

export const presensiService = {
  // Dosen: Membuat sesi pertemuan baru
  createPertemuan: async (data: { kelasKuliahId: string; pertemuanKe: number; tanggal: string; materi: string; metode: string }): Promise<PertemuanKelas> =>
    fetchAPI("/presensi/pertemuan", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  // Dosen: Generate QR Code untuk ditampilkan di layar (mengembalikan string Base64 gambar)
  generateQrCode: async (pertemuanId: string): Promise<{ pertemuanId: string; qrImage: string }> => fetchAPI(`/presensi/pertemuan/${pertemuanId}/qr`),

  // Mahasiswa: Menembak API ini saat berhasil men-scan QR Code
  scanQrAbsen: async (data: { pertemuanKelasId: string; mahasiswaId: string }) =>
    fetchAPI("/presensi/scan", {
      method: "POST",
      body: JSON.stringify(data),
    }),

  // Dosen: Melihat siapa saja yang hadir/alpa di pertemuan tersebut
  getDaftarHadir: async (pertemuanId: string): Promise<Presensi[]> => fetchAPI(`/presensi/pertemuan/${pertemuanId}/daftar-hadir`),

  getSesiAktif: async (pertemuanId: string) => fetchAPI(`/presensi/sesi/${pertemuanId}`),

  // Menarik live log mahasiswa yang baru saja scan
  getLiveLog: async (pertemuanId: string) => fetchAPI(`/presensi/sesi/${pertemuanId}/log`),

  // Menarik string token dinamis untuk QR Code (di-refresh setiap 15 detik)
  getDynamicQrToken: async (pertemuanId: string) => fetchAPI(`/presensi/sesi/${pertemuanId}/qr-token`),

  // Menarik riwayat presensi untuk 1 mahasiswa
  getRiwayatMahasiswa: async (mahasiswaId: string): Promise<Presensi[]> => fetchAPI(`/presensi/mahasiswa/${mahasiswaId}/riwayat`),

  // Dosen: Menutup/Membatalkan sesi kelas
  tutupSesi: async (pertemuanId: string) => fetchAPI(`/presensi/sesi/${pertemuanId}`, { method: "DELETE" }),
};
