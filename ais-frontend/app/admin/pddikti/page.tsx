"use client";

import { useState, useEffect } from "react";
import { Database, RefreshCw, AlertTriangle, CheckCircle2, CloudUpload, Server, Activity, FileJson, Clock, AlertCircle, History, Loader2 } from "lucide-react";
import Pagination from "@/components/shared/Pagination";
import { pddiktiService, SyncLog } from "@/services/pddikti.service";

// ─── SVG Donut Chart (UI DIPERBAIKI) ──────────────────────────────────────────
function ValidityDonut({ pct }: { pct: number }) {
  const dash = (pct / 100) * 264;
  return (
    <div className="relative flex items-center justify-center shrink-0 h-[54px] w-[54px]">
      <svg width="54" height="54" viewBox="0 0 110 110" className="-rotate-90 absolute inset-0">
        <circle cx="55" cy="55" r="42" fill="none" stroke="#f1f5f9" strokeWidth="12" />
        <circle cx="55" cy="55" r="42" fill="none" stroke="#10b981" strokeWidth="12" strokeDasharray={`${dash} 264`} strokeLinecap="round" className="transition-all duration-1000 ease-out" />
      </svg>
      {/* Container inset-0 memastikan teks berada sempurna di tengah donat */}
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-[11px] font-bold text-slate-800">{pct}%</span>
      </div>
    </div>
  );
}

// ─── Formatter Waktu ──────────────────────────────────────────────────────────
const formatTime = (isoString: string) => {
  const date = new Date(isoString);
  return date.toLocaleDateString("id-ID", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", second: "2-digit" }).replace(/\./g, ":");
};

// ─── Component ────────────────────────────────────────────────────────────────
export default function PddiktiPage() {
  const [logs, setLogs] = useState<SyncLog[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSyncing, setIsSyncing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [lastSync, setLastSync] = useState("Memuat data...");

  // State untuk Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 5;

  useEffect(() => {
    const fetchLogs = async () => {
      setIsLoading(true);
      try {
        const data = await pddiktiService.getLogs();
        setLogs(data || []);
        if (data && data.length > 0) {
          setLastSync(formatTime(data[0].time) + " WIB");
        }
      } catch (error) {
        console.error("Gagal mengambil data sinkronisasi PDDikti", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchLogs();
  }, []);

  // Simulasi Proses Transmisi API
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isSyncing) {
      setProgress(0);
      interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setIsSyncing(false);
            setLastSync("Hari ini, " + new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit", second: "2-digit" }) + " WIB");
            return 100;
          }
          return prev + 2;
        });
      }, 50);
    }
    return () => clearInterval(interval);
  }, [isSyncing]);

  const triggerSync = () => {
    if (!isSyncing) setIsSyncing(true);
  };

  // Logika Pagination
  const totalPages = Math.ceil(logs.length / ITEMS_PER_PAGE);
  const paginatedLogs = logs.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  return (
    <div className="flex flex-col gap-5 p-6 animate-in fade-in duration-500 pb-24">
      {/* ─── Topbar ─── */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-[17px] font-medium tracking-tight text-slate-800">Integrasi Neofeeder PDDikti</h1>
          <p className="mt-0.5 text-[12px] text-slate-400">Jembatan API pelaporan data akademik ke portal database Kemendikbudristek secara otonom.</p>
        </div>
      </div>

      {/* ─── API Gateway Control Panel ─── */}
      <div className="rounded-xl bg-slate-900 border border-slate-800 p-5 shadow-lg flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
        <div className="absolute right-0 top-0 h-full w-1/2 bg-gradient-to-l from-emerald-500/10 to-transparent pointer-events-none" />

        <div className="relative z-10 flex-1 w-full">
          <div className="flex items-center gap-2 mb-3">
            <Server className="h-4 w-4 text-emerald-400" />
            <span className="text-[11px] font-bold text-emerald-300 uppercase tracking-widest">API Endpoint Terhubung</span>
            <span className="flex h-2 w-2 relative ml-1">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
          </div>

          <div className="flex flex-col gap-1.5 font-mono text-[11px] text-slate-400">
            <p>
              <span className="text-slate-500">Host URL:</span> https://api.pddikti.kemdikbud.go.id/v1/
            </p>
            <p>
              <span className="text-slate-500">Token Status:</span> <span className="text-emerald-400">Valid (Expires in 28 days)</span>
            </p>
            <p>
              <span className="text-slate-500">Latency:</span> 42ms
            </p>
          </div>
        </div>

        <div className="relative z-10 flex flex-col w-full md:w-auto border-t md:border-t-0 md:border-l border-slate-700/50 pt-4 md:pt-0 md:pl-6 min-w-[280px]">
          {isSyncing ? (
            <div className="flex flex-col w-full">
              <div className="flex justify-between text-[10px] text-emerald-400 mb-1.5 font-mono font-bold uppercase tracking-wider">
                <span>Transmitting Payload...</span>
                <span>{progress}%</span>
              </div>
              <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden shadow-inner">
                <div className="h-full bg-emerald-500 transition-all duration-75 ease-linear" style={{ width: `${progress}%` }} />
              </div>
              <p className="text-[9px] text-slate-500 font-mono mt-2">POST /api/v1/mahasiswa_aktif [200 OK]</p>
            </div>
          ) : (
            <div className="flex flex-col gap-2">
              <p className="text-[10px] text-slate-400 uppercase tracking-wider font-bold mb-1">Sinkronisasi Manual</p>
              <button onClick={triggerSync} className="flex items-center justify-center gap-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 px-5 py-2.5 text-[12px] font-bold text-white transition-all shadow-md shadow-emerald-900/50">
                <CloudUpload className="h-3.5 w-3.5" /> Push Data ke PDDikti
              </button>
              <p className="text-[9px] text-slate-500 mt-1 flex items-center gap-1">
                <Clock className="h-3 w-3" /> Auto-sync dijadwalkan pukul 02:00 WIB
              </p>
            </div>
          )}
        </div>
      </div>

      {/* ─── Metrics Row ─── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
        <div className="rounded-xl border border-slate-200/80 bg-white p-4 flex items-center gap-4 shadow-sm">
          <ValidityDonut pct={99.8} />
          <div>
            <p className="text-[11px] font-medium text-slate-500">Tingkat Validitas Data</p>
            <p className="text-[20px] font-medium text-slate-800 leading-tight">
              99.8% <span className="text-[11px] text-emerald-500 font-normal">Sangat Baik</span>
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-amber-200/80 bg-amber-50/30 p-4 flex items-center gap-4 shadow-sm">
          <div className="h-10 w-10 rounded-lg bg-amber-100 border border-amber-200 flex items-center justify-center text-amber-600">
            <AlertTriangle className="h-4 w-4" />
          </div>
          <div>
            <p className="text-[11px] font-medium text-amber-700/70">Anomali / Perlu Validasi</p>
            <p className="text-[20px] font-medium text-amber-700 leading-tight">
              42 <span className="text-[11px] font-normal">Entri Data</span>
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200/80 bg-white p-4 flex flex-col justify-center shadow-sm">
          <div className="flex items-center gap-2 mb-1">
            <History className="h-3.5 w-3.5 text-slate-400" />
            <p className="text-[11px] font-medium text-slate-500">Waktu Sinkronisasi Terakhir</p>
          </div>
          <p className="text-[13px] font-bold text-slate-800 font-mono tracking-tight">{lastSync}</p>
        </div>
      </div>

      {/* ─── Log Table (Dengan Pagination) ─── */}
      <div className="rounded-xl border border-slate-200/80 bg-white flex flex-col shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-100 p-4 bg-slate-50/50 rounded-t-xl">
          <div className="flex items-center gap-2">
            <Activity className="h-4 w-4 text-slate-400" />
            <h2 className="text-[13px] font-medium text-slate-800">Log Transmisi API (System Events)</h2>
          </div>
          <button className="text-[11px] font-medium text-indigo-600 hover:text-indigo-700 bg-indigo-50 px-3 py-1.5 rounded-md">Unduh Log (.CSV)</button>
        </div>

        <div className="overflow-x-auto min-h-[300px]">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-100 bg-white">
                <th className="pb-2.5 pt-3 px-4 text-[10px] font-medium text-slate-400 uppercase w-1/3">Modul Transmisi</th>
                <th className="pb-2.5 pt-3 px-4 text-[10px] font-medium text-slate-400 uppercase">Volume (Entri / Payload)</th>
                <th className="pb-2.5 pt-3 px-4 text-[10px] font-medium text-slate-400 uppercase">Waktu Eksekusi</th>
                <th className="pb-2.5 pt-3 px-4 text-[10px] font-medium text-slate-400 uppercase text-right">Status API</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {isLoading ? (
                <tr>
                  <td colSpan={4} className="py-12 text-center text-slate-400">
                    <Loader2 className="h-6 w-6 animate-spin mx-auto mb-2 text-indigo-500" />
                    Menarik log PDDikti...
                  </td>
                </tr>
              ) : (
                paginatedLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <FileJson className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                        <div>
                          <p className="text-[12px] font-medium text-slate-800 leading-snug">{log.modul}</p>
                          <p className={`text-[10px] mt-0.5 ${log.status === "WARNING" ? "text-amber-600" : "text-slate-400"}`}>{log.note}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <p className="text-[12px] font-mono font-medium text-slate-700">
                        {log.entri.toLocaleString("id-ID")} <span className="text-[10px] font-sans text-slate-400 ml-1">baris</span>
                      </p>
                      <p className="text-[10px] font-mono text-slate-400 mt-0.5">{log.payload}</p>
                    </td>
                    <td className="py-3 px-4">
                      <span className="text-[11px] font-mono text-slate-600 bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200">{formatTime(log.time)}</span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      {log.status === "SUCCESS" ? (
                        <span className="inline-flex items-center gap-1 rounded bg-emerald-50 px-2 py-1 text-[9px] font-bold uppercase tracking-wider text-emerald-600 border border-emerald-100">
                          <CheckCircle2 className="h-3 w-3" /> 200 OK
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded bg-amber-50 px-2 py-1 text-[9px] font-bold uppercase tracking-wider text-amber-600 border border-amber-100">
                          <AlertCircle className="h-3 w-3" /> 206 Partial
                        </span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Footer Pagination */}
        {!isLoading && logs.length > 0 && (
          <div className="flex items-center justify-between border-t border-slate-100 px-4 py-3 bg-white rounded-b-xl">
            <span className="text-[11px] text-slate-500 font-medium">
              Menampilkan {(currentPage - 1) * ITEMS_PER_PAGE + 1}-{Math.min(currentPage * ITEMS_PER_PAGE, logs.length)} dari {logs.length} riwayat sinkronisasi
            </span>
            <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
          </div>
        )}
      </div>
    </div>
  );
}
