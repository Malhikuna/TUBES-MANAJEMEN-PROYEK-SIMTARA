"use client";

import { useState } from "react";
import { Search, Filter, CheckCircle2, Clock, XCircle, CheckSquare, ChevronRight, BookOpen, AlertTriangle } from "lucide-react";

// ─── Data Dummy Mahasiswa Perwalian ──────────────────────────────────────────
interface Advisee {
  id: string;
  nim: string;
  nama: string;
  ipk: number;
  sksDiajukan: number;
  maxSks: number;
  status: "MENUNGGU" | "DISETUJUI" | "REVISI" | "BELUM_ISI";
  waktuPengajuan: string;
}

const dummyAdvisees: Advisee[] = [
  { id: "1", nim: "233040080", nama: "La Ode Muh. Ikhsan", ipk: 3.85, sksDiajukan: 24, maxSks: 24, status: "MENUNGGU", waktuPengajuan: "12 Jun, 08:15" },
  { id: "2", nim: "233040091", nama: "Hikmal Maulana", ipk: 3.75, sksDiajukan: 21, maxSks: 24, status: "MENUNGGU", waktuPengajuan: "12 Jun, 09:30" },
  { id: "3", nim: "233040165", nama: "Desi Hafita Ashri", ipk: 3.9, sksDiajukan: 24, maxSks: 24, status: "DISETUJUI", waktuPengajuan: "11 Jun, 14:20" },
  { id: "4", nim: "233040111", nama: "Ahmad Dzaki", ipk: 3.45, sksDiajukan: 22, maxSks: 24, status: "REVISI", waktuPengajuan: "11 Jun, 10:05" },
  { id: "5", nim: "233040090", nama: "Murod Fikri F.", ipk: 2.1, sksDiajukan: 18, maxSks: 20, status: "MENUNGGU", waktuPengajuan: "12 Jun, 11:00" },
  { id: "6", nim: "233040045", nama: "Siti Aminah", ipk: 3.15, sksDiajukan: 0, maxSks: 24, status: "BELUM_ISI", waktuPengajuan: "-" },
];

export default function KrsAdminPage() {
  const [activeTab, setActiveTab] = useState<"SEMUA" | "MENUNGGU" | "DISETUJUI">("SEMUA");
  const [search, setSearch] = useState("");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const filteredData = dummyAdvisees.filter((m) => (activeTab === "SEMUA" || m.status === activeTab) && (m.nama.toLowerCase().includes(search.toLowerCase()) || m.nim.includes(search)));

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const toggleSelectAll = () => {
    if (selectedIds.length === filteredData.filter((m) => m.status === "MENUNGGU").length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filteredData.filter((m) => m.status === "MENUNGGU").map((m) => m.id));
    }
  };

  return (
    <div className="flex flex-col gap-5 p-6 animate-in fade-in duration-500 pb-24">
      {/* ─── Topbar ─── */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-[17px] font-medium tracking-tight text-slate-800">Validasi KRS (Dosen Wali)</h1>
          <p className="mt-0.5 text-[12px] text-slate-400">Tinjau dan setujui Rencana Studi mahasiswa perwalian Anda.</p>
        </div>
      </div>

      {/* ─── Metrics Row (High Density) ─── */}
      <div className="grid grid-cols-4 gap-3">
        {[
          { label: "Total Mahasiswa Perwalian", val: "42", icon: BookOpen, color: "text-slate-700" },
          { label: "Menunggu Validasi", val: "18", icon: Clock, color: "text-amber-600" },
          { label: "KRS Disetujui", val: "20", icon: CheckCircle2, color: "text-emerald-600" },
          { label: "Belum Mengisi KRS", val: "4", icon: AlertTriangle, color: "text-red-500" },
        ].map((s, i) => (
          <div key={i} className="rounded-xl border border-slate-200/80 bg-white p-4 flex flex-col justify-between">
            <div className="flex items-center gap-2 mb-2">
              <s.icon className={`h-4 w-4 ${s.color}`} strokeWidth={2} />
              <p className="text-[11px] font-medium text-slate-500">{s.label}</p>
            </div>
            <p className={`text-[24px] font-medium leading-none ${s.color}`}>{s.val}</p>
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
              { id: "MENUNGGU", label: "Perlu Validasi" },
              { id: "DISETUJUI", label: "Disetujui" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id as any);
                  setSelectedIds([]);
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
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-100 bg-white">
                <th className="pb-2.5 pt-3 px-4 text-[10px] font-medium text-slate-400 uppercase w-10 text-center">
                  <button onClick={toggleSelectAll} className="text-slate-400 hover:text-indigo-600">
                    <CheckSquare className="h-4 w-4 mx-auto" />
                  </button>
                </th>
                <th className="pb-2.5 pt-3 px-4 text-[10px] font-medium text-slate-400 uppercase">Mahasiswa</th>
                <th className="pb-2.5 pt-3 px-4 text-[10px] font-medium text-slate-400 uppercase text-center">IPK</th>
                <th className="pb-2.5 pt-3 px-4 text-[10px] font-medium text-slate-400 uppercase text-center">Beban SKS</th>
                <th className="pb-2.5 pt-3 px-4 text-[10px] font-medium text-slate-400 uppercase">Status Validasi</th>
                <th className="pb-2.5 pt-3 px-4 text-[10px] font-medium text-slate-400 uppercase text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredData.map((mhs) => {
                const isSelected = selectedIds.includes(mhs.id);
                const isPending = mhs.status === "MENUNGGU";

                return (
                  <tr key={mhs.id} className={`transition-colors group ${isSelected ? "bg-indigo-50/50" : "hover:bg-slate-50/50"}`}>
                    <td className="py-3 px-4 text-center">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => toggleSelect(mhs.id)}
                        disabled={!isPending}
                        className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
                      />
                    </td>
                    <td className="py-3 px-4">
                      <p className="text-[12px] font-medium text-slate-800 leading-snug">{mhs.nama}</p>
                      <p className="text-[10px] font-mono text-slate-400 mt-0.5">{mhs.nim}</p>
                    </td>
                    <td className="py-3 px-4 text-center">
                      <span className={`text-[12px] font-mono font-bold ${mhs.ipk < 2.5 ? "text-red-600" : "text-slate-700"}`}>{mhs.ipk.toFixed(2)}</span>
                    </td>
                    <td className="py-3 px-4 text-center">
                      <div className="flex items-center justify-center gap-1">
                        <span className={`text-[12px] font-bold ${mhs.sksDiajukan > mhs.maxSks ? "text-red-600" : "text-slate-800"}`}>{mhs.sksDiajukan}</span>
                        <span className="text-[10px] text-slate-400">/ {mhs.maxSks}</span>
                      </div>
                      {mhs.sksDiajukan > mhs.maxSks && <p className="text-[9px] text-red-500 mt-0.5">Overload!</p>}
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider border mb-0.5 ${
                          mhs.status === "MENUNGGU"
                            ? "bg-amber-50 text-amber-600 border-amber-200"
                            : mhs.status === "DISETUJUI"
                              ? "bg-emerald-50 text-emerald-600 border-emerald-200"
                              : mhs.status === "REVISI"
                                ? "bg-red-50 text-red-600 border-red-200"
                                : "bg-slate-50 text-slate-500 border-slate-200"
                        }`}
                      >
                        {mhs.status === "MENUNGGU" ? <Clock className="w-2.5 h-2.5" /> : mhs.status === "DISETUJUI" ? <CheckCircle2 className="w-2.5 h-2.5" /> : mhs.status === "REVISI" ? <XCircle className="w-2.5 h-2.5" /> : null}
                        {mhs.status.replace("_", " ")}
                      </span>
                      {mhs.waktuPengajuan !== "-" && <p className="text-[9px] text-slate-400">{mhs.waktuPengajuan}</p>}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button className="inline-flex items-center gap-1 text-[11px] font-medium text-indigo-600 hover:text-indigo-800 transition-colors bg-indigo-50 hover:bg-indigo-100 px-2.5 py-1.5 rounded-md border border-indigo-100">
                        Detail KRS <ChevronRight className="h-3 w-3" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* ─── Compact Sticky Action Bar (Bulk Actions) ─── */}
      {selectedIds.length > 0 && (
        <div className="fixed bottom-6 right-8 left-[250px] z-50 flex justify-end pointer-events-none">
          <div className="pointer-events-auto flex items-center gap-4 rounded-xl border border-slate-200 bg-white/95 backdrop-blur-sm p-2 shadow-lg shadow-slate-200/50">
            <div className="flex items-center gap-2 pl-3">
              <span className="flex h-5 w-5 items-center justify-center rounded bg-indigo-100 text-[11px] font-bold text-indigo-700">{selectedIds.length}</span>
              <span className="text-[11px] font-medium text-slate-600">Mahasiswa dipilih</span>
            </div>
            <div className="h-6 w-px bg-slate-200" />
            <button
              onClick={() => {
                if (confirm(`Tolak ajuan KRS untuk ${selectedIds.length} mahasiswa?`)) setSelectedIds([]);
              }}
              className="flex items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 hover:bg-red-100 px-4 py-1.5 text-[11px] font-bold text-red-700 transition-all"
            >
              Minta Revisi
            </button>
            <button
              onClick={() => {
                if (confirm(`Setujui KRS untuk ${selectedIds.length} mahasiswa?`)) setSelectedIds([]);
              }}
              className="flex items-center gap-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 px-4 py-1.5 text-[11px] font-bold text-white transition-all shadow-sm"
            >
              Setujui Semua <CheckCircle2 className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
