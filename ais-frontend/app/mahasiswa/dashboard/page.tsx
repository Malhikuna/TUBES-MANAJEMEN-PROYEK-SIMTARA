"use client";

import { Building2, GraduationCap, Users, BookOpen, AlertTriangle, FileText, Cpu, Database, TrendingUp, Calendar, Clock, MapPin } from "lucide-react";

// ─── Data Dummy Mahasiswa ─────────────────────────────────────────────────────

const attendanceByCourse = [
  { name: "Pemrograman Java", pct: 100 },
  { name: "Analisis Algoritma", pct: 85 },
  { name: "Basis Data Lanjut", pct: 92 },
  { name: "Sistem Operasi", pct: 78 },
];

const schedules = [
  { color: "bg-emerald-400", title: "Pemrograman Java Terapan", sub: "Lab Komputer 1 • Dr. Eng. Asep", time: "08.00" },
  { color: "bg-amber-400", title: "Analisis Algoritma", sub: "Gedung B - R.101 • Ibu Siti, M.T.", time: "11.00" },
  { color: "bg-blue-400", title: "Kerja Praktik", sub: "Bimbingan Online • Prof. Rina", time: "14.30" },
];

const deadlines = [
  { name: "Laporan Praktikum Modul 4", course: "Pemrograman Java", due: "Besok, 23:59", type: "Tugas" },
  { name: "Kuis Bab 2 & 3", course: "Sistem Operasi", due: "Lusa, 08:00", type: "Kuis" },
  { name: "Proposal Proyek Akhir", course: "Kerja Praktik", due: "15 Jun", type: "Proyek" },
  { name: "Review Jurnal Internasional", course: "Analisis Algoritma", due: "18 Jun", type: "Tugas" },
];

// ─── Progress SKS donut (SVG) ────────────────────────────────────────────────
// radius 42, circumference ≈ 264
// SKS Ditempuh: 85/144 = ~59% → dasharray 155 264, offset 66

function ProgressDonut() {
  return (
    <div className="flex flex-col items-center gap-4">
      <svg width="110" height="110" viewBox="0 0 110 110">
        {/* track */}
        <circle cx="55" cy="55" r="42" fill="none" stroke="#f1f5f9" strokeWidth="10" />
        {/* SKS Ditempuh */}
        <circle cx="55" cy="55" r="42" fill="none" stroke="#10b981" strokeWidth="10" strokeDasharray="155 264" strokeDashoffset="66" strokeLinecap="round" transform="rotate(-90 55 55)" />
        <text x="55" y="51" textAnchor="middle" fontSize="18" fontWeight="500" fill="#1e293b">
          59%
        </text>
        <text x="55" y="65" textAnchor="middle" fontSize="10" fill="#94a3b8">
          selesai
        </text>
      </svg>

      <div className="w-full flex flex-col gap-1.5">
        {[
          { color: "bg-emerald-400", label: "SKS Diselesaikan", val: "85" },
          { color: "bg-amber-400", label: "Sedang Diambil", val: "21" },
          { color: "bg-slate-200", label: "Sisa SKS", val: "38" },
        ].map((r) => (
          <div key={r.label} className="flex items-center justify-between text-[11px]">
            <span className="flex items-center gap-1.5 text-slate-500">
              <span className={`${r.color} inline-block h-2 w-2 rounded-[2px]`} />
              {r.label}
            </span>
            <span className="font-medium text-slate-700">{r.val}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Sparkline (SVG) ─────────────────────────────────────────────────────────

function Sparkline() {
  const pts = "0,35 30,28 60,30 90,18 120,22 150,12 180,8 200,5";
  return (
    <svg className="h-10 w-full" viewBox="0 0 200 40" preserveAspectRatio="none">
      <polyline points={pts} fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <polyline points={`${pts} 200,40 0,40`} fill="rgba(255,255,255,0.1)" stroke="none" />
    </svg>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function MahasiswaDashboardPage() {
  return (
    <div className="flex flex-col gap-5 p-6 animate-in fade-in duration-500">
      {/* Topbar */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-[17px] font-medium tracking-tight text-slate-800">Halo, Ahmad Dzaki</h1>
          <p className="mt-0.5 text-[12px] text-slate-400">Ringkasan kemajuan akademik Anda saat ini</p>
        </div>
        <div className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-[11px] text-slate-500">
          <Calendar className="h-3.5 w-3.5" />
          12 Juni 2026
        </div>
      </div>

      {/* Row 1 — Hero + 2 stat cards */}
      <div className="grid grid-cols-4 gap-3">
        {/* Hero card */}
        <div className="col-span-2 relative overflow-hidden rounded-xl bg-emerald-500 p-5 flex flex-col justify-between min-h-[130px]">
          <div className="pointer-events-none absolute -bottom-5 -right-5 h-24 w-24 rounded-full bg-white/[0.07]" />
          <div>
            <p className="text-[11px] text-white/70 tracking-wide">Indeks Prestasi Kumulatif (IPK)</p>
            <p className="mt-1 text-[32px] font-medium leading-none text-white">3.75</p>
            <p className="mt-1.5 flex items-center gap-1 text-[11px] text-white/65">
              <TrendingUp className="h-3 w-3" />
              Naik 0.12 dari semester lalu
            </p>
          </div>
          <Sparkline />
        </div>

        {/* Total SKS */}
        <div className="flex flex-col justify-between rounded-xl border border-slate-200/80 bg-white p-5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
            <BookOpen className="h-4 w-4" />
          </div>
          <div>
            <p className="text-[11px] text-slate-400">SKS Lulus</p>
            <p className="text-[26px] font-medium leading-tight text-slate-800">85</p>
            <p className="mt-1 text-[11px] text-slate-400">Dari total syarat 144 SKS</p>
          </div>
        </div>

        {/* IP Semester */}
        <div className="flex flex-col justify-between rounded-xl border border-slate-200/80 bg-white p-5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-50 text-amber-600">
            <GraduationCap className="h-4 w-4" />
          </div>
          <div>
            <p className="text-[11px] text-slate-400">IP Semester Lalu</p>
            <p className="text-[26px] font-medium leading-tight text-slate-800">3.82</p>
            <p className="mt-1 text-[11px] text-slate-400">Maksimum 24 SKS diperoleh</p>
          </div>
        </div>
      </div>

      {/* Row 2 — Kehadiran, KRS donut, Aktivitas */}
      <div className="grid grid-cols-3 gap-3">
        {/* Kehadiran */}
        <div className="rounded-xl border border-slate-200/80 bg-white p-5">
          <p className="text-[11px] font-medium text-slate-500 mb-2">Rata-rata Kehadiran</p>
          <div className="flex items-baseline gap-2">
            <span className="text-[26px] font-medium text-slate-800">88.7%</span>
            <span className="flex items-center gap-0.5 text-[11px] text-emerald-600">
              <TrendingUp className="h-3 w-3" /> Memenuhi Syarat UAS
            </span>
          </div>
          <div className="my-3 h-px bg-slate-100" />
          <div className="flex flex-col gap-2">
            {attendanceByCourse.map((f) => (
              <div key={f.name} className="flex items-center gap-2">
                <span className="w-[100px] shrink-0 truncate text-[11px] text-slate-500">{f.name}</span>
                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-100">
                  <div className={`h-full rounded-full ${f.pct < 80 ? "bg-amber-400" : "bg-emerald-400"}`} style={{ width: `${f.pct}%` }} />
                </div>
                <span className="w-8 shrink-0 text-right text-[11px] text-slate-400">{f.pct}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Progress Kelulusan Donut */}
        <div className="rounded-xl border border-slate-200/80 bg-white p-5">
          <p className="text-[11px] font-medium text-slate-500 mb-3">Progress Kelulusan</p>
          <ProgressDonut />
        </div>

        {/* Jadwal Hari Ini */}
        <div className="rounded-xl border border-slate-200/80 bg-white p-5">
          <p className="text-[11px] font-medium text-slate-500 mb-2">Jadwal Kelas Hari Ini</p>
          <div className="flex flex-col">
            {schedules.map((a, i) => (
              <div key={i} className="flex items-start gap-2.5 py-2.5 border-b border-slate-100 last:border-b-0 last:pb-0">
                <span className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${a.color}`} />
                <div className="flex-1 min-w-0">
                  <p className="text-[12px] leading-snug text-slate-700 font-medium">{a.title}</p>
                  <p className="text-[10px] text-slate-400 truncate">{a.sub}</p>
                </div>
                <span className="shrink-0 text-[10px] font-mono text-slate-500">{a.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Row 3 — Deadline Tugas + Quick stats */}
      <div className="grid grid-cols-3 gap-3">
        {/* Tugas & Deadline */}
        <div className="col-span-2 rounded-xl border border-slate-200/80 bg-white p-5">
          <p className="text-[11px] font-medium text-slate-500 mb-3">Deadline Tugas & Kuis Terdekat</p>
          <div className="grid grid-cols-2 gap-2">
            {deadlines.map((task, idx) => (
              <div key={idx} className="rounded-lg bg-slate-50 p-3 flex flex-col justify-between border border-slate-100/50 hover:border-slate-200 transition-colors">
                <div className="flex justify-between items-start mb-2">
                  <span
                    className={`px-2 py-0.5 rounded-[4px] text-[9px] font-medium uppercase tracking-wider ${
                      task.type === "Tugas" ? "bg-blue-100 text-blue-700" : task.type === "Kuis" ? "bg-amber-100 text-amber-700" : "bg-purple-100 text-purple-700"
                    }`}
                  >
                    {task.type}
                  </span>
                  <span className="text-[10px] font-medium text-red-500">{task.due}</span>
                </div>
                <p className="text-[13px] font-medium text-slate-800 leading-tight">{task.name}</p>
                <p className="mt-1.5 text-[10px] text-slate-400 leading-tight flex items-center gap-1">
                  <BookOpen className="w-3 h-3" /> {task.course}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Quick stats Mahasiswa */}
        <div className="rounded-xl border border-slate-200/80 bg-white p-5">
          <p className="text-[11px] font-medium text-slate-500 mb-1">Status Akademik</p>
          <div className="flex flex-col">
            {[
              { icon: Users, label: "Dosen Wali", val: "Bpk. Hendra W.", valCls: "text-slate-700" },
              { icon: Building2, label: "Fakultas", val: "Teknik", valCls: "text-slate-700" },
              { icon: AlertTriangle, label: "Peringatan EWS", val: "Aman", valCls: "text-emerald-600" },
              { icon: Database, label: "Status PDDikti", val: "Tersinkron", valCls: "text-emerald-600" },
              { icon: FileText, label: "Tagihan UKT", val: "Lunas", valCls: "text-emerald-600" },
            ].map(({ icon: Icon, label, val, valCls }) => (
              <div key={label} className="flex items-center justify-between py-2.5 border-b border-slate-100 last:border-b-0">
                <div className="flex items-center gap-2">
                  <Icon className="h-3.5 w-3.5 text-slate-400" strokeWidth={1.75} />
                  <span className="text-[12px] text-slate-500">{label}</span>
                </div>
                <span className={`text-[12px] font-medium ${valCls}`}>{val}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
