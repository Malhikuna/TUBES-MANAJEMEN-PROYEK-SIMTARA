"use client";

import { useState, useEffect } from "react";
import { AlertTriangle, TrendingDown, CheckCircle2, Search, Filter, Mail, ChevronRight, UserX, Activity, Loader2 } from "lucide-react";
import Pagination from "@/components/shared/Pagination";
import Toast from "@/components/shared/Toast";
import ModalIntervensi from "@/components/ews/ModalIntervensi";
import { ewsService, AlertMahasiswa } from "@/services/ews.service";

export default function EWSPage() {
  const [alerts, setAlerts] = useState<AlertMahasiswa[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // State untuk Filter & Pagination
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("ALL");
  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 10;

  // State untuk Broadcast & Toast
  const [isBroadcasting, setIsBroadcasting] = useState(false);
  const [toast, setToast] = useState<{ isVisible: boolean; message: string; type: "success" | "error" }>({
    isVisible: false,
    message: "",
    type: "success",
  });

  // State untuk Modal Detail Intervensi
  const [selectedStudent, setSelectedStudent] = useState<AlertMahasiswa | null>(null);

  const showToast = (message: string, type: "success" | "error" = "success") => setToast({ isVisible: true, message, type });

  useEffect(() => {
    const fetchEws = async () => {
      setIsLoading(true);
      try {
        const data = await ewsService.getAlerts();
        setAlerts(data || []);
      } catch (error) {
        console.error("Gagal mengambil data EWS", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchEws();
  }, []);

  // Reset pagination saat pencarian atau filter diubah
  useEffect(() => {
    setCurrentPage(1);
  }, [search, filterStatus]);

  // Logika Filter Dinamis (Gabungan Search & Dropdown)
  const filteredData = alerts.filter((mhs) => {
    const matchSearch = mhs.nama.toLowerCase().includes(search.toLowerCase()) || mhs.nim.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === "ALL" || mhs.status === filterStatus;
    return matchSearch && matchStatus;
  });

  // Logika Pagination
  const totalPages = Math.ceil(filteredData.length / ITEMS_PER_PAGE);
  const paginatedData = filteredData.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  // Kalkulasi Metrik Otomatis
  const kritisCount = alerts.filter((a) => a.status === "KRITIS").length;
  const peringatanCount = alerts.filter((a) => a.status === "PERINGATAN").length;
  const totalMhs = 502; // Angka estimasi total mahasiswa dari database
  const amanCount = Math.max(0, totalMhs - kritisCount - peringatanCount);

  // Fungsi Eksekusi Broadcast SP
  const handleBroadcast = () => {
    if (alerts.length === 0) return;

    setIsBroadcasting(true);
    // Simulasi jeda waktu pengiriman email ke ratusan mahasiswa
    setTimeout(() => {
      setIsBroadcasting(false);
      showToast(`Berhasil! Surat Peringatan (SP) telah dikirim ke alamat email ${kritisCount + peringatanCount} mahasiswa.`, "success");
    }, 2000);
  };

  // Fungsi Menyimpan log intervensi
  const handleLogIntervention = () => {
    if (!selectedStudent) return;
    showToast(`Log intervensi untuk ${selectedStudent.nama} berhasil dicatat di sistem.`);
    setSelectedStudent(null); // Tutup modal
  };

  return (
    <div className="flex flex-col gap-5 p-6 animate-in fade-in duration-500 pb-24">
      {/* ─── Topbar ─── */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-[17px] font-medium tracking-tight text-slate-800">Early Warning System (EWS)</h1>
          <p className="mt-0.5 text-[12px] text-slate-400">Deteksi dini anomali akademik: IPK rendah, absensi buruk, dan defisit SKS.</p>
        </div>

        {/* Tombol Broadcast dengan State Loading */}
        <button
          onClick={handleBroadcast}
          disabled={isBroadcasting || alerts.length === 0}
          className="flex items-center gap-1.5 rounded-lg bg-red-600 hover:bg-red-700 disabled:bg-red-400 disabled:cursor-not-allowed px-4 py-2 text-[11px] font-medium text-white transition-colors shadow-sm shadow-red-200"
        >
          {isBroadcasting ? (
            <>
              <Loader2 className="h-3.5 w-3.5 animate-spin" /> Memproses Pengiriman...
            </>
          ) : (
            <>
              <Mail className="h-3.5 w-3.5" /> Broadcast Surat Peringatan (SP)
            </>
          )}
        </button>
      </div>

      {/* ─── Metrics Row ─── */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
        <div className="rounded-xl border border-red-200/80 bg-red-50/50 p-4 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute right-0 top-0 p-4 opacity-10 pointer-events-none">
            <AlertTriangle className="h-16 w-16 text-red-600" />
          </div>
          <div className="flex items-center gap-2 mb-2 relative z-10">
            <div className="h-5 w-5 rounded bg-red-100 text-red-600 flex items-center justify-center">
              <AlertTriangle className="h-3 w-3" />
            </div>
            <p className="text-[11px] font-bold text-red-900 uppercase tracking-wider">Status Kritis</p>
          </div>
          <div className="relative z-10">
            <p className="text-[28px] font-medium leading-none text-red-700">{isLoading ? "-" : kritisCount}</p>
            <p className="text-[10px] text-red-600/70 mt-1 font-medium">Mahasiswa terancam Drop Out</p>
          </div>
        </div>

        <div className="rounded-xl border border-amber-200/80 bg-amber-50/50 p-4 flex flex-col justify-between">
          <div className="flex items-center gap-2 mb-2">
            <div className="h-5 w-5 rounded bg-amber-100 text-amber-600 flex items-center justify-center">
              <TrendingDown className="h-3 w-3" />
            </div>
            <p className="text-[11px] font-bold text-amber-900 uppercase tracking-wider">Perhatian Khusus</p>
          </div>
          <div>
            <p className="text-[28px] font-medium leading-none text-amber-700">{isLoading ? "-" : peringatanCount}</p>
            <p className="text-[10px] text-amber-600/70 mt-1 font-medium">Penurunan performa signifikan</p>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200/80 bg-white p-4 flex flex-col justify-between">
          <div className="flex items-center gap-2 mb-2">
            <div className="h-5 w-5 rounded bg-slate-100 text-slate-500 flex items-center justify-center">
              <Activity className="h-3 w-3" />
            </div>
            <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Tindakan SP Aktif</p>
          </div>
          <div>
            <p className="text-[28px] font-medium leading-none text-slate-800">0</p>
            <p className="text-[10px] text-slate-400 mt-1 font-medium">Surat Peringatan 1 & 2 dikirim</p>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200/80 bg-white p-4 flex flex-col justify-between">
          <div className="flex items-center gap-2 mb-2">
            <div className="h-5 w-5 rounded bg-emerald-50 text-emerald-500 flex items-center justify-center">
              <CheckCircle2 className="h-3 w-3" />
            </div>
            <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Status Aman</p>
          </div>
          <div>
            <p className="text-[28px] font-medium leading-none text-slate-800">{isLoading ? "-" : amanCount.toLocaleString("id-ID")}</p>
            <p className="text-[10px] text-slate-400 mt-1 font-medium">Di atas ambang batas risiko</p>
          </div>
        </div>
      </div>

      {/* ─── High-Density Data Table ─── */}
      <div className="rounded-xl border border-slate-200/80 bg-white flex flex-col shadow-sm">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between border-b border-slate-100 p-4 bg-slate-50/50 rounded-t-xl gap-4">
          <div className="flex items-center gap-2">
            <UserX className="h-4 w-4 text-slate-400" />
            <h2 className="text-[13px] font-medium text-slate-800">Daftar Pengawasan Akademik</h2>
          </div>

          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
              <input
                type="text"
                placeholder="Cari NIM atau Nama..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="h-8 w-64 rounded-md border border-slate-200 bg-white pl-8 pr-3 text-[11px] text-slate-700 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              />
            </div>

            <div className="flex items-center gap-2 border-l border-slate-200 pl-2">
              <Filter className="h-3.5 w-3.5 text-slate-400" />
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="h-8 rounded-md border border-slate-200 bg-white px-2 text-[11px] font-medium text-slate-600 hover:bg-slate-50 focus:outline-none focus:border-indigo-500 cursor-pointer"
              >
                <option value="ALL">Semua Tingkat Risiko</option>
                <option value="KRITIS">Status: Kritis</option>
                <option value="PERINGATAN">Status: Perhatian Khusus</option>
              </select>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto min-h-[400px]">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-100 bg-white">
                <th className="pb-2.5 pt-3 px-4 text-[10px] font-medium text-slate-400 uppercase w-[25%]">Mahasiswa</th>
                <th className="pb-2.5 pt-3 px-4 text-[10px] font-medium text-slate-400 uppercase text-center">IPK (&lt; 2.0)</th>
                <th className="pb-2.5 pt-3 px-4 text-[10px] font-medium text-slate-400 uppercase text-center">Kehadiran (&lt; 75%)</th>
                <th className="pb-2.5 pt-3 px-4 text-[10px] font-medium text-slate-400 uppercase text-center">SKS Total</th>
                <th className="pb-2.5 pt-3 px-4 text-[10px] font-medium text-slate-400 uppercase">Status & Kontak</th>
                <th className="pb-2.5 pt-3 px-4 text-[10px] font-medium text-slate-400 uppercase text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {isLoading && (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-slate-400">
                    <Loader2 className="h-6 w-6 animate-spin mx-auto mb-2 text-indigo-500" />
                    Memindai anomali data akademik...
                  </td>
                </tr>
              )}

              {!isLoading && filteredData.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-slate-400">
                    Tidak ada mahasiswa yang sesuai dengan kriteria filter.
                  </td>
                </tr>
              )}

              {!isLoading &&
                paginatedData.map((mhs) => {
                  const isIpkRisk = mhs.ipk < 2.0;
                  const isAbsenRisk = mhs.absensi < 75;
                  const isSksRisk = mhs.sks < 15;

                  return (
                    <tr key={mhs.id} className="hover:bg-slate-50/50 transition-colors group">
                      <td className="py-3 px-4">
                        <p className="text-[12px] font-medium text-slate-800 leading-snug">{mhs.nama}</p>
                        <p className="text-[10px] font-mono text-slate-500 mt-0.5">{mhs.nim}</p>
                      </td>

                      <td className="py-3 px-4 text-center">
                        <span className={`text-[12px] font-mono font-bold ${isIpkRisk ? "text-red-600 bg-red-50 px-2 py-0.5 rounded" : "text-slate-600"}`}>{mhs.ipk.toFixed(2)}</span>
                      </td>

                      <td className="py-3 px-4 text-center">
                        <span className={`text-[12px] font-mono font-bold ${isAbsenRisk ? "text-amber-600 bg-amber-50 px-2 py-0.5 rounded" : "text-slate-600"}`}>{mhs.absensi}%</span>
                      </td>

                      <td className="py-3 px-4 text-center">
                        <span className={`text-[12px] font-mono font-bold ${isSksRisk ? "text-red-600 bg-red-50 px-2 py-0.5 rounded" : "text-slate-600"}`}>{mhs.sks}</span>
                      </td>

                      <td className="py-3 px-4">
                        <div className="flex flex-col gap-1.5 items-start">
                          <span
                            className={`inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider border ${
                              mhs.status === "KRITIS" ? "bg-red-50 text-red-600 border-red-200" : "bg-amber-50 text-amber-600 border-amber-200"
                            }`}
                          >
                            {mhs.status === "KRITIS" ? <AlertTriangle className="h-2.5 w-2.5" /> : <TrendingDown className="h-2.5 w-2.5" />}
                            {mhs.status}
                          </span>
                          <span className="text-[9px] text-slate-400 flex items-center gap-1">
                            <Mail className="h-2.5 w-2.5" /> {mhs.lastContact}
                          </span>
                        </div>
                      </td>

                      <td className="py-3 px-4 text-right">
                        <button
                          onClick={() => setSelectedStudent(mhs)}
                          className="inline-flex items-center justify-center h-7 w-7 rounded border border-slate-200 bg-white text-slate-400 hover:text-indigo-600 hover:border-indigo-200 transition-colors shadow-sm"
                          title="Lihat Detail & Intervensi"
                        >
                          <ChevronRight className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
            </tbody>
          </table>
        </div>

        {/* Footer Pagination */}
        {!isLoading && filteredData.length > 0 && (
          <div className="flex items-center justify-between border-t border-slate-100 px-4 py-3 bg-white rounded-b-xl">
            <span className="text-[11px] text-slate-500 font-medium">
              Menampilkan {(currentPage - 1) * ITEMS_PER_PAGE + 1}-{Math.min(currentPage * ITEMS_PER_PAGE, filteredData.length)} dari {filteredData.length} mahasiswa berisiko
            </span>
            <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
          </div>
        )}
      </div>

      {/* ─── MODAL DETAIL INTERVENSI ─── */}
      <ModalIntervensi student={selectedStudent} onClose={() => setSelectedStudent(null)} onLogIntervention={handleLogIntervention} />

      {/* Toast Notification */}
      <Toast isVisible={toast.isVisible} message={toast.message} type={toast.type} onClose={() => setToast({ ...toast, isVisible: false })} />
    </div>
  );
}
