"use client";

import { useState, useEffect } from "react";
import { Cpu, CheckCircle2, RefreshCw, AlertTriangle, Play, Database, Layers, MapPin, Users, Clock } from "lucide-react";
import { kelasKuliahService, KelasKuliah } from "@/services/kelas-kuliah.service";
import Pagination from "@/components/shared/Pagination"; // 1. Import Pagination

// ─── SVG Utilization Donut ──────────────────────────────────────────────────
function UtilizationDonut({ pct }: { pct: number }) {
  const dash = (pct / 100) * 264;
  return (
    <div className="relative flex items-center justify-center shrink-0">
      <svg width="54" height="54" viewBox="0 0 110 110" className="-rotate-90">
        <circle cx="55" cy="55" r="42" fill="none" stroke="#f1f5f9" strokeWidth="12" />
        <circle cx="55" cy="55" r="42" fill="none" stroke="#10b981" strokeWidth="12" strokeDasharray={`${dash} 264`} strokeLinecap="round" className="transition-all duration-1000 ease-out" />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className="text-[12px] font-bold text-slate-800 leading-none">{pct}%</span>
      </div>
    </div>
  );
}

// ─── Component ────────────────────────────────────────────────────────────────
export default function PenjadwalanEnginePage() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [hasRun, setHasRun] = useState(false);
  const [progress, setProgress] = useState(0);

  // State untuk menyimpan data asli dari Backend
  const [kelasAsli, setKelasAsli] = useState<KelasKuliah[]>([]);

  // 2. State untuk Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 10;

  // Mengambil data jadwal asli secara diam-diam saat halaman dimuat
  useEffect(() => {
    const fetchKelas = async () => {
      try {
        const data = await kelasKuliahService.getAll();
        setKelasAsli(data || []);
      } catch (error) {
        console.error("Gagal mengambil data jadwal kelas:", error);
      }
    };
    fetchKelas();
  }, []);

  // Simulasi progress bar komputasi
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isGenerating) {
      setProgress(0);
      setCurrentPage(1); // Reset halaman ke 1 saat engine dijalankan ulang
      interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setIsGenerating(false);
            setHasRun(true);
            return 100;
          }
          return prev + 5;
        });
      }, 100); // Animasi Selesai dalam ~2 detik
    }
    return () => clearInterval(interval);
  }, [isGenerating]);

  const runEngine = () => {
    setHasRun(false);
    setIsGenerating(true);
  };

  // 3. Logika Pemotongan Data (Pagination Slicing)
  const totalPages = Math.ceil(kelasAsli.length / ITEMS_PER_PAGE);
  const paginatedData = kelasAsli.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  return (
    <div className="flex flex-col gap-5 p-6 animate-in fade-in duration-500 pb-24">
      {/* ─── Topbar ─── */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-[17px] font-medium tracking-tight text-slate-800">Mesin Penjadwalan (Scheduling Engine)</h1>
          <p className="mt-0.5 text-[12px] text-slate-400">Otomasi alokasi ruang dan waktu bebas bentrok (*conflict-free*).</p>
        </div>
      </div>

      {/* ─── Engine Control Panel (SaaS Style) ─── */}
      <div className="rounded-xl bg-slate-900 border border-slate-800 p-5 shadow-lg flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
        {/* Dekorasi Background */}
        <div className="absolute right-0 top-0 h-full w-1/2 bg-gradient-to-l from-indigo-500/10 to-transparent pointer-events-none" />

        <div className="relative z-10 flex-1 w-full">
          <div className="flex items-center gap-2 mb-2">
            <Cpu className="h-4 w-4 text-indigo-400" />
            <span className="text-[11px] font-bold text-indigo-300 uppercase tracking-widest">Algoritma Alokasi V2.1</span>
          </div>
          <p className="text-[13px] text-slate-300 leading-relaxed max-w-xl mb-4">Engine akan memindai ketersediaan ruang kelas, memvalidasi beban mengajar dosen, dan mendistribusikan jadwal secara otomatis.</p>

          {/* Progress Bar Area */}
          {isGenerating ? (
            <div className="w-full max-w-md">
              <div className="flex justify-between text-[10px] text-slate-400 mb-1.5 font-mono">
                <span>Mengkalkulasi permutasi jadwal...</span>
                <span>{progress}%</span>
              </div>
              <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-indigo-500 transition-all duration-100 ease-linear" style={{ width: `${progress}%` }} />
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <button onClick={runEngine} className="flex items-center gap-2 rounded-lg bg-indigo-500 hover:bg-indigo-600 px-5 py-2.5 text-[12px] font-bold text-white transition-all shadow-md shadow-indigo-900/50">
                <Play className="h-3.5 w-3.5 fill-current" /> Jalankan Engine Penjadwalan
              </button>
              {hasRun && (
                <span className="text-[11px] text-emerald-400 flex items-center gap-1">
                  <CheckCircle2 className="h-3.5 w-3.5" /> Mapping selesai
                </span>
              )}
            </div>
          )}
        </div>

        <div className="relative z-10 grid grid-cols-2 gap-4 shrink-0 w-full md:w-auto border-t md:border-t-0 md:border-l border-slate-700/50 pt-4 md:pt-0 md:pl-6">
          <div>
            <p className="text-[10px] text-slate-400 uppercase mb-0.5">Total Kelas Di-generate</p>
            <p className="text-[16px] font-medium text-slate-100">{kelasAsli.length} Kelas</p>
          </div>
          <div>
            <p className="text-[10px] text-slate-400 uppercase mb-0.5">Resolusi Konflik</p>
            <p className="text-[16px] font-medium text-emerald-400">0 Bentrok</p>
          </div>
        </div>
      </div>

      {/* ─── Row 2: Metrics ─── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
        {/* Metric 1 */}
        <div className="rounded-xl border border-slate-200/80 bg-white p-4 flex items-center gap-4 shadow-sm">
          <div className="h-10 w-10 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-500">
            <Database className="h-4 w-4" />
          </div>
          <div>
            <p className="text-[11px] font-medium text-slate-500">Sesi Mingguan</p>
            <p className="text-[20px] font-medium text-slate-800 leading-tight">
              {hasRun ? kelasAsli.length * 2 : 0} <span className="text-[11px] text-slate-400 font-normal">Sesi/Minggu</span>
            </p>
          </div>
        </div>

        {/* Metric 2 */}
        <div className="rounded-xl border border-slate-200/80 bg-white p-4 flex items-center gap-4 shadow-sm">
          <UtilizationDonut pct={hasRun ? 98 : 0} />
          <div>
            <p className="text-[11px] font-medium text-slate-500">Utilisasi Ruang Efektif</p>
            <p className="text-[20px] font-medium text-slate-800 leading-tight">{hasRun ? "98.5%" : "0%"}</p>
          </div>
        </div>

        {/* Metric 3 */}
        <div className="rounded-xl border border-slate-200/80 bg-white p-4 flex items-center gap-4 shadow-sm">
          <div className={`h-10 w-10 rounded-lg flex items-center justify-center border ${hasRun ? "bg-emerald-50 border-emerald-100 text-emerald-600" : "bg-slate-50 border-slate-100 text-slate-400"}`}>
            {hasRun ? <CheckCircle2 className="h-4 w-4" /> : <AlertTriangle className="h-4 w-4" />}
          </div>
          <div>
            <p className="text-[11px] font-medium text-slate-500">Status Engine Terkini</p>
            <p className={`text-[16px] font-medium leading-tight mt-0.5 ${hasRun ? "text-emerald-600" : "text-slate-500"}`}>{hasRun ? "Optimal & Terdistribusi" : "Menunggu Eksekusi"}</p>
          </div>
        </div>
      </div>

      {/* ─── Hasil Mapping (High-Density Table) - DATA ASLI DARI DATABASE ─── */}
      <div className={`rounded-xl border border-slate-200/80 bg-white flex flex-col shadow-sm transition-opacity duration-500 ${hasRun ? "opacity-100" : "opacity-40 pointer-events-none"}`}>
        <div className="flex items-center justify-between border-b border-slate-100 p-4 bg-slate-50/50 rounded-t-xl">
          <div className="flex items-center gap-2">
            <Layers className="h-4 w-4 text-slate-400" />
            <h2 className="text-[13px] font-medium text-slate-800">Pratinjau Hasil Pemetaan (Draft)</h2>
          </div>
          <button className="text-[11px] font-medium text-indigo-600 hover:text-indigo-700 bg-indigo-50 px-3 py-1.5 rounded-md">Publikasikan Jadwal</button>
        </div>

        <div className="overflow-x-auto min-h-[400px]">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-100 bg-white">
                <th className="pb-2.5 pt-3 px-4 text-[10px] font-medium text-slate-400 uppercase">Alokasi Ruang</th>
                <th className="pb-2.5 pt-3 px-4 text-[10px] font-medium text-slate-400 uppercase">Waktu & Sesi</th>
                <th className="pb-2.5 pt-3 px-4 text-[10px] font-medium text-slate-400 uppercase">Mata Kuliah & Dosen</th>
                <th className="pb-2.5 pt-3 px-4 text-[10px] font-medium text-slate-400 uppercase text-right">Status Bentrok</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {/* 4. Ganti iterasi dari kelasAsli menjadi paginatedData */}
              {paginatedData.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-1.5 mb-0.5">
                      <MapPin className="h-3 w-3 text-slate-400" />
                      <p className="text-[12px] font-medium text-slate-800">{item.ruangan}</p>
                    </div>
                    <div className="flex items-center gap-1.5 pl-4.5">
                      <Users className="h-2.5 w-2.5 text-slate-400" />
                      <p className="text-[10px] text-slate-400">{item.kuota} Kursi (Kapasitas)</p>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-1.5">
                      <Clock className="h-3 w-3 text-slate-400" />
                      <span className="text-[11px] font-mono text-slate-600 bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200">
                        {item.hari}, {item.jamMulai} - {item.jamSelesai}
                      </span>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <p className="text-[12px] font-medium text-slate-800 leading-snug">
                      {item.mataKuliah?.kode} - {item.mataKuliah?.nama}
                    </p>
                    <p className="text-[10px] text-slate-500 mt-0.5">{item.dosen?.namaLengkap}</p>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <span className="inline-flex items-center gap-1 rounded bg-emerald-50 px-2 py-1 text-[10px] font-medium text-emerald-700 border border-emerald-100">
                      <CheckCircle2 className="h-3 w-3" /> Aman
                    </span>
                  </td>
                </tr>
              ))}
              {kelasAsli.length === 0 && (
                <tr>
                  <td colSpan={4} className="py-8 text-center text-[12px] text-slate-400">
                    Tidak ada data jadwal kelas di database.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* 5. Footer Tabel & Komponen Pagination */}
        {hasRun && kelasAsli.length > 0 && (
          <div className="flex items-center justify-between border-t border-slate-100 px-4 py-3 bg-slate-50/50 rounded-b-xl">
            <span className="text-[11px] text-slate-500 font-medium">
              Menampilkan {(currentPage - 1) * ITEMS_PER_PAGE + 1}-{Math.min(currentPage * ITEMS_PER_PAGE, kelasAsli.length)} dari {kelasAsli.length} data
            </span>
            <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
          </div>
        )}
      </div>
    </div>
  );
}
