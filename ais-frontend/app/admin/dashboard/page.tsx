"use client";

import { useState, useEffect } from "react";
import { Building2, GraduationCap, Users, BookOpen, AlertTriangle, FileText, Cpu, Database, TrendingUp, Calendar, Loader2 } from "lucide-react";
import { dashboardService, DashboardStats } from "@/services/dashboard.service";

// ─── Data Statis yang Tetap Dipertahankan (Sesuai UI Awal) ─────────────
const attendanceByFaculty = [
  { name: "Tek. Informatika", pct: 92 },
  { name: "Manajemen", pct: 88 },
  { name: "Hukum", pct: 81 },
  { name: "Kedokteran", pct: 79 },
];

const coursesByFaculty = [
  { name: "Tek. Informatika", count: 84 },
  { name: "Manajemen", count: 72 },
  { name: "Hukum", count: 61 },
  { name: "Kedokteran", count: 58 },
];

const activities = [
  { color: "bg-emerald-400", title: "Sinkronisasi PDDikti selesai", sub: "14.821 data terkirim", time: "02.00" },
  { color: "bg-amber-400", title: "EWS — 24 mahasiswa terdeteksi", sub: "IPK di bawah 2.0", time: "09.15" },
  { color: "bg-blue-400", title: "312 KRS menunggu persetujuan", sub: "Dosen wali belum konfirmasi", time: "10.30" },
  { color: "bg-emerald-400", title: "Jadwal kuliah Sem. 6 diterbitkan", sub: "7 fakultas, 284 sesi/pekan", time: "11.00" },
];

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
export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await dashboardService.getStats();
        setStats(data);
      } catch (error) {
        console.error("Gagal memuat statistik", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchStats();
  }, []);

  const today = new Date().toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });

  if (isLoading) {
    return (
      <div className="flex h-[80vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-indigo-500" />
      </div>
    );
  }

  // Menghitung Persentase Donut Chart secara Dinamis
  const totalKrs = stats?.krs.total || 1;
  const krsDisetujuiPct = Math.round(((stats?.krs.disetujui || 0) / totalKrs) * 100) || 0;
  const krsMenungguPct = Math.round(((stats?.krs.menunggu || 0) / totalKrs) * 100) || 0;
  const totalBelumIsi = (stats?.totalMahasiswa || 0) - totalKrs;

  const dashDisetujui = (krsDisetujuiPct / 100) * 264;
  const dashMenunggu = (krsMenungguPct / 100) * 264;

  return (
    <div className="flex flex-col gap-5 p-6 animate-in fade-in duration-500">
      {/* Topbar */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-[17px] font-medium tracking-tight text-slate-800">Dashboard</h1>
          <p className="mt-0.5 text-[12px] text-slate-400">Ringkasan operasional kampus hari ini</p>
        </div>
        <div className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-[11px] text-slate-500">
          <Calendar className="h-3.5 w-3.5" />
          {today}
        </div>
      </div>

      {/* Row 1 — Hero + 2 stat cards */}
      <div className="grid grid-cols-4 gap-3">
        {/* Hero card (Data Dinamis: Total Mahasiswa) */}
        <div className="col-span-2 relative overflow-hidden rounded-xl bg-emerald-500 p-5 flex flex-col justify-between min-h-[130px]">
          <div className="pointer-events-none absolute -bottom-5 -right-5 h-24 w-24 rounded-full bg-white/[0.07]" />
          <div>
            <p className="text-[11px] text-white/70 tracking-wide">Mahasiswa aktif</p>
            <p className="mt-1 text-[32px] font-medium leading-none text-white">{stats?.totalMahasiswa.toLocaleString("id-ID")}</p>
            <p className="mt-1.5 flex items-center gap-1 text-[11px] text-white/65">
              <TrendingUp className="h-3 w-3" />
              +312 dari semester lalu
            </p>
          </div>
          <Sparkline />
        </div>

        {/* Fakultas (Data Dinamis: Total Fakultas) */}
        <div className="flex flex-col justify-between rounded-xl border border-slate-200/80 bg-white p-5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
            <Building2 className="h-4 w-4" />
          </div>
          <div>
            <p className="text-[11px] text-slate-400">Total Fakultas</p>
            <p className="text-[26px] font-medium leading-tight text-slate-800">{stats?.totalFakultas}</p>
            <p className="mt-1 text-[11px] text-slate-400">Semua aktif semester ini</p>
          </div>
        </div>

        {/* Program Studi (Data Dinamis: Total Prodi) */}
        <div className="flex flex-col justify-between rounded-xl border border-slate-200/80 bg-white p-5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-50 text-amber-600">
            <GraduationCap className="h-4 w-4" />
          </div>
          <div>
            <p className="text-[11px] text-slate-400">Program studi</p>
            <p className="text-[26px] font-medium leading-tight text-slate-800">{stats?.totalProdi}</p>
            <p className="mt-1 text-[11px] text-slate-400">3 akreditasi A, 9 B</p>
          </div>
        </div>
      </div>

      {/* Row 2 — Kehadiran, KRS donut, Aktivitas */}
      <div className="grid grid-cols-3 gap-3">
        {/* Kehadiran (Tetap Statis sesuai UI awal) */}
        <div className="rounded-xl border border-slate-200/80 bg-white p-5">
          <p className="text-[11px] font-medium text-slate-500 mb-2">Kehadiran hari ini</p>
          <div className="flex items-baseline gap-2">
            <span className="text-[26px] font-medium text-slate-800">87.4%</span>
            <span className="flex items-center gap-0.5 text-[11px] text-emerald-600">
              <TrendingUp className="h-3 w-3" /> 2.1%
            </span>
          </div>
          <div className="my-3 h-px bg-slate-100" />
          <div className="flex flex-col gap-2">
            {attendanceByFaculty.map((f) => (
              <div key={f.name} className="flex items-center gap-2">
                <span className="w-[90px] shrink-0 truncate text-[11px] text-slate-500">{f.name}</span>
                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-100">
                  <div className="h-full rounded-full bg-emerald-400" style={{ width: `${f.pct}%` }} />
                </div>
                <span className="w-8 shrink-0 text-right text-[11px] text-slate-400">{f.pct}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* KRS Donut (Desain Awal, Data Dinamis) */}
        <div className="rounded-xl border border-slate-200/80 bg-white p-5">
          <p className="text-[11px] font-medium text-slate-500 mb-3">Status KRS semester ini</p>
          <div className="flex flex-col items-center gap-4">
            <svg width="110" height="110" viewBox="0 0 110 110">
              <circle cx="55" cy="55" r="42" fill="none" stroke="#f1f5f9" strokeWidth="10" />
              <circle
                cx="55"
                cy="55"
                r="42"
                fill="none"
                stroke="#10b981"
                strokeWidth="10"
                strokeDasharray={`${dashDisetujui} 264`}
                strokeDashoffset="66"
                strokeLinecap="round"
                transform="rotate(-90 55 55)"
                className="transition-all duration-1000 ease-out"
              />
              <circle
                cx="55"
                cy="55"
                r="42"
                fill="none"
                stroke="#f59e0b"
                strokeWidth="10"
                strokeDasharray={`${dashMenunggu} 264`}
                strokeDashoffset="-129"
                strokeLinecap="round"
                transform="rotate(-90 55 55)"
                className="transition-all duration-1000 ease-out"
              />
              <text x="55" y="51" textAnchor="middle" fontSize="18" fontWeight="500" fill="#1e293b">
                {krsDisetujuiPct}%
              </text>
              <text x="55" y="65" textAnchor="middle" fontSize="10" fill="#94a3b8">
                selesai
              </text>
            </svg>

            <div className="w-full flex flex-col gap-1.5">
              {[
                { color: "bg-emerald-400", label: "Disetujui", val: stats?.krs.disetujui.toLocaleString() },
                { color: "bg-amber-400", label: "Menunggu", val: stats?.krs.menunggu.toLocaleString() },
                { color: "bg-slate-200", label: "Belum isi", val: totalBelumIsi.toLocaleString() },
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
        </div>

        {/* Aktivitas (Tetap Statis sesuai UI awal) */}
        <div className="rounded-xl border border-slate-200/80 bg-white p-5">
          <p className="text-[11px] font-medium text-slate-500 mb-2">Aktivitas terbaru</p>
          <div className="flex flex-col">
            {activities.map((a, i) => (
              <div key={i} className="flex items-start gap-2.5 py-2.5 border-b border-slate-100 last:border-b-0 last:pb-0">
                <span className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${a.color}`} />
                <div className="flex-1 min-w-0">
                  <p className="text-[12px] leading-snug text-slate-700">{a.title}</p>
                  <p className="text-[10px] text-slate-400">{a.sub}</p>
                </div>
                <span className="shrink-0 text-[10px] text-slate-400">{a.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Row 3 — Mata kuliah + Quick stats */}
      <div className="grid grid-cols-3 gap-3">
        {/* Mata kuliah per fakultas (Tetap Statis sesuai UI awal) */}
        <div className="col-span-2 rounded-xl border border-slate-200/80 bg-white p-5">
          <p className="text-[11px] font-medium text-slate-500 mb-3">Mata kuliah aktif per fakultas</p>
          <div className="grid grid-cols-4 gap-2">
            {coursesByFaculty.map((f) => (
              <div key={f.name} className="rounded-lg bg-slate-50 p-3">
                <p className="text-[20px] font-medium text-slate-800">{f.count}</p>
                <p className="mt-1 text-[10px] text-slate-400 leading-tight">{f.name}</p>
              </div>
            ))}
          </div>
          <div className="mt-4">
            <p className="text-[11px] font-medium text-slate-500 mb-2">Distribusi status mahasiswa</p>
            <div className="flex flex-wrap gap-1.5">
              {[
                { label: `Aktif ${stats?.totalMahasiswa.toLocaleString()}`, cls: "bg-emerald-50 text-emerald-700" },
                { label: "Cuti 143", cls: "bg-amber-50 text-amber-700" },
                { label: "Transfer masuk 28", cls: "bg-blue-50 text-blue-700" },
                { label: "DO 12", cls: "bg-slate-100 text-slate-500" },
              ].map((p) => (
                <span key={p.label} className={`${p.cls} rounded-full px-2.5 py-0.5 text-[10px] font-medium`}>
                  {p.label}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Quick stats (Sebagian Dinamis, Sebagian Statis) */}
        <div className="rounded-xl border border-slate-200/80 bg-white p-5">
          <p className="text-[11px] font-medium text-slate-500 mb-1">Quick stats</p>
          <div className="flex flex-col">
            {[
              { icon: Users, label: "Total dosen", val: stats?.totalDosen.toLocaleString(), valCls: "text-slate-700" },
              { icon: FileText, label: "Tugas akhir aktif", val: "489", valCls: "text-slate-700" },
              { icon: AlertTriangle, label: "EWS mahasiswa", val: "24", valCls: "text-amber-600" },
              { icon: Cpu, label: "Jadwal kelas/pekan", val: stats?.totalKelas.toLocaleString(), valCls: "text-slate-700" },
              { icon: Database, label: "PDDikti uptime", val: "98.7%", valCls: "text-emerald-600" },
            ].map(({ icon: Icon, label, val, valCls }) => (
              <div key={label} className="flex items-center justify-between py-2.5 border-b border-slate-100 last:border-b-0">
                <div className="flex items-center gap-2">
                  <Icon className="h-3.5 w-3.5 text-slate-400" strokeWidth={1.75} />
                  <span className="text-[12px] text-slate-500">{label}</span>
                </div>
                <span className={`text-[13px] font-medium ${valCls}`}>{val}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
