"use client";

import { useState, useEffect, useMemo } from "react";
import { BookCheck, Search, Filter, CheckCircle2, XCircle, Clock, ChevronLeft, ChevronRight, Loader2, BookOpen, AlertTriangle, FileText, User } from "lucide-react";
import { krsService, Krs, StatusKRS } from "@/services/krs.service";

export default function ApprovalKrsPage() {
  const [krsList, setKrsList] = useState<Krs[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"SEMUA" | "DIAJUKAN" | "DISETUJUI" | "DITOLAK">("DIAJUKAN");
  const [search, setSearch] = useState("");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 8;

  // Modal Review State
  const [selectedKrsId, setSelectedKrsId] = useState<string | null>(null);
  const [krsDetail, setKrsDetail] = useState<Krs | null>(null);
  const [isDetailLoading, setIsDetailLoading] = useState(false);
  const [catatan, setCatatan] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  // 1. Fetch Semua KRS (Filter hanya yang sudah diajukan ke atas, abaikan DRAFT)
  const fetchAllKrs = async () => {
    setIsLoading(true);
    try {
      const data = await krsService.getAll();
      // Sembunyikan status DRAFT karena mahasiswa belum submit
      setKrsList((data || []).filter((k) => k.status !== "DRAFT"));
    } catch (error) {
      console.error("Gagal menarik data KRS", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAllKrs();
  }, []);

  // 2. Buka Modal Review & Fetch Detail (Lazy Load untuk performa Enterprise)
  const handleOpenReview = async (id: string) => {
    setSelectedKrsId(id);
    setIsDetailLoading(true);
    setCatatan("");
    try {
      const detail = await krsService.getById(id);
      setKrsDetail(detail);
      setCatatan(detail.catatanDosen || "");
    } catch (error) {
      alert("Gagal memuat detail KRS.");
      setSelectedKrsId(null);
    } finally {
      setIsDetailLoading(false);
    }
  };

  // 3. Proses Approval (Setuju / Tolak)
  const handleApproval = async (statusTarget: "DISETUJUI" | "DITOLAK") => {
    if (!selectedKrsId) return;
    setIsProcessing(true);
    try {
      await krsService.processApproval(selectedKrsId, statusTarget, catatan);

      // Update state lokal agar tidak perlu fetch ulang seluruh tabel
      setKrsList((prev) => prev.map((k) => (k.id === selectedKrsId ? { ...k, status: statusTarget, catatanDosen: catatan } : k)));

      setSelectedKrsId(null);
      setKrsDetail(null);
    } catch (error) {
      alert(`Gagal memproses KRS menjadi ${statusTarget}`);
    } finally {
      setIsProcessing(false);
    }
  };

  // --- Filtering & Pagination Logic ---
  const filteredData = krsList.filter((k) => {
    const matchTab = activeTab === "SEMUA" || k.status === activeTab;
    const matchSearch = k.mahasiswa?.namaLengkap.toLowerCase().includes(search.toLowerCase()) || k.mahasiswa?.nim.includes(search);
    return matchTab && matchSearch;
  });

  const totalPages = Math.ceil(filteredData.length / ITEMS_PER_PAGE) || 1;
  const paginatedData = filteredData.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  // --- Analytics ---
  const totalDiajukan = krsList.filter((k) => k.status === "DIAJUKAN").length;
  const totalDisetujui = krsList.filter((k) => k.status === "DISETUJUI").length;
  const totalDitolak = krsList.filter((k) => k.status === "DITOLAK").length;

  return (
    <div className="flex flex-col gap-5 p-6 animate-in fade-in duration-500 pb-24">
      {/* ─── Header ─── */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-[17px] font-medium tracking-tight text-slate-800">Persetujuan KRS (Dosen Wali)</h1>
          <p className="mt-0.5 text-[12px] text-slate-400">Verifikasi beban studi mahasiswa perwalian Anda untuk semester ini.</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-3 py-1.5 bg-indigo-50 text-indigo-700 text-[11px] font-bold tracking-wider uppercase border border-indigo-200 rounded-lg flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5" /> Ganjil 2026/2027
          </span>
        </div>
      </div>

      {/* ─── Metrics Cards ─── */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
        <div className="rounded-xl border border-slate-200/80 bg-white p-4 flex flex-col justify-between shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <FileText className="h-4 w-4 text-slate-500" strokeWidth={2} />
            <p className="text-[11px] font-medium text-slate-500">Total Berkas KRS</p>
          </div>
          <p className="text-[24px] font-medium leading-none text-slate-800">{isLoading ? "-" : krsList.length}</p>
        </div>
        <div className="rounded-xl border border-amber-200/80 bg-amber-50/30 p-4 flex flex-col justify-between shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <Clock className="h-4 w-4 text-amber-600" strokeWidth={2} />
            <p className="text-[11px] font-medium text-amber-700">Perlu Direview</p>
          </div>
          <p className="text-[24px] font-medium leading-none text-amber-700">{isLoading ? "-" : totalDiajukan}</p>
        </div>
        <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/30 p-4 flex flex-col justify-between shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" strokeWidth={2} />
            <p className="text-[11px] font-medium text-emerald-700">Disetujui</p>
          </div>
          <p className="text-[24px] font-medium leading-none text-emerald-700">{isLoading ? "-" : totalDisetujui}</p>
        </div>
        <div className="rounded-xl border border-red-200/80 bg-red-50/30 p-4 flex flex-col justify-between shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <XCircle className="h-4 w-4 text-red-600" strokeWidth={2} />
            <p className="text-[11px] font-medium text-red-700">Ditolak / Revisi</p>
          </div>
          <p className="text-[24px] font-medium leading-none text-red-700">{isLoading ? "-" : totalDitolak}</p>
        </div>
      </div>

      {/* ─── High-Density DataGrid ─── */}
      <div className="bg-white border border-slate-200/80 rounded-xl shadow-sm flex flex-col overflow-hidden">
        {/* Table Toolbar & Tabs */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between border-b border-slate-100 p-4 bg-slate-50/50 gap-4">
          <div className="flex items-center gap-1 bg-slate-200/50 p-1 rounded-lg">
            {[
              { id: "DIAJUKAN", label: "Perlu Review" },
              { id: "DISETUJUI", label: "Disetujui" },
              { id: "DITOLAK", label: "Ditolak" },
              { id: "SEMUA", label: "Semua" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id as any);
                  setCurrentPage(1);
                }}
                className={`px-3 py-1.5 text-[11px] font-medium rounded-md transition-all ${activeTab === tab.id ? "bg-white text-slate-800 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
              <input
                type="text"
                placeholder="Cari NIM / Nama..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setCurrentPage(1);
                }}
                className="h-8 w-56 rounded-md border border-slate-200 bg-white pl-8 pr-3 text-[11px] text-slate-700 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              />
            </div>
          </div>
        </div>

        {/* The Grid */}
        <div className="overflow-x-auto min-h-[300px]">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white border-b border-slate-100 text-[10px] font-medium text-slate-400 uppercase tracking-widest">
                <th className="px-4 py-3 border-r border-slate-50 w-12 text-center">No</th>
                <th className="px-4 py-3 border-r border-slate-50">Identitas Mahasiswa</th>
                <th className="px-4 py-3 border-r border-slate-50">Tgl Pengajuan</th>
                <th className="px-4 py-3 border-r border-slate-50 text-center w-36">Status Validasi</th>
                <th className="px-4 py-3 w-32 text-center">Tindakan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-[12px]">
              {isLoading ? (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-slate-400">
                    <Loader2 className="h-6 w-6 animate-spin mx-auto mb-2 text-indigo-500" />
                    Memuat data pengajuan...
                  </td>
                </tr>
              ) : paginatedData.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-slate-400 text-[12px]">
                    Tidak ada dokumen KRS pada tab ini.
                  </td>
                </tr>
              ) : (
                paginatedData.map((krs, idx) => {
                  const globalIdx = (currentPage - 1) * ITEMS_PER_PAGE + idx + 1;
                  return (
                    <tr key={krs.id} className="hover:bg-slate-50/50 transition-colors group">
                      <td className="px-4 py-3 text-center text-slate-400 font-mono text-[11px]">{globalIdx}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600 font-bold text-[10px] uppercase">{krs.mahasiswa?.namaLengkap?.substring(0, 2)}</div>
                          <div>
                            <p className="font-medium text-slate-800 leading-tight">{krs.mahasiswa?.namaLengkap}</p>
                            <p className="text-[10px] text-slate-500 font-mono mt-0.5">{krs.mahasiswa?.nim}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-[11px] text-slate-600">{krs.tanggalPengajuan ? new Date(krs.tanggalPengajuan).toLocaleDateString("id-ID", { day: "2-digit", month: "short", year: "numeric" }) : "-"}</td>
                      <td className="px-4 py-3 text-center">
                        <span
                          className={`inline-flex items-center justify-center gap-1 rounded px-2 py-1 text-[9px] font-bold uppercase tracking-wider border ${
                            krs.status === "DIAJUKAN" ? "bg-amber-50 text-amber-600 border-amber-200" : krs.status === "DISETUJUI" ? "bg-emerald-50 text-emerald-600 border-emerald-200" : "bg-red-50 text-red-600 border-red-200"
                          }`}
                        >
                          {krs.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-center">
                        <button
                          onClick={() => handleOpenReview(krs.id)}
                          className={`px-3 py-1.5 rounded-lg text-[11px] font-medium transition-all shadow-sm flex items-center justify-center w-full gap-1.5 ${
                            krs.status === "DIAJUKAN" ? "bg-indigo-600 hover:bg-indigo-700 text-white" : "bg-white border border-slate-200 hover:bg-slate-50 text-slate-700"
                          }`}
                        >
                          <BookCheck className="w-3.5 h-3.5" /> Review
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Custom Inline Pagination */}
        {!isLoading && filteredData.length > 0 && (
          <div className="flex items-center justify-between px-4 py-3 border-t border-slate-100 bg-slate-50/50">
            <span className="text-[11px] text-slate-500 font-medium">
              Menampilkan {(currentPage - 1) * ITEMS_PER_PAGE + 1} - {Math.min(currentPage * ITEMS_PER_PAGE, filteredData.length)} dari {filteredData.length} Data
            </span>
            <div className="flex items-center gap-1 bg-white border border-slate-200 rounded-lg p-1 shadow-sm">
              <button disabled={currentPage === 1} onClick={() => setCurrentPage((p) => p - 1)} className="p-1 rounded text-slate-500 hover:bg-slate-100 disabled:opacity-30">
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-[11px] font-bold text-slate-700 px-2">
                Hal {currentPage} / {totalPages}
              </span>
              <button disabled={currentPage === totalPages} onClick={() => setCurrentPage((p) => p + 1)} className="p-1 rounded text-slate-500 hover:bg-slate-100 disabled:opacity-30">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* ─── MODAL REVIEW KRS (SPLIT PANEL) ─── */}
      {selectedKrsId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden animate-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-4 border-b border-slate-100 bg-slate-50">
              <h3 className="text-[14px] font-bold text-slate-800 flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-indigo-600" /> Review Lembar KRS Mahasiswa
              </h3>
              <button onClick={() => setSelectedKrsId(null)} className="p-1 rounded-md text-slate-400 hover:bg-slate-200 hover:text-slate-600 transition-colors">
                <XCircle className="h-5 w-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="flex flex-col md:flex-row flex-1 overflow-hidden">
              {/* Left Panel: Daftar Kelas (Scrollable) */}
              <div className="flex-1 border-r border-slate-100 bg-white overflow-y-auto custom-scrollbar p-5">
                {isDetailLoading ? (
                  <div className="flex flex-col items-center justify-center h-full text-indigo-600 space-y-3">
                    <Loader2 className="h-8 w-8 animate-spin" />
                    <p className="text-[11px] font-medium text-slate-500">Membongkar arsip KRS...</p>
                  </div>
                ) : krsDetail ? (
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 bg-slate-50 border border-slate-100 p-3 rounded-xl mb-4">
                      <div className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-500">
                        <User className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-[14px] font-bold text-slate-800 leading-tight">{krsDetail.mahasiswa?.namaLengkap}</p>
                        <p className="text-[11px] font-mono text-slate-500">{krsDetail.mahasiswa?.nim}</p>
                      </div>
                    </div>

                    <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">Daftar Mata Kuliah Terpilih</h4>

                    <div className="space-y-2">
                      {krsDetail.items?.map((item, idx) => (
                        <div key={item.id} className="p-3 rounded-lg border border-slate-200 bg-white flex flex-col gap-1.5 hover:border-indigo-200 transition-colors">
                          <div className="flex justify-between items-start">
                            <p className="text-[13px] font-bold text-slate-800 leading-tight">{item.kelasKuliah?.mataKuliah?.nama}</p>
                            <span className="text-[10px] font-bold bg-indigo-50 text-indigo-700 px-1.5 py-0.5 rounded border border-indigo-100">{item.kelasKuliah?.mataKuliah?.sks} SKS</span>
                          </div>
                          <div className="flex items-center gap-3 text-[11px] text-slate-500">
                            <span className="font-mono">{item.kelasKuliah?.mataKuliah?.kode}</span>
                            <span>•</span>
                            <span>Grup {item.kelasKuliah?.namaKelas}</span>
                            <span>•</span>
                            <span>
                              {item.kelasKuliah?.hari}, {item.kelasKuliah?.jamMulai}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Total SKS Auto Calc */}
                    <div className="mt-4 flex justify-between items-center p-3 bg-indigo-900 text-white rounded-xl shadow-inner">
                      <span className="text-[12px] font-medium opacity-90">Total Beban Studi:</span>
                      <span className="text-[16px] font-bold">{krsDetail.items?.reduce((acc, curr) => acc + (curr.kelasKuliah?.mataKuliah?.sks || 0), 0)} SKS</span>
                    </div>
                  </div>
                ) : null}
              </div>

              {/* Right Panel: Approval Action */}
              <div className="w-full md:w-[320px] bg-slate-50 flex flex-col p-5 shrink-0">
                <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-800 mb-4 flex items-center gap-1.5">
                  <AlertTriangle className="h-3.5 w-3.5 text-amber-500" /> Keputusan Dosen Wali
                </h4>

                <div className="space-y-4 flex-1">
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-medium text-slate-600">Catatan / Revisi (Opsional)</label>
                    <textarea
                      value={catatan}
                      onChange={(e) => setCatatan(e.target.value)}
                      placeholder="Masukkan catatan jika ada revisi jadwal..."
                      className="w-full text-[12px] p-3 rounded-lg border border-slate-200 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 min-h-[120px] resize-none bg-white"
                      disabled={isDetailLoading || isProcessing}
                    ></textarea>
                    <p className="text-[9px] text-slate-400 leading-relaxed">Jika ditolak, mahasiswa harus merevisi daftar kelas berdasarkan catatan di atas.</p>
                  </div>
                </div>

                <div className="flex flex-col gap-2 mt-6">
                  <button
                    onClick={() => handleApproval("DISETUJUI")}
                    disabled={isDetailLoading || isProcessing || krsDetail?.status === "DISETUJUI"}
                    className="w-full py-2.5 rounded-lg bg-emerald-600 text-[12px] font-bold text-white hover:bg-emerald-700 shadow-md shadow-emerald-500/20 disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-2 transition-all"
                  >
                    {isProcessing ? <Loader2 className="h-4 w-4 animate-spin" /> : <CheckCircle2 className="h-4 w-4" />}
                    Setujui KRS
                  </button>
                  <button
                    onClick={() => handleApproval("DITOLAK")}
                    disabled={isDetailLoading || isProcessing || krsDetail?.status === "DITOLAK"}
                    className="w-full py-2.5 rounded-lg bg-white border border-red-200 text-[12px] font-bold text-red-600 hover:bg-red-50 disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-2 transition-all"
                  >
                    {isProcessing ? <Loader2 className="h-4 w-4 animate-spin text-slate-400" /> : <XCircle className="h-4 w-4" />}
                    Tolak / Minta Revisi
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
