"use client";

import { useState } from "react";
import { FileText, Clock, CheckCircle2, AlertCircle, MessageSquare, UploadCloud, ChevronRight, PenTool, Calendar, BookOpen } from "lucide-react";

// ─── Data Dummy ───────────────────────────────────────────────────────────────
const bimbinganLog = [
  { id: 1, tgl: "10 Jun 2026", bab: "BAB III", status: "Revisi", catatan: "Perbaiki diagram alur mekanik card battle, sesuaikan dengan landasan teori di Bab 2.", dosen: "Dr. Budi Santoso" },
  { id: 2, tgl: "03 Jun 2026", bab: "BAB III", status: "Disetujui", catatan: "Struktur data array untuk sistem inventory sudah optimal. Lanjut perancangan UI.", dosen: "Ibu Siti, M.T." },
  { id: 3, tgl: "27 Mei 2026", bab: "BAB II", status: "Disetujui", catatan: "Kajian pustaka mengenai algoritma Fisher-Yates shuffle disetujui.", dosen: "Dr. Budi Santoso" },
  { id: 4, tgl: "15 Mei 2026", bab: "BAB I", status: "Disetujui", catatan: "Latar belakang masalah sudah kuat. Tujuan penelitian di-acc.", dosen: "Dr. Budi Santoso" },
];

const dokumenPersyaratan = [
  { nama: "Proposal Disetujui", status: true },
  { nama: "Formulir Pendaftaran Sidang", status: false },
  { nama: "Bukti Lulus Sertifikasi Bahasa", status: true },
  { nama: "Bebas Pinjaman Perpustakaan", status: true },
];

// ─── SVG Progress Donut ───────────────────────────────────────────────────────
function ProgressDonut({ pct }: { pct: number }) {
  const dash = (pct / 100) * 264;
  return (
    <div className="relative flex items-center justify-center">
      <svg width="60" height="60" viewBox="0 0 110 110" className="-rotate-90">
        <circle cx="55" cy="55" r="42" fill="none" stroke="#f1f5f9" strokeWidth="12" />
        <circle cx="55" cy="55" r="42" fill="none" stroke="#6366f1" strokeWidth="12" strokeDasharray={`${dash} 264`} strokeLinecap="round" className="transition-all duration-1000 ease-out" />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className="text-[14px] font-bold text-slate-800 leading-none">{pct}%</span>
      </div>
    </div>
  );
}

// ─── Component ────────────────────────────────────────────────────────────────
export default function TugasAkhirPage() {
  const [showLogModal, setShowLogModal] = useState(false);

  return (
    <div className="flex flex-col gap-5 p-6 animate-in fade-in duration-500 pb-24">
      {/* ─── Topbar ─── */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-[17px] font-medium tracking-tight text-slate-800">Tugas Akhir & Skripsi</h1>
          <p className="mt-0.5 text-[12px] text-slate-400">Manajemen Bimbingan, Logbook, dan Jadwal Sidang</p>
        </div>
        <button className="flex items-center gap-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 px-4 py-2 text-[11px] font-medium text-white transition-colors shadow-sm shadow-indigo-200">
          <PenTool className="h-3.5 w-3.5" /> Entri Bimbingan Baru
        </button>
      </div>

      {/* ─── Main Project Banner (Dense UI) ─── */}
      <div className="rounded-xl border border-indigo-100 bg-indigo-50/50 p-5 flex flex-col md:flex-row gap-6 relative overflow-hidden">
        <div className="flex-1">
          <span className="inline-block px-2 py-0.5 bg-indigo-100 text-indigo-700 text-[9px] font-bold uppercase tracking-wider rounded mb-2">Penelitian Aktif</span>
          <h2 className="text-[18px] font-bold text-slate-900 leading-tight mb-2">Pembangunan Media Edukasi Berbasis Game dengan Mekanik Card Battle</h2>
          <div className="flex flex-wrap gap-x-6 gap-y-2 mt-4 border-t border-indigo-100/50 pt-3">
            <div>
              <p className="text-[10px] text-slate-400 uppercase tracking-wider mb-0.5">Dosen Pembimbing 1</p>
              <p className="text-[12px] font-medium text-slate-800 flex items-center gap-1.5">
                <UserAvatar name="BS" /> Dr. Budi Santoso, M.Kom
              </p>
            </div>
            <div>
              <p className="text-[10px] text-slate-400 uppercase tracking-wider mb-0.5">Dosen Pembimbing 2</p>
              <p className="text-[12px] font-medium text-slate-800 flex items-center gap-1.5">
                <UserAvatar name="ST" /> Ibu Siti, M.T.
              </p>
            </div>
          </div>
        </div>

        {/* Progress Circular Dense Metric */}
        <div className="flex items-center gap-4 bg-white p-4 rounded-xl border border-slate-200 shadow-sm shrink-0 min-w-[200px]">
          <ProgressDonut pct={65} />
          <div>
            <p className="text-[11px] font-medium text-slate-500 mb-0.5">Fase Saat Ini</p>
            <p className="text-[14px] font-bold text-slate-800">BAB III</p>
            <p className="text-[10px] text-indigo-600 font-medium mt-1">Perancangan Sistem</p>
          </div>
        </div>
      </div>

      {/* ─── Layout Grid (2 Cols) ─── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Kolom Kiri (Lebar: 2/3) - Logbook Bimbingan */}
        <div className="lg:col-span-2 rounded-xl border border-slate-200/80 bg-white flex flex-col shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 p-4 bg-slate-50/50 rounded-t-xl">
            <div className="flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-slate-400" />
              <h2 className="text-[13px] font-medium text-slate-800">Logbook Bimbingan</h2>
            </div>
            <span className="text-[11px] text-slate-500 font-medium bg-slate-200/50 px-2 py-0.5 rounded">Total: 8 Sesi</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-slate-100 bg-white">
                  <th className="pb-2.5 pt-3 px-4 text-[10px] font-medium text-slate-400 uppercase">Tanggal</th>
                  <th className="pb-2.5 pt-3 px-4 text-[10px] font-medium text-slate-400 uppercase">Fase</th>
                  <th className="pb-2.5 pt-3 px-4 text-[10px] font-medium text-slate-400 uppercase w-[40%]">Catatan Dosen</th>
                  <th className="pb-2.5 pt-3 px-4 text-[10px] font-medium text-slate-400 uppercase text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {bimbinganLog.map((log) => (
                  <tr key={log.id} className="hover:bg-slate-50/50 transition-colors group cursor-pointer">
                    <td className="py-3 px-4 whitespace-nowrap">
                      <p className="text-[11px] font-medium text-slate-700">{log.tgl}</p>
                      <p className="text-[9px] text-slate-400 mt-0.5">{log.dosen}</p>
                    </td>
                    <td className="py-3 px-4">
                      <span className="text-[10px] font-mono text-slate-600 bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200">{log.bab}</span>
                    </td>
                    <td className="py-3 px-4">
                      <p className="text-[11px] text-slate-600 leading-snug line-clamp-2">{log.catatan}</p>
                    </td>
                    <td className="py-3 px-4 text-right whitespace-nowrap">
                      {log.status === "Disetujui" ? (
                        <span className="inline-flex items-center gap-1 rounded bg-emerald-50 px-1.5 py-0.5 text-[9px] font-medium text-emerald-700 border border-emerald-100">
                          <CheckCircle2 className="h-3 w-3" /> Acc
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded bg-amber-50 px-1.5 py-0.5 text-[9px] font-medium text-amber-700 border border-amber-100">
                          <AlertCircle className="h-3 w-3" /> Revisi
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="p-3 border-t border-slate-100 flex justify-center bg-slate-50/30 rounded-b-xl">
            <button className="text-[11px] font-medium text-indigo-600 hover:text-indigo-700 flex items-center gap-1">
              Lihat Semua Catatan <ChevronRight className="h-3 w-3" />
            </button>
          </div>
        </div>

        {/* Kolom Kanan (Lebar: 1/3) - Actions & Persyaratan */}
        <div className="lg:col-span-1 space-y-4">
          {/* Card Tindakan */}
          <div className="rounded-xl border border-slate-200/80 bg-white p-4">
            <p className="text-[11px] font-medium text-slate-500 mb-3">Tindakan Selanjutnya</p>
            <div className="space-y-2">
              <button className="w-full flex items-center justify-between p-3 rounded-lg border border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/30 transition-all group">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-md bg-slate-100 text-slate-500 group-hover:bg-indigo-100 group-hover:text-indigo-600 flex items-center justify-center transition-colors">
                    <UploadCloud className="h-4 w-4" />
                  </div>
                  <div className="text-left">
                    <p className="text-[12px] font-medium text-slate-800">Unggah Revisi Bab 3</p>
                    <p className="text-[10px] text-slate-400">PDF maks. 5MB</p>
                  </div>
                </div>
              </button>
              <button className="w-full flex items-center justify-between p-3 rounded-lg border border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/30 transition-all group">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-md bg-slate-100 text-slate-500 group-hover:bg-indigo-100 group-hover:text-indigo-600 flex items-center justify-center transition-colors">
                    <MessageSquare className="h-4 w-4" />
                  </div>
                  <div className="text-left">
                    <p className="text-[12px] font-medium text-slate-800">Pesan ke Pembimbing</p>
                    <p className="text-[10px] text-slate-400">Tanya jadwal bimbingan</p>
                  </div>
                </div>
              </button>
            </div>
          </div>

          {/* Card Prasyarat Sidang */}
          <div className="rounded-xl border border-slate-200/80 bg-white p-4">
            <p className="text-[11px] font-medium text-slate-500 mb-3">Prasyarat Sidang Akhir</p>
            <div className="space-y-3">
              {dokumenPersyaratan.map((doc, idx) => (
                <div key={idx} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className={`h-3 w-3 rounded-full flex items-center justify-center ${doc.status ? "bg-emerald-500" : "bg-slate-200"}`}>{doc.status && <CheckCircle2 className="h-2 w-2 text-white" strokeWidth={4} />}</div>
                    <span className={`text-[11px] ${doc.status ? "text-slate-700" : "text-slate-400"}`}>{doc.nama}</span>
                  </div>
                  {!doc.status && <span className="text-[9px] font-medium text-red-500 uppercase">Wajib</span>}
                </div>
              ))}
            </div>

            <button disabled className="mt-4 w-full flex items-center justify-center gap-2 rounded-lg bg-slate-100 px-4 py-2.5 text-[11px] font-bold text-slate-400 cursor-not-allowed">
              <Calendar className="h-3.5 w-3.5" /> Ajukan Jadwal Sidang
            </button>
            <p className="text-[9px] text-slate-400 text-center mt-2 leading-tight">Tombol aktif jika seluruh syarat dan persetujuan Bab 1-5 terpenuhi.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// Komponen Pembantu untuk Avatar Kecil
function UserAvatar({ name }: { name: string }) {
  return <span className="flex h-4 w-4 items-center justify-center rounded-sm bg-slate-200 text-[8px] font-bold text-slate-600">{name}</span>;
}
