"use client";

import { useState, useEffect } from "react";
import { Search, Filter, CheckCircle2, Clock, FileText, User, AlertCircle, ChevronRight, Loader2 } from "lucide-react";
import { tugasAkhirService, TugasAkhir } from "@/services/tugas-akhir.service";

// Helper untuk format tanggal
const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
};

// Helper untuk Progress Bar
const getProgress = (status: string) => {
  switch (status) {
    case "PENGAJUAN":
      return 10;
    case "REVISI_PROPOSAL":
      return 30;
    case "PROSES_BIMBINGAN":
      return 65;
    case "SIAP_SIDANG":
      return 90;
    case "LULUS":
      return 100;
    default:
      return 0;
  }
};

export default function TugasAkhirAdminPage() {
  const [dataTA, setDataTA] = useState<TugasAkhir[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"SEMUA" | "PENGAJUAN" | "PROSES_BIMBINGAN" | "SIAP_SIDANG">("SEMUA");
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await tugasAkhirService.getAll();
        setDataTA(res || []);
      } catch (error) {
        console.error("Gagal menarik data TA", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  // Filter Dinamis
  const filteredData = dataTA.filter((t) => {
    const matchTab = activeTab === "SEMUA" || t.status === activeTab;
    const matchSearch = t.mahasiswa.namaLengkap.toLowerCase().includes(search.toLowerCase()) || t.mahasiswa.nim.includes(search);
    return matchTab && matchSearch;
  });

  // Metrik Dinamis
  const totalAktif = dataTA.length;
  const totalPengajuan = dataTA.filter((t) => t.status === "PENGAJUAN").length;
  const totalBimbingan = dataTA.filter((t) => t.status === "PROSES_BIMBINGAN").length;
  const totalSiapSidang = dataTA.filter((t) => t.status === "SIAP_SIDANG").length;

  return (
    <div className="flex flex-col gap-5 p-6 animate-in fade-in duration-500 pb-24">
      {/* ─── Topbar ─── */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-[17px] font-medium tracking-tight text-slate-800">Manajemen Tugas Akhir</h1>
          <p className="mt-0.5 text-[12px] text-slate-400">Monitoring progres skripsi, penetapan pembimbing, dan persetujuan sidang.</p>
        </div>
        <button className="flex items-center gap-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 px-4 py-2 text-[11px] font-medium text-white transition-colors shadow-sm">
          <FileText className="h-3.5 w-3.5" /> Unduh Rekapitulasi
        </button>
      </div>

      {/* ─── Metrics Row ─── */}
      <div className="grid grid-cols-4 gap-3">
        {[
          { label: "Total Mahasiswa Aktif TA", val: totalAktif, icon: User, color: "text-slate-700" },
          { label: "Menunggu Persetujuan", val: totalPengajuan, icon: Clock, color: "text-amber-600" },
          { label: "Dalam Proses Bimbingan", val: totalBimbingan, icon: FileText, color: "text-indigo-600" },
          { label: "Siap Sidang Akhir", val: totalSiapSidang, icon: CheckCircle2, color: "text-emerald-600" },
        ].map((s, i) => (
          <div key={i} className="rounded-xl border border-slate-200/80 bg-white p-4 flex flex-col justify-between shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <s.icon className={`h-4 w-4 ${s.color}`} strokeWidth={2} />
              <p className="text-[11px] font-medium text-slate-500">{s.label}</p>
            </div>
            <p className={`text-[24px] font-medium leading-none ${s.color}`}>{isLoading ? "-" : s.val}</p>
          </div>
        ))}
      </div>

      {/* ─── High-Density Data Table ─── */}
      <div className="rounded-xl border border-slate-200/80 bg-white flex flex-col shadow-sm">
        {/* Toolbar & Tabs */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between border-b border-slate-100 p-4 bg-slate-50/50 rounded-t-xl gap-4">
          <div className="flex items-center gap-1 bg-slate-200/50 p-1 rounded-lg">
            {[
              { id: "SEMUA", label: "Semua Data" },
              { id: "PENGAJUAN", label: "Pengajuan" },
              { id: "PROSES_BIMBINGAN", label: "Bimbingan" },
              { id: "SIAP_SIDANG", label: "Siap Sidang" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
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
                placeholder="Cari NIM atau Nama..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="h-8 w-56 rounded-md border border-slate-200 bg-white pl-8 pr-3 text-[11px] text-slate-700 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              />
            </div>
            <button className="flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-500 hover:bg-slate-50">
              <Filter className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Data Grid */}
        <div className="overflow-x-auto min-h-[300px]">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-100 bg-white">
                <th className="pb-2.5 pt-3 px-4 text-[10px] font-medium text-slate-400 uppercase">Mahasiswa</th>
                <th className="pb-2.5 pt-3 px-4 text-[10px] font-medium text-slate-400 uppercase w-[35%]">Judul Penelitian</th>
                <th className="pb-2.5 pt-3 px-4 text-[10px] font-medium text-slate-400 uppercase">Pembimbing Utama</th>
                <th className="pb-2.5 pt-3 px-4 text-[10px] font-medium text-slate-400 uppercase">Progres</th>
                <th className="pb-2.5 pt-3 px-4 text-[10px] font-medium text-slate-400 uppercase">Status & Update</th>
                <th className="pb-2.5 pt-3 px-4 text-[10px] font-medium text-slate-400 uppercase text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {isLoading && (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-slate-400">
                    <Loader2 className="h-6 w-6 animate-spin mx-auto mb-2 text-indigo-500" />
                    Menarik data penelitian...
                  </td>
                </tr>
              )}

              {!isLoading &&
                filteredData.map((thesis) => {
                  const progressVal = getProgress(thesis.status);

                  return (
                    <tr key={thesis.id} className="hover:bg-slate-50/50 transition-colors group">
                      <td className="py-3 px-4">
                        <p className="text-[12px] font-medium text-slate-800 leading-snug">{thesis.mahasiswa.namaLengkap}</p>
                        <p className="text-[10px] font-mono text-slate-400 mt-0.5">{thesis.mahasiswa.nim}</p>
                      </td>
                      <td className="py-3 px-4">
                        <p className="text-[11px] font-medium text-slate-700 leading-relaxed line-clamp-2 pr-4">{thesis.judul}</p>
                      </td>
                      <td className="py-3 px-4">
                        <p className="text-[11px] font-medium text-slate-600">{thesis.pembimbing1.namaLengkap}</p>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2 max-w-[120px]">
                          <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                            <div className={`h-full rounded-full ${progressVal >= 90 ? "bg-emerald-500" : "bg-indigo-500"}`} style={{ width: `${progressVal}%` }} />
                          </div>
                          <span className="text-[10px] font-mono font-medium text-slate-600 w-6">{progressVal}%</span>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className={`inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider border mb-1 ${
                            thesis.status === "PENGAJUAN"
                              ? "bg-amber-50 text-amber-600 border-amber-200"
                              : thesis.status === "PROSES_BIMBINGAN"
                                ? "bg-indigo-50 text-indigo-600 border-indigo-200"
                                : "bg-emerald-50 text-emerald-600 border-emerald-200"
                          }`}
                        >
                          {thesis.status.replace("_", " ")}
                        </span>
                        <p className="text-[9px] text-slate-400">{formatDate(thesis.updatedAt)}</p>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <button className="text-[11px] font-medium text-indigo-600 hover:text-indigo-800 transition-colors bg-indigo-50 px-3 py-1.5 rounded-md">Detail</button>
                      </td>
                    </tr>
                  );
                })}

              {!isLoading && filteredData.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-[12px] text-slate-400">
                    Tidak ada data Tugas Akhir yang ditemukan.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
