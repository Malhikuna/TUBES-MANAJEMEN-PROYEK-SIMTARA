import { Users, BookCheck, AlertTriangle, Calendar, Clock, MapPin, QrCode, ChevronRight, FileText, CheckCircle2 } from "lucide-react";

// ─── Dummy Data Terpadu ───────────────────────────────────────────────────────

const stats = [
  { label: "Kelas Hari Ini", value: "2", sub: "Sesi perkuliahan", icon: Calendar, color: "text-blue-600", bg: "bg-blue-50" },
  { label: "Antrean KRS", value: "14", sub: "Menunggu persetujuan", icon: BookCheck, color: "text-amber-600", bg: "bg-amber-50" },
  { label: "Peringatan EWS", value: "2", sub: "Mahasiswa perwalian kritis", icon: AlertTriangle, color: "text-red-600", bg: "bg-red-50" },
  { label: "Bimbingan TA", value: "6", sub: "Mahasiswa aktif", icon: FileText, color: "text-emerald-600", bg: "bg-emerald-50" },
];

const jadwalHariIni = [
  {
    kode: "TIF-101",
    nama: "Pemrograman 1 (Java)",
    kelas: "Kelas A",
    waktu: "08:00 - 10:30",
    ruang: "Lab Komputer 1",
    hadir: 38,
    total: 40,
    status: "berlangsung", // berlangsung | selesai | belum
  },
  {
    kode: "TIF-202",
    nama: "Multimedia",
    kelas: "Kelas C",
    waktu: "13:00 - 15:30",
    ruang: "Lab Komputer 2",
    hadir: 0,
    total: 35,
    status: "belum",
  },
];

const perwalianKritis = [
  { nama: "Murod Fikri F.", nim: "233040090", masalah: "EWS: Presensi < 75%", type: "danger" },
  { nama: "Radika", nim: "233040095", masalah: "EWS: IPK 1.95 (Kritis)", type: "danger" },
  { nama: "Siti Aminah", nim: "233040092", masalah: "KRS belum disetujui", type: "warning" },
  { nama: "Abdul Rahman", nim: "233040093", masalah: "KRS belum disetujui", type: "warning" },
];

const bimbinganTerdekat = [
  { nama: "Siti Aminah", agenda: "Revisi Bab 3", waktu: "Besok, 10:00 WIB" },
  { nama: "Budi Santoso", agenda: "Persiapan Sidang", waktu: "Kamis, 13:00 WIB" },
];

// ─── Komponen Halaman ─────────────────────────────────────────────────────────

export default function DosenDashboardPage() {
  return (
    <div className="flex flex-col gap-5 p-6">
      {/* Topbar / Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-[17px] font-medium tracking-tight text-slate-800">Dashboard Dosen</h1>
          <p className="mt-0.5 text-[12px] text-slate-400">Ringkasan jadwal mengajar dan status perwalian akademik</p>
        </div>
        <div className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-[11px] text-slate-500 shadow-sm">
          <Calendar className="h-3.5 w-3.5" />
          Hari ini, 12 Juni 2026
        </div>
      </div>

      {/* Row 1 — Quick Stats (High Density) */}
      <div className="grid grid-cols-4 gap-3">
        {stats.map((s, i) => {
          const Icon = s.icon;
          return (
            <div key={i} className="flex items-center gap-4 rounded-xl border border-slate-200/80 bg-white p-4 shadow-sm transition-all hover:shadow-md">
              <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${s.bg} ${s.color}`}>
                <Icon className="h-5 w-5" strokeWidth={2} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[22px] font-bold leading-none text-slate-800">{s.value}</p>
                <p className="mt-1 truncate text-[11px] font-medium text-slate-500">{s.label}</p>
                <p className="truncate text-[9px] text-slate-400">{s.sub}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Row 2 — Main Content Grid */}
      <div className="grid grid-cols-3 gap-4">
        {/* Kolom Kiri (Lebar 2/3) - Jadwal Mengajar */}
        <div className="col-span-2 flex flex-col gap-4">
          <div className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-[13px] font-bold text-slate-800">Jadwal Mengajar Hari Ini</h2>
              <button className="text-[11px] font-medium text-emerald-600 hover:text-emerald-700">Lihat Semua Jadwal &rarr;</button>
            </div>

            <div className="flex flex-col gap-3">
              {jadwalHariIni.map((jadwal, idx) => (
                <div key={idx} className={`relative overflow-hidden rounded-xl border ${jadwal.status === "berlangsung" ? "border-emerald-200 bg-emerald-50/30" : "border-slate-100 bg-white"} p-4 transition-all hover:border-slate-300`}>
                  {jadwal.status === "berlangsung" && <div className="absolute left-0 top-0 h-full w-1 bg-emerald-500"></div>}
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[9px] font-bold text-slate-600">{jadwal.kode}</span>
                        <span className="text-[11px] font-medium text-slate-500">{jadwal.kelas}</span>
                      </div>
                      <h3 className="mt-1.5 text-[14px] font-bold text-slate-800">{jadwal.nama}</h3>
                      <div className="mt-2 flex items-center gap-4 text-[11px] text-slate-500">
                        <span className="flex items-center gap-1.5">
                          <Clock className="h-3.5 w-3.5" /> {jadwal.waktu}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5" /> {jadwal.ruang}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Users className="h-3.5 w-3.5" /> {jadwal.hadir}/{jadwal.total} Hadir
                        </span>
                      </div>
                    </div>

                    {/* Action Button */}
                    <div className="shrink-0">
                      {jadwal.status === "berlangsung" ? (
                        <button className="flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-[12px] font-medium text-white shadow-sm hover:bg-emerald-700 transition-colors">
                          <QrCode className="h-4 w-4" /> Buka Scanner QR
                        </button>
                      ) : (
                        <button className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-[12px] font-medium text-slate-600 hover:bg-slate-50 transition-colors">Lihat Detail</button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Action Bar */}
          <div className="grid grid-cols-2 gap-3">
            <button className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 hover:border-emerald-300 hover:shadow-sm transition-all group">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600 group-hover:bg-emerald-100">
                  <BookCheck className="h-4 w-4" />
                </div>
                <div className="text-left">
                  <p className="text-[12px] font-bold text-slate-800">Approval KRS Massal</p>
                  <p className="text-[10px] text-slate-400">Setujui 14 KRS sekaligus</p>
                </div>
              </div>
              <ChevronRight className="h-4 w-4 text-slate-300 group-hover:text-emerald-500" />
            </button>
            <button className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 hover:border-emerald-300 hover:shadow-sm transition-all group">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600 group-hover:bg-blue-100">
                  <CheckCircle2 className="h-4 w-4" />
                </div>
                <div className="text-left">
                  <p className="text-[12px] font-bold text-slate-800">Input Nilai Akhir</p>
                  <p className="text-[10px] text-slate-400">1 Kelas menunggu penilaian</p>
                </div>
              </div>
              <ChevronRight className="h-4 w-4 text-slate-300 group-hover:text-blue-500" />
            </button>
          </div>
        </div>

        {/* Kolom Kanan (Lebar 1/3) - Perhatian Khusus & Bimbingan */}
        <div className="col-span-1 flex flex-col gap-4">
          {/* Perhatian Khusus (EWS & KRS) */}
          <div className="flex-1 rounded-xl border border-slate-200/80 bg-white p-5 shadow-sm">
            <h2 className="text-[13px] font-bold text-slate-800 mb-4 flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-amber-500" /> Butuh Perhatian (Perwalian)
            </h2>
            <div className="flex flex-col gap-3">
              {perwalianKritis.map((mhs, idx) => (
                <div key={idx} className="flex items-start justify-between border-b border-slate-100 pb-3 last:border-0 last:pb-0">
                  <div>
                    <p className="text-[12px] font-bold text-slate-700">{mhs.nama}</p>
                    <p className="text-[10px] text-slate-400 font-mono mt-0.5">{mhs.nim}</p>
                  </div>
                  <span className={`rounded-md px-1.5 py-0.5 text-[9px] font-bold ${mhs.type === "danger" ? "bg-red-50 text-red-600" : "bg-amber-50 text-amber-600"}`}>{mhs.masalah}</span>
                </div>
              ))}
            </div>
            <button className="mt-4 w-full rounded-lg bg-slate-50 py-2 text-[11px] font-medium text-slate-600 hover:bg-slate-100 transition-colors">Lihat Seluruh Mahasiswa Perwalian</button>
          </div>

          {/* Agenda Bimbingan */}
          <div className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-sm">
            <h2 className="text-[13px] font-bold text-slate-800 mb-4 flex items-center gap-2">
              <FileText className="h-4 w-4 text-slate-400" /> Bimbingan Terdekat
            </h2>
            <div className="flex flex-col gap-3">
              {bimbinganTerdekat.map((ta, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div className="h-8 w-1 rounded-full bg-slate-200"></div>
                  <div>
                    <p className="text-[12px] font-medium text-slate-700">
                      {ta.agenda} - <span className="font-bold">{ta.nama}</span>
                    </p>
                    <p className="text-[10px] text-slate-400 mt-0.5">{ta.waktu}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
