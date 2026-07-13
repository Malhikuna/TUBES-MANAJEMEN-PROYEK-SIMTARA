"use client";

import { useState, useEffect } from "react";
import { ScanLine, CheckCircle2, XCircle, AlertTriangle, Search, Filter, History, Clock, ChevronLeft, ChevronRight, Loader2 } from "lucide-react";
import { fetchAPI } from "@/services/api";
import { mahasiswaService } from "@/services/mahasiswa.service";
import { presensiService, Presensi } from "@/services/presensi.service";

export default function PresensiMahasiswaPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [isScanning, setIsScanning] = useState(false);

  const [myProfile, setMyProfile] = useState<any>(null);
  const [riwayat, setRiwayat] = useState<Presensi[]>([]);

  // ─── STATE BARU UNTUK CUSTOM MODAL ───
  const [showQrModal, setShowQrModal] = useState(false);
  const [qrInput, setQrInput] = useState("");

  // Pagination & Filter
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 5;

  const fetchRiwayatData = async () => {
    try {
      setIsLoading(true);
      // 1. Ekstrak NIM dari Token
      const token = localStorage.getItem("simtara_access_token");
      let nim = "233040090"; // Fallback demo (Ahmad Dzaki)
      if (token) {
        const payload = JSON.parse(atob(token.split(".")[1]));
        nim = payload.username;
      }

      // 2. Dapatkan ID Mahasiswa
      const mhsList = await mahasiswaService.getAll();
      const profile = mhsList.find((m) => m.nim === nim);
      if (!profile) throw new Error("Profil tidak ditemukan");
      setMyProfile(profile);

      // 3. Tarik Riwayat Presensi dari Database
      const data = await presensiService.getRiwayatMahasiswa(profile.id);
      setRiwayat(data);
    } catch (error) {
      console.error("Gagal menarik data presensi", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchRiwayatData();
  }, []);

  // ─── LOGIKA CUSTOM MODAL QR ───

  // Fungsi ini hanya untuk memunculkan modal (tidak pakai prompt browser lagi)
  const handleOpenScanner = () => {
    if (!myProfile) return;
    setQrInput(""); // Kosongkan input sebelumnya
    setShowQrModal(true);
  };

  // Fungsi ini mengeksekusi data setelah user menekan tombol di dalam modal
  const handleProcessQR = async () => {
    if (!qrInput.trim()) return;

    setIsScanning(true);
    setShowQrModal(false); // Tutup modal saat loading
    try {
      await presensiService.scanQrAbsen({
        pertemuanKelasId: qrInput.trim(),
        mahasiswaId: myProfile.id,
      });
      alert("✅ Presensi berhasil dicatat oleh sistem!");
      fetchRiwayatData(); // Refresh tabel
    } catch (error: any) {
      alert("❌ Gagal absen: Sesi tidak valid atau Anda tidak terdaftar di kelas ini.");
    } finally {
      setIsScanning(false);
    }
  };

  // ─── PERHITUNGAN STATISTIK ───
  const totalSesi = riwayat.length;
  const hadirCount = riwayat.filter((r) => r.status === "HADIR").length;
  const alpaCount = riwayat.filter((r) => r.status === "ALPA" || r.status === "IZIN" || r.status === "SAKIT").length;
  const terlambatCount = 0;

  // ─── FILTER & PAGINATION ───
  const filteredData = riwayat.filter((log) => {
    const matkul = (log as any).pertemuanKelas?.kelasKuliah?.mataKuliah?.nama || "";
    return matkul.toLowerCase().includes(search.toLowerCase());
  });

  const totalPages = Math.ceil(filteredData.length / ITEMS_PER_PAGE) || 1;
  const paginatedData = filteredData.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  return (
    <div className="flex flex-col gap-5 p-6 animate-in fade-in duration-500 pb-24 relative">
      {/* ─── Topbar ─── */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-[17px] font-medium tracking-tight text-slate-800">Presensi Digital</h1>
          <p className="mt-0.5 text-[12px] text-slate-400">Pencatatan Kehadiran Terintegrasi & Riwayat Log</p>
        </div>
      </div>

      {/* ─── Scanner Activation Card (Hero) ─── */}
      <div className="rounded-xl border border-indigo-200/80 bg-indigo-600 p-6 shadow-md relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="absolute right-0 top-0 h-64 w-64 -translate-y-1/4 translate-x-1/4 rounded-full bg-white/5 blur-3xl pointer-events-none" />

        <div className="relative z-10 text-center md:text-left">
          <p className="text-[11px] font-medium text-indigo-200 uppercase tracking-widest mb-1.5">Sesi Berlangsung</p>
          <h2 className="text-[22px] font-bold text-white mb-1">Siap Memindai Kehadiran</h2>
          <p className="text-[12px] text-indigo-100/80">Arahkan kamera ke layar proyektor dosen untuk konfirmasi kehadiran (Geofencing Aktif).</p>
        </div>

        <button
          onClick={handleOpenScanner}
          disabled={isScanning}
          className="relative z-10 flex items-center justify-center gap-2.5 rounded-xl bg-white px-8 py-3.5 text-[13px] font-bold text-indigo-700 shadow-lg shadow-indigo-900/20 transition-all hover:scale-105 hover:bg-slate-50 group disabled:opacity-70 disabled:hover:scale-100"
        >
          {isScanning ? <Loader2 className="h-5 w-5 animate-spin" /> : <ScanLine className="h-5 w-5 group-hover:animate-pulse" />}
          {isScanning ? "Memproses Data..." : "Buka Scanner QR"}
        </button>
      </div>

      {/* ─── Quick Stats Row ─── */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: "Total Sesi (Sem Ini)", val: isLoading ? "-" : totalSesi, icon: History, cls: "text-slate-800" },
          { label: "Hadir / Tepat Waktu", val: isLoading ? "-" : hadirCount, icon: CheckCircle2, cls: "text-emerald-600" },
          { label: "Terlambat", val: isLoading ? "-" : terlambatCount, icon: Clock, cls: "text-amber-500" },
          { label: "Alpa / Izin", val: isLoading ? "-" : alpaCount, icon: XCircle, cls: "text-red-500" },
        ].map((s, i) => (
          <div key={i} className="flex flex-col justify-between rounded-xl border border-slate-200/80 bg-white p-4 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <s.icon className={`h-4 w-4 ${s.cls}`} strokeWidth={2} />
              <p className="text-[11px] font-medium text-slate-500">{s.label}</p>
            </div>
            <p className={`text-[24px] font-medium leading-none ${s.cls}`}>{s.val}</p>
          </div>
        ))}
      </div>

      {/* ─── Log Kehadiran (High-Density Table) ─── */}
      <div className="rounded-xl border border-slate-200/80 bg-white flex flex-col shadow-sm">
        {/* Table Toolbar */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between border-b border-slate-100 p-4 bg-slate-50/50 rounded-t-xl gap-4">
          <div className="flex items-center gap-2">
            <h2 className="text-[13px] font-medium text-slate-800">Riwayat Kehadiran (Log)</h2>
            <span className="bg-slate-200 text-slate-500 px-2 py-0.5 rounded text-[10px] font-bold">Semester Ini</span>
          </div>

          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
              <input
                type="text"
                placeholder="Cari mata kuliah..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setCurrentPage(1);
                }}
                className="h-8 w-48 rounded-md border border-slate-200 bg-white pl-8 pr-3 text-[11px] text-slate-700 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              />
            </div>
            <button className="flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-500 hover:bg-slate-50">
              <Filter className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Data Table */}
        <div className="overflow-x-auto min-h-[250px]">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-100 bg-white">
                <th className="pb-2.5 pt-3 px-4 text-[10px] font-medium text-slate-400 uppercase">Mata Kuliah & Sesi</th>
                <th className="pb-2.5 pt-3 px-4 text-[10px] font-medium text-slate-400 uppercase">Waktu (Log)</th>
                <th className="pb-2.5 pt-3 px-4 text-[10px] font-medium text-slate-400 uppercase">Metode Verifikasi</th>
                <th className="pb-2.5 pt-3 px-4 text-[10px] font-medium text-slate-400 uppercase text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {isLoading ? (
                <tr>
                  <td colSpan={4} className="py-12 text-center text-slate-400">
                    <Loader2 className="w-6 h-6 animate-spin mx-auto mb-2 text-indigo-500" />
                    Mengambil log kehadiran...
                  </td>
                </tr>
              ) : paginatedData.length === 0 ? (
                <tr>
                  <td colSpan={4} className="py-12 text-center text-slate-400 text-[12px]">
                    Tidak ada data kehadiran ditemukan.
                  </td>
                </tr>
              ) : (
                paginatedData.map((log: any) => {
                  const kelas = log.pertemuanKelas?.kelasKuliah;
                  const tgl = new Date(log.pertemuanKelas?.tanggal).toLocaleDateString("id-ID", { day: "2-digit", month: "short", year: "numeric" });
                  const jam = log.waktuAbsen ? new Date(log.waktuAbsen).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }) : "-";

                  return (
                    <tr key={log.id} className="hover:bg-slate-50/50 transition-colors group">
                      <td className="py-3 px-4">
                        <p className="text-[12px] font-medium text-slate-800 leading-snug">{kelas?.mataKuliah?.nama}</p>
                        <p className="text-[10px] text-slate-400 mt-0.5">
                          Pertemuan {log.pertemuanKelas?.pertemuanKe} • {kelas?.ruangan}
                        </p>
                      </td>
                      <td className="py-3 px-4">
                        <p className="text-[11px] font-medium text-slate-700">{tgl}</p>
                        <p className="text-[10px] font-mono text-slate-400">{jam} WIB</p>
                      </td>
                      <td className="py-3 px-4 text-[11px] text-slate-500">{log.status === "HADIR" ? "QR Scan (Mobile)" : "Sistem Automasi"}</td>
                      <td className="py-3 px-4 text-right">
                        {log.status === "HADIR" ? (
                          <span className="inline-flex items-center gap-1 rounded bg-emerald-50 px-2 py-1 text-[10px] font-medium text-emerald-700 border border-emerald-100">
                            <CheckCircle2 className="h-3 w-3" /> Hadir
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 rounded bg-red-50 px-2 py-1 text-[10px] font-medium text-red-700 border border-red-100">
                            <AlertTriangle className="h-3 w-3" /> {log.status}
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {!isLoading && filteredData.length > 0 && (
          <div className="flex items-center justify-between px-4 py-3 border-t border-slate-100 bg-slate-50/50">
            <span className="text-[11px] text-slate-500 font-medium">
              Hal {currentPage} / {totalPages}
            </span>
            <div className="flex items-center gap-1">
              <button disabled={currentPage === 1} onClick={() => setCurrentPage((p) => p - 1)} className="p-1 rounded border border-slate-200 text-slate-500 hover:bg-slate-50 disabled:opacity-30">
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button disabled={currentPage === totalPages} onClick={() => setCurrentPage((p) => p + 1)} className="p-1 rounded border border-slate-200 text-slate-500 hover:bg-slate-50 disabled:opacity-30">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* ─── CUSTOM MODAL: SIMULASI SCANNER QR ─── */}
      {showQrModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between p-4 border-b border-slate-100 bg-slate-50/50">
              <h3 className="text-[14px] font-bold text-slate-800 flex items-center gap-2">
                <ScanLine className="h-4 w-4 text-indigo-600" /> Simulasi Kamera QR
              </h3>
              <button onClick={() => setShowQrModal(false)} className="text-slate-400 hover:text-slate-600 transition-colors">
                <XCircle className="h-5 w-5" />
              </button>
            </div>

            <div className="p-5 flex flex-col gap-4">
              <p className="text-[12px] text-slate-500 leading-relaxed">Masukkan ID Pertemuan Kelas (Token Rahasia) yang ditampilkan di layar proyektor Dosen Anda:</p>

              <input
                type="text"
                placeholder="Contoh: cm123abcd..."
                value={qrInput}
                onChange={(e) => setQrInput(e.target.value)}
                className="w-full text-[13px] font-mono p-3 rounded-lg border border-slate-200 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all bg-slate-50"
                autoFocus
              />

              <div className="flex gap-3 mt-2">
                <button onClick={() => setShowQrModal(false)} className="flex-1 py-2.5 rounded-lg border border-slate-200 text-[12px] font-medium text-slate-600 hover:bg-slate-50 transition-colors">
                  Batal
                </button>
                <button
                  onClick={handleProcessQR}
                  disabled={!qrInput.trim()}
                  className="flex-1 py-2.5 rounded-lg bg-indigo-600 text-[12px] font-bold text-white hover:bg-indigo-700 shadow-md shadow-indigo-500/20 disabled:opacity-50 transition-colors"
                >
                  Verifikasi
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
