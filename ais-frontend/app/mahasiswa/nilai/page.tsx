"use client";

import { useState } from "react";
import { Download, TrendingUp, GraduationCap, Award, BookOpen, ChevronDown, FileText, CheckCircle2 } from "lucide-react";

// ─── Data Dummy ───────────────────────────────────────────────────────────────
const ipkTrend = [3.2, 3.45, 3.52, 3.68, 3.75]; // Tren 5 semester

const khsData = [
  { kode: "TIF-301", matkul: "Praktikum Web", sks: 3, nilai: "A", bobot: 4.0, mutu: 12.0 },
  { kode: "TIF-302", matkul: "Kecerdasan Buatan", sks: 3, nilai: "A-", bobot: 3.7, mutu: 11.1 },
  { kode: "TIF-304", matkul: "Internet of Things", sks: 3, nilai: "B+", bobot: 3.3, mutu: 9.9 },
  { kode: "TIF-308", matkul: "Praktikum Pemrograman II", sks: 3, nilai: "A", bobot: 4.0, mutu: 12.0 },
  { kode: "UNR-201", matkul: "Technopreneurship", sks: 2, nilai: "A", bobot: 4.0, mutu: 8.0 },
  { kode: "TIF-310", matkul: "Perancangan Sistem", sks: 2, nilai: "B", bobot: 3.0, mutu: 6.0 },
];

const transkripSummary = [
  { smt: 1, sks: 20, ips: 3.2, ipk: 3.2 },
  { smt: 2, sks: 22, ips: 3.68, ipk: 3.45 },
  { smt: 3, sks: 24, ips: 3.65, ipk: 3.52 },
  { smt: 4, sks: 22, ips: 3.92, ipk: 3.68 },
  { smt: 5, sks: 16, ips: 3.88, ipk: 3.75 }, // Semester Ganjil 2026/2027 (Berjalan)
];

// ─── SVG Sparkline IPK ────────────────────────────────────────────────────────
function TrendSparkline() {
  // Mapping titik untuk koordinat SVG (0-100 x, 0-30 y)
  const pts = "0,25 25,15 50,12 75,5 100,2";
  return (
    <div className="relative h-10 w-full mt-2">
      <svg className="h-full w-full overflow-visible" viewBox="0 0 100 30" preserveAspectRatio="none">
        <polyline points={pts} fill="none" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        {/* Titik-titik data */}
        <circle cx="0" cy="25" r="2" fill="#10b981" />
        <circle cx="25" cy="15" r="2" fill="#10b981" />
        <circle cx="50" cy="12" r="2" fill="#10b981" />
        <circle cx="75" cy="5" r="2" fill="#10b981" />
        <circle cx="100" cy="2" r="3" fill="#fff" stroke="#10b981" strokeWidth="2" />
      </svg>
    </div>
  );
}

// ─── Component ────────────────────────────────────────────────────────────────
export default function NilaiTranskripPage() {
  const [activeTab, setActiveTab] = useState<"KHS" | "TRANSKRIP">("KHS");
  const [selectedSmt, setSelectedSmt] = useState("Semester 5 (Ganjil 2026)");

  const totalSksKhs = khsData.reduce((acc, curr) => acc + curr.sks, 0);
  const totalMutuKhs = khsData.reduce((acc, curr) => acc + curr.mutu, 0);
  const ipsKhs = (totalMutuKhs / totalSksKhs).toFixed(2);

  const totalSksTranskrip = transkripSummary.reduce((acc, curr) => acc + curr.sks, 0);

  return (
    <div className="flex flex-col gap-5 p-6 animate-in fade-in duration-500 pb-24">
      {/* ─── Topbar ─── */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-[17px] font-medium tracking-tight text-slate-800">Nilai & Transkrip</h1>
          <p className="mt-0.5 text-[12px] text-slate-400">Kartu Hasil Studi dan Rekapitulasi Akademik Kumulatif</p>
        </div>
        <button className="flex items-center gap-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 px-3 py-1.5 text-[11px] font-medium text-white transition-colors shadow-sm">
          <Download className="h-3.5 w-3.5" /> Unduh Dokumen Resmi
        </button>
      </div>

      {/* ─── Row 1: Metrics (3 Cols) ─── */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {/* Card 1: IPK & Trend */}
        <div className="rounded-xl border border-slate-200/80 bg-white p-5 flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-[11px] font-medium text-slate-500 mb-1">Indeks Prestasi Kumulatif</p>
              <div className="flex items-end gap-2">
                <span className="text-[32px] font-medium leading-none text-slate-800">3.75</span>
                <span className="flex items-center gap-0.5 text-[11px] font-medium text-emerald-600 mb-1">
                  <TrendingUp className="h-3 w-3" /> Cum Laude
                </span>
              </div>
            </div>
            <div className="h-8 w-8 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600">
              <GraduationCap className="h-4 w-4" />
            </div>
          </div>
          <TrendSparkline />
        </div>

        {/* Card 2: Total SKS Lulus */}
        <div className="rounded-xl border border-slate-200/80 bg-white p-5 flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-[11px] font-medium text-slate-500 mb-1">Total SKS Diperoleh</p>
              <div className="flex items-end gap-2">
                <span className="text-[32px] font-medium leading-none text-slate-800">{totalSksTranskrip}</span>
                <span className="text-[11px] font-medium text-slate-400 mb-1">/ 144 SKS</span>
              </div>
            </div>
            <div className="h-8 w-8 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600">
              <BookOpen className="h-4 w-4" />
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-slate-100 flex items-center gap-2 text-[11px] text-slate-500">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" /> SKS terpenuhi untuk syarat Tugas Akhir
          </div>
        </div>

        {/* Card 3: Predikat Kelulusan Sementara */}
        <div className="rounded-xl border border-slate-200/80 bg-slate-900 p-5 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute -right-4 -bottom-4 opacity-10 pointer-events-none">
            <Award className="w-32 h-32 text-white" />
          </div>
          <div className="relative z-10">
            <p className="text-[11px] font-medium text-slate-400 mb-1">Predikat Sementara</p>
            <p className="text-[24px] font-bold leading-tight text-white mt-1">Dengan Pujian</p>
            <p className="text-[11px] text-slate-400 mt-0.5">Sangat Memuaskan (Cum Laude)</p>
          </div>
          <div className="relative z-10 mt-4 pt-4 border-t border-slate-700">
            <p className="text-[10px] text-slate-400 leading-relaxed">Pertahankan IPK di atas 3.50 dan masa studi maksimal 10 semester untuk meraih predikat ini saat kelulusan.</p>
          </div>
        </div>
      </div>

      {/* ─── Main Content Container ─── */}
      <div className="rounded-xl border border-slate-200/80 bg-white flex flex-col shadow-sm mt-2">
        {/* Tabs & Controls */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-slate-100 bg-slate-50/50 px-5 pt-4 pb-0 rounded-t-xl gap-4">
          <div className="flex items-center gap-6">
            <button onClick={() => setActiveTab("KHS")} className={`pb-3 text-[12px] font-medium transition-colors relative ${activeTab === "KHS" ? "text-slate-800" : "text-slate-500 hover:text-slate-700"}`}>
              Kartu Hasil Studi (KHS)
              {activeTab === "KHS" && <span className="absolute bottom-0 left-0 w-full h-0.5 bg-slate-800 rounded-t-full"></span>}
            </button>
            <button onClick={() => setActiveTab("TRANSKRIP")} className={`pb-3 text-[12px] font-medium transition-colors relative ${activeTab === "TRANSKRIP" ? "text-slate-800" : "text-slate-500 hover:text-slate-700"}`}>
              Transkrip Akademik
              {activeTab === "TRANSKRIP" && <span className="absolute bottom-0 left-0 w-full h-0.5 bg-slate-800 rounded-t-full"></span>}
            </button>
          </div>

          {activeTab === "KHS" && (
            <div className="pb-3 flex items-center">
              <button className="flex items-center gap-2 px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-[11px] font-medium text-slate-600 hover:bg-slate-50 shadow-sm transition-colors">
                <FileText className="w-3.5 h-3.5 text-slate-400" />
                {selectedSmt}
                <ChevronDown className="w-3.5 h-3.5 text-slate-400 ml-1" />
              </button>
            </div>
          )}
        </div>

        {/* ─── TAB: KARTU HASIL STUDI (KHS) ─── */}
        {activeTab === "KHS" && (
          <div className="animate-in fade-in duration-300">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-slate-100 bg-white">
                    <th className="py-3 px-5 text-[10px] font-medium text-slate-400 uppercase w-12 text-center">No</th>
                    <th className="py-3 px-5 text-[10px] font-medium text-slate-400 uppercase w-28">Kode MK</th>
                    <th className="py-3 px-5 text-[10px] font-medium text-slate-400 uppercase">Mata Kuliah</th>
                    <th className="py-3 px-5 text-[10px] font-medium text-slate-400 uppercase text-center">SKS (K)</th>
                    <th className="py-3 px-5 text-[10px] font-medium text-slate-400 uppercase text-center">Nilai (H)</th>
                    <th className="py-3 px-5 text-[10px] font-medium text-slate-400 uppercase text-center">Bobot (B)</th>
                    <th className="py-3 px-5 text-[10px] font-medium text-slate-400 uppercase text-right">Mutu (K×B)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {khsData.map((item, idx) => (
                    <tr key={item.kode} className="hover:bg-slate-50/50 transition-colors">
                      <td className="py-2.5 px-5 text-[11px] text-slate-400 text-center">{idx + 1}</td>
                      <td className="py-2.5 px-5 text-[11px] font-mono text-slate-500">{item.kode}</td>
                      <td className="py-2.5 px-5 text-[12px] font-medium text-slate-700">{item.matkul}</td>
                      <td className="py-2.5 px-5 text-[12px] text-slate-600 text-center">{item.sks}</td>
                      <td className="py-2.5 px-5 text-center">
                        <span
                          className={`inline-flex items-center justify-center font-bold text-[11px] px-2 py-0.5 rounded ${
                            item.nilai.includes("A") ? "bg-emerald-50 text-emerald-700" : item.nilai.includes("B") ? "bg-blue-50 text-blue-700" : "bg-amber-50 text-amber-700"
                          }`}
                        >
                          {item.nilai}
                        </span>
                      </td>
                      <td className="py-2.5 px-5 text-[11px] text-slate-500 text-center">{item.bobot.toFixed(2)}</td>
                      <td className="py-2.5 px-5 text-[12px] font-medium text-slate-800 text-right">{item.mutu.toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="bg-slate-50/50 border-t border-slate-100">
                  <tr>
                    <td colSpan={3} className="py-3 px-5 text-[11px] font-bold text-slate-600 text-right uppercase tracking-wider">
                      Total Semester Ini
                    </td>
                    <td className="py-3 px-5 text-[12px] font-bold text-slate-800 text-center">{totalSksKhs}</td>
                    <td colSpan={2}></td>
                    <td className="py-3 px-5 text-[12px] font-bold text-slate-800 text-right">{totalMutuKhs.toFixed(2)}</td>
                  </tr>
                  <tr>
                    <td colSpan={6} className="py-3 px-5 text-[11px] font-bold text-slate-600 text-right uppercase tracking-wider border-t border-slate-100">
                      Indeks Prestasi Semester (IPS)
                    </td>
                    <td className="py-3 px-5 text-[14px] font-bold text-emerald-600 text-right border-t border-slate-100">{ipsKhs}</td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>
        )}

        {/* ─── TAB: TRANSKRIP AKADEMIK ─── */}
        {activeTab === "TRANSKRIP" && (
          <div className="animate-in fade-in duration-300 p-5">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {transkripSummary.map((smt) => (
                <div key={smt.smt} className="border border-slate-200/80 rounded-xl p-4 bg-white hover:border-slate-300 transition-colors shadow-sm">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-3">
                    <h3 className="text-[12px] font-bold text-slate-800">Semester {smt.smt}</h3>
                    <span className="text-[10px] font-medium text-slate-500 bg-slate-100 px-2 py-0.5 rounded">Tuntas</span>
                  </div>
                  <div className="space-y-2.5">
                    <div className="flex justify-between items-center text-[11px]">
                      <span className="text-slate-500">Beban Studi (SKS)</span>
                      <span className="font-medium text-slate-800">{smt.sks} SKS</span>
                    </div>
                    <div className="flex justify-between items-center text-[11px]">
                      <span className="text-slate-500">Indeks Prestasi Smt (IPS)</span>
                      <span className="font-medium text-slate-800">{smt.ips.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between items-center text-[11px] pt-2 border-t border-slate-50">
                      <span className="font-bold text-slate-600">IPK Kumulatif</span>
                      <span className="font-bold text-emerald-600">{smt.ipk.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 flex items-center justify-center p-6 border border-dashed border-slate-200 rounded-xl bg-slate-50">
              <p className="text-[11px] text-slate-500 text-center max-w-md leading-relaxed">
                Transkrip ini adalah rangkuman dari pangkalan data terpusat UNR-ICMS. Untuk kebutuhan legalisir atau cetak transkrip resmi berstempel basah, silakan gunakan tombol <b>Unduh Dokumen Resmi</b> di atas.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
