"use client";

import { useState, useEffect } from "react";
import { CalendarDays, MapPin, Clock, User, Download, Calendar as CalendarIcon, CheckCircle2, Loader2, PlayCircle, AlertCircle } from "lucide-react";
import { fetchAPI } from "@/services/api";
import { mahasiswaService } from "@/services/mahasiswa.service";
import { krsService } from "@/services/krs.service";

// ─── SVG Sparkline ───────────────────────────────────────────────────────────
function Sparkline() {
  const pts = "0,20 20,15 40,25 60,10 80,18 100,5";
  return (
    <svg className="h-6 w-full opacity-60" viewBox="0 0 100 30" preserveAspectRatio="none">
      <polyline points={pts} fill="none" stroke="#10b981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// ─── LOGIKA STATUS WAKTU REAL-TIME ───────────────────────────────────────────
const checkStatusWaktu = (hariKelas: string, jamMulai: string, jamSelesai: string) => {
  const dayMap: Record<string, number> = { Minggu: 0, Senin: 1, Selasa: 2, Rabu: 3, Kamis: 4, Jumat: 5, Sabtu: 6 };
  const todayIdx = new Date().getDay();

  if (dayMap[hariKelas] < todayIdx) return "Selesai";
  if (dayMap[hariKelas] > todayIdx) return "Belum Mulai";

  // Jika hari ini sama, cek jam
  const now = new Date();
  const currentTime = now.getHours() * 60 + now.getMinutes();

  const [mH, mM] = jamMulai.split(":").map(Number);
  const [sH, sM] = jamSelesai.split(":").map(Number);
  const startMins = mH * 60 + mM;
  const endMins = sH * 60 + sM;

  if (currentTime > endMins) return "Selesai";
  if (currentTime >= startMins && currentTime <= endMins) return "Berlangsung";
  return "Belum Mulai";
};

// ─── Component ────────────────────────────────────────────────────────────────
export default function JadwalMahasiswaPage() {
  const days = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
  const currentDayStr = days[new Date().getDay() - 1] || "Senin"; // Fallback ke Senin jika Minggu

  const [selectedDay, setSelectedDay] = useState(currentDayStr);
  const [jadwalDb, setJadwalDb] = useState<Record<string, any[]>>({ Senin: [], Selasa: [], Rabu: [], Kamis: [], Jumat: [], Sabtu: [] });
  const [isLoading, setIsLoading] = useState(true);
  const [totalSks, setTotalSks] = useState(0);

  useEffect(() => {
    const fetchMySchedule = async () => {
      try {
        // 1. Dapatkan NIM dari Token
        const token = localStorage.getItem("simtara_access_token");
        let nim = "233040090"; // Fallback ke Ahmad Dzaki
        if (token) {
          const payload = JSON.parse(atob(token.split(".")[1]));
          nim = payload.username;
        }

        // 2. Dapatkan ID Mahasiswa Asli
        const mhsList = await mahasiswaService.getAll();
        const myProfile = mhsList.find((m) => m.nim === nim);
        if (!myProfile) throw new Error("Profil Mahasiswa tidak ditemukan");

        // 3. Dapatkan Tahun Akademik Aktif
        const taList = await fetchAPI("/tahun-akademik");
        const activeTa = taList.find((t: any) => t.statusAktif === true);
        if (!activeTa) throw new Error("Tidak ada tahun akademik aktif");

        // 4. Tarik KRS
        const myKrs = await krsService.getByMahasiswaDanTA(myProfile.id, activeTa.id);

        // 5. Kelompokkan berdasarkan Hari
        const grouped: Record<string, any[]> = { Senin: [], Selasa: [], Rabu: [], Kamis: [], Jumat: [], Sabtu: [] };
        let calcTotalSks = 0;

        if (myKrs && myKrs.status === "DISETUJUI") {
          myKrs.items?.forEach((item) => {
            const kls = item.kelasKuliah;
            if (!kls) return;

            calcTotalSks += kls.mataKuliah?.sks || 0;
            const hari = kls.hari;
            const statusLive = checkStatusWaktu(hari, kls.jamMulai, kls.jamSelesai);

            grouped[hari]?.push({
              id: kls.id,
              matkul: kls.mataKuliah?.nama,
              kode: kls.mataKuliah?.kode,
              jamMulai: kls.jamMulai,
              jam: `${kls.jamMulai} - ${kls.jamSelesai}`,
              ruang: kls.ruangan,
              dosen: kls.dosen?.namaLengkap,
              jenis: kls.mataKuliah?.nama.toLowerCase().includes("praktikum") ? "Praktikum" : "Teori",
              status: statusLive,
            });
          });

          // Urutkan berdasarkan jam mulai
          Object.keys(grouped).forEach((hari) => {
            grouped[hari].sort((a, b) => a.jamMulai.localeCompare(b.jamMulai));
          });
        }

        setJadwalDb(grouped);
        setTotalSks(calcTotalSks);
      } catch (error) {
        console.error("Gagal menarik jadwal", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchMySchedule();
  }, []);

  const activeSchedules = jadwalDb[selectedDay] || [];
  // 1 SKS = 50 Menit (0.83 Jam)
  const estimasiJamKuliah = (totalSks * 0.83).toFixed(1);

  return (
    <div className="flex flex-col gap-5 p-6 animate-in fade-in duration-500 pb-24">
      {/* ─── Topbar ─── */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-[17px] font-medium tracking-tight text-slate-800">Jadwal Kuliah (My Schedule)</h1>
          <p className="mt-0.5 text-[12px] text-slate-400">Kalender Akademik • Semester Ganjil 2026/2027</p>
        </div>
        <div className="flex gap-2">
          <div className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-[11px] text-slate-500 shadow-sm">
            <CalendarIcon className="h-3.5 w-3.5" />
            Agenda Perkuliahan KRS
          </div>
          <button className="flex items-center gap-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 px-3 py-1.5 text-[11px] font-medium text-white transition-colors shadow-sm">
            <Download className="h-3.5 w-3.5" /> Ekspor PDF
          </button>
        </div>
      </div>

      {/* ─── Layout Grid (Side Calendar + Main Timeline) ─── */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-5">
        {/* Kolom Kiri: Sidebar Informasi & Mini Calendar */}
        <div className="lg:col-span-1 space-y-4">
          {/* Summary Card */}
          <div className="rounded-xl border border-slate-200/80 bg-white p-5 flex flex-col justify-between shadow-sm relative overflow-hidden">
            <div className="absolute right-[-10%] bottom-[-20%] opacity-5 pointer-events-none">
              <Clock className="w-24 h-24" />
            </div>
            <p className="text-[11px] font-medium text-slate-500 mb-2">Total Jam Kuliah / Pekan</p>
            <div className="flex items-end gap-2 mb-2">
              <span className="text-[28px] font-bold leading-none text-slate-800">{isLoading ? "-" : estimasiJamKuliah}</span>
              <span className="text-[11px] text-slate-400 mb-0.5 font-medium">Jam ({totalSks} SKS)</span>
            </div>
            <Sparkline />
          </div>

          {/* Mini Weekly Selector */}
          <div className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-sm">
            <p className="text-[11px] font-medium text-slate-500 mb-3 uppercase tracking-wider">Pilih Hari</p>
            <div className="flex flex-col gap-1.5">
              {days.map((day) => {
                const count = jadwalDb[day]?.length || 0;
                const isToday = currentDayStr === day;

                return (
                  <button
                    key={day}
                    onClick={() => setSelectedDay(day)}
                    className={`flex items-center justify-between px-3 py-2.5 rounded-lg transition-all border ${
                      selectedDay === day ? "bg-slate-800 text-white border-slate-800 shadow-md" : "bg-white text-slate-600 border-transparent hover:bg-slate-50 hover:border-slate-200"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-[12px] font-medium">{day}</span>
                      {isToday && <span className="text-[9px] font-bold bg-indigo-100 text-indigo-600 px-1.5 py-0.5 rounded border border-indigo-200">HARI INI</span>}
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`text-[11px] font-mono font-bold ${selectedDay === day ? "text-slate-300" : "text-slate-400"}`}>{count} Sesi</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Kolom Kanan: Vertical Timeline */}
        <div className="lg:col-span-3 rounded-xl border border-slate-200/80 bg-white p-6 shadow-sm min-h-[400px]">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-6">
            <h2 className="text-[14px] font-bold text-slate-800 flex items-center gap-2">
              <CalendarDays className="w-4 h-4 text-indigo-500" /> Agenda: {selectedDay}
            </h2>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 bg-slate-100 px-2 py-1 rounded border border-slate-200">{activeSchedules.length} Kelas</span>
          </div>

          {isLoading ? (
            <div className="flex flex-col items-center justify-center h-[250px] text-indigo-500">
              <Loader2 className="w-8 h-8 animate-spin mb-3" />
              <p className="text-[12px] font-medium text-slate-500">Menyinkronkan KRS Anda...</p>
            </div>
          ) : activeSchedules.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-[250px] text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-50 text-slate-300 mb-3 border border-slate-100">
                <AlertCircle className="h-5 w-5" />
              </div>
              <p className="text-[13px] font-bold text-slate-700">Tidak ada jadwal</p>
              <p className="text-[11px] text-slate-400 mt-1 max-w-[250px]">Anda tidak memiliki kelas pada hari ini, atau KRS Anda belum disetujui Dosen Wali.</p>
            </div>
          ) : (
            <div className="relative pl-4 before:absolute before:left-0 before:top-2 before:bottom-2 before:w-px before:bg-slate-200 space-y-6">
              {activeSchedules.map((item) => (
                <div key={item.id} className="relative pl-6 animate-in slide-in-from-left-4 fade-in duration-300">
                  {/* Timeline Node (Dynamic Color) */}
                  <div
                    className={`absolute left-[-5px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-white ring-1 ring-white ${
                      item.status === "Berlangsung" ? "bg-emerald-500 animate-pulse" : item.status === "Selesai" ? "bg-slate-300" : "bg-indigo-500"
                    }`}
                  />

                  {/* Card Content (Dense UI) */}
                  <div className={`rounded-xl border p-4 transition-all hover:shadow-md ${item.status === "Berlangsung" ? "border-emerald-200 bg-emerald-50/30" : "border-slate-200/80 bg-white hover:border-slate-300"}`}>
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2.5">
                        <span className="text-[12px] font-mono font-bold text-slate-700 bg-slate-100 px-2 py-0.5 rounded border border-slate-200/50 shadow-sm">{item.jam}</span>
                        <span
                          className={`text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded border ${
                            item.jenis === "Praktikum" ? "bg-amber-50 text-amber-600 border-amber-200" : "bg-indigo-50 text-indigo-600 border-indigo-200"
                          }`}
                        >
                          {item.jenis}
                        </span>
                      </div>

                      {item.status === "Selesai" && <CheckCircle2 className="h-4 w-4 text-slate-300" />}
                      {item.status === "Belum Mulai" && <Clock className="h-4 w-4 text-indigo-400" />}
                    </div>

                    <h3 className="text-[14px] font-bold text-slate-800 leading-tight mb-1">{item.matkul}</h3>
                    <p className="text-[11px] font-mono font-medium text-slate-400 mb-3">{item.kode}</p>

                    <div className="flex flex-wrap items-center gap-4 text-[11px] text-slate-500 bg-slate-50/50 p-2 rounded-lg border border-slate-100">
                      <div className="flex items-center gap-1.5 font-medium">
                        <MapPin className="h-3.5 w-3.5 text-indigo-400" /> {item.ruang}
                      </div>
                      <div className="flex items-center gap-1.5 font-medium">
                        <User className="h-3.5 w-3.5 text-indigo-400" /> {item.dosen}
                      </div>
                    </div>

                    {item.status === "Berlangsung" && (
                      <div className="mt-3 pt-3 border-t border-emerald-100 flex items-center justify-between">
                        <div className="flex items-center gap-2 text-[10px] font-bold text-emerald-600 uppercase tracking-wider">
                          <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                          </span>
                          Sedang Berlangsung
                        </div>
                        <button className="flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 rounded-lg text-[10px] font-bold shadow-md transition-colors">
                          <PlayCircle className="w-3.5 h-3.5" /> Buka Presensi
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
