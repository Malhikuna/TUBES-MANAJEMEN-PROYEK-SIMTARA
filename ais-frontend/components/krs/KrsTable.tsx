"use client";

import { useState, useEffect } from "react";
import { BookOpen, Check, AlertCircle, Clock, Lock, Send, FileSignature, TrendingUp, Search, ChevronLeft, ChevronRight, Loader2 } from "lucide-react";
import { fetchAPI } from "@/services/api";
import { krsService, Krs } from "@/services/krs.service";
import { mahasiswaService } from "@/services/mahasiswa.service";

const MAX_SKS = 24;
const CURRENT_IPK = 3.75; // Bisa dihubungkan ke getKhsMahasiswa nanti

// ─── SVG Donut Chart SKS ──────────────────────────────────────────────────────
function SksDonut({ current, max }: { current: number; max: number }) {
  const pct = Math.round((current / max) * 100) || 0;
  const dash = (pct / 100) * 264;

  return (
    <div className="flex items-center gap-4">
      <svg width="65" height="65" viewBox="0 0 110 110" className="-rotate-90 shrink-0">
        <circle cx="55" cy="55" r="42" fill="none" stroke="#f1f5f9" strokeWidth="10" />
        <circle cx="55" cy="55" r="42" fill="none" stroke="#10b981" strokeWidth="10" strokeDasharray={`${dash} 264`} strokeLinecap="round" className="transition-all duration-500 ease-out" />
        <text x="55" y="-51" textAnchor="middle" fontSize="18" fontWeight="500" fill="#1e293b" transform="rotate(90)">
          {pct}%
        </text>
        <text x="55" y="-38" textAnchor="middle" fontSize="10" fill="#94a3b8" transform="rotate(90)">
          terpenuhi
        </text>
      </svg>
      <div className="flex w-full flex-col gap-1.5">
        <div className="flex items-center justify-between text-[11px]">
          <span className="flex items-center gap-1.5 text-slate-500">
            <span className="bg-emerald-400 inline-block h-2 w-2 rounded-[2px]" /> SKS Diambil
          </span>
          <span className="font-medium text-slate-700">{current}</span>
        </div>
        <div className="flex items-center justify-between text-[11px]">
          <span className="flex items-center gap-1.5 text-slate-500">
            <span className="bg-slate-200 inline-block h-2 w-2 rounded-[2px]" /> Sisa Kuota
          </span>
          <span className="font-medium text-slate-700">{Math.max(0, max - current)}</span>
        </div>
      </div>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function MahasiswaKrsPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Data State
  const [myProfile, setMyProfile] = useState<any>(null);
  const [activeTa, setActiveTa] = useState<any>(null);
  const [krsData, setKrsData] = useState<Krs | null>(null);
  const [availableClasses, setAvailableClasses] = useState<any[]>([]);

  // Interactive State
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 5; // Sesuai desain awal yang ringkas

  useEffect(() => {
    const initializeKrs = async () => {
      try {
        const token = localStorage.getItem("simtara_access_token");
        let nim = "233040090"; // Fallback demo
        if (token) {
          const payload = JSON.parse(atob(token.split(".")[1]));
          nim = payload.username;
        }

        const mhsList = await mahasiswaService.getAll();
        const profile = mhsList.find((m) => m.nim === nim);
        if (!profile) throw new Error("Profil tidak ditemukan");
        setMyProfile(profile);

        const taList = await fetchAPI("/tahun-akademik");
        const activeYear = taList.find((t: any) => t.statusAktif === true);
        if (!activeYear) throw new Error("Tidak ada tahun akademik aktif");
        setActiveTa(activeYear);

        let currentKrs = null;
        try {
          currentKrs = await krsService.getByMahasiswaDanTA(profile.id, activeYear.id);
          setKrsData(currentKrs);
          if (currentKrs) {
            setSelectedIds(currentKrs.items?.map((i) => i.kelasKuliahId) || []);
          }
        } catch (e) {
          // Normal jika mahasiswa belum pernah membuat draft KRS
        }

        // Ambil kelas & filter berdasarkan Prodi mahasiswa & TA aktif
        const allClasses = await fetchAPI("/kelas-kuliah");
        const offeredClasses = allClasses.filter((c: any) => c.tahunAkademikId === activeYear.id && c.mataKuliah?.prodiId === profile.prodiId);
        setAvailableClasses(offeredClasses);
      } catch (error) {
        console.error("Gagal memuat KRS", error);
      } finally {
        setIsLoading(false);
      }
    };

    initializeKrs();
  }, []);

  // ─── PERHITUNGAN & FILTER ───
  const currentSKS = selectedIds.reduce((total, id) => {
    const course = availableClasses.find((c) => c.id === id);
    return total + (course?.mataKuliah?.sks || 0);
  }, 0);

  const filteredClasses = availableClasses.filter((c) => c.mataKuliah?.nama.toLowerCase().includes(search.toLowerCase()) || c.mataKuliah?.kode.toLowerCase().includes(search.toLowerCase()));

  const totalPages = Math.ceil(filteredClasses.length / ITEMS_PER_PAGE) || 1;
  const paginatedClasses = filteredClasses.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  const isKrsLocked = krsData?.status === "DIAJUKAN" || krsData?.status === "DISETUJUI";
  const displayStatus = krsData?.status || "DRAFT";

  // ─── HANDLERS ───
  const toggleCourse = (id: string, sks: number, isFull: boolean) => {
    if (isKrsLocked || isFull) return;

    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter((selectedId) => selectedId !== id));
    } else {
      if (currentSKS + sks > MAX_SKS) {
        alert(`Gagal menambah kelas. Batas maksimal SKS Anda adalah ${MAX_SKS} SKS.`);
        return;
      }
      setSelectedIds([...selectedIds, id]);
    }
  };

  const handleAjukanKrs = async () => {
    if (selectedIds.length === 0) return alert("Pilih minimal satu mata kuliah.");
    if (!confirm("Ajukan KRS ke Dosen Wali? Pastikan pilihan Anda sudah benar karena akan dikunci.")) return;

    setIsSubmitting(true);
    try {
      let targetKrsId = krsData?.id;

      if (!targetKrsId) {
        const newKrs = await krsService.createDraft({
          mahasiswaId: myProfile.id,
          tahunAkademikId: activeTa.id,
        });
        targetKrsId = newKrs.id;
      }

      const result = await krsService.submitKrs(targetKrsId, selectedIds);
      setKrsData(result);
      alert("KRS berhasil diajukan!");
    } catch (error) {
      alert("Terjadi kesalahan saat mengajukan KRS.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex min-h-[50vh] flex-col items-center justify-center text-slate-500">
        <Loader2 className="w-8 h-8 animate-spin mb-4 text-emerald-500" /> Memuat kurikulum KRS...
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4 p-6 animate-in fade-in duration-500 pb-24">
      {/* ─── Topbar ─── */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-[17px] font-medium tracking-tight text-slate-800">KRS Online</h1>
          <p className="mt-0.5 text-[12px] text-slate-400">Pengisian dan Validasi Rencana Studi Mahasiswa</p>
        </div>
        {isKrsLocked ? (
          <div className="flex items-center gap-1.5 rounded-lg border border-amber-200 bg-amber-50 px-3 py-1.5 text-[11px] font-medium text-amber-700">
            <Lock className="h-3.5 w-3.5" /> Terkunci (Tahap Review)
          </div>
        ) : (
          <div className="flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-[11px] font-medium text-emerald-700">
            <BookOpen className="h-3.5 w-3.5" /> Periode Pengisian Aktif
          </div>
        )}
      </div>

      {/* ─── Row 1: Metrics (3 Cols) ─── */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {/* Beban SKS */}
        <div className="rounded-xl border border-slate-200/80 bg-white p-5 flex flex-col justify-center shadow-sm">
          <p className="text-[11px] font-medium text-slate-500 mb-3">Beban SKS Semester Ini</p>
          <SksDonut current={currentSKS} max={MAX_SKS} />
        </div>

        {/* Status Persetujuan */}
        <div className="flex flex-col justify-between rounded-xl border border-slate-200/80 bg-white p-5 shadow-sm">
          <p className="text-[11px] font-medium text-slate-500 mb-2">Status Persetujuan</p>
          <div className="flex items-center gap-3 mt-auto mb-1">
            <div
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${
                displayStatus === "DRAFT" || displayStatus === "DITOLAK"
                  ? "bg-slate-50 text-slate-400 border border-slate-100"
                  : displayStatus === "DISETUJUI"
                    ? "bg-emerald-50 text-emerald-600 border border-emerald-100"
                    : "bg-amber-50 text-amber-600 border border-amber-100"
              }`}
            >
              {displayStatus === "DRAFT" || displayStatus === "DITOLAK" ? <FileSignature className="h-5 w-5" /> : displayStatus === "DISETUJUI" ? <Check className="h-5 w-5" /> : <Clock className="h-5 w-5" />}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[16px] font-medium leading-snug text-slate-800 truncate">{displayStatus === "DRAFT" ? "Belum Diajukan" : displayStatus === "DIAJUKAN" ? "Tahap Review" : displayStatus}</p>
              <p className="text-[10px] text-slate-400 mt-0.5 truncate line-clamp-1">
                {displayStatus === "DITOLAK" ? `Revisi: ${krsData?.catatanDosen}` : displayStatus === "DISETUJUI" ? "Sudah disetujui Dosen Wali" : displayStatus === "DRAFT" ? "Pilih mata kuliah pada tabel" : "Menunggu Dosen Wali"}
              </p>
            </div>
          </div>
        </div>

        {/* IPK Card */}
        <div className="relative overflow-hidden rounded-xl bg-emerald-500 p-5 flex flex-col justify-between min-h-[120px] shadow-sm">
          <div className="pointer-events-none absolute -bottom-5 -right-5 h-24 w-24 rounded-full bg-white/[0.07]" />
          <div>
            <p className="text-[11px] text-white/70 tracking-wide">IPK Saat Ini</p>
            <p className="mt-1 text-[32px] font-medium leading-none text-white">{CURRENT_IPK}</p>
            <p className="mt-1.5 flex items-center gap-1 text-[11px] text-white/65">
              <TrendingUp className="h-3 w-3" />
              Syarat maksimal {MAX_SKS} SKS terpenuhi
            </p>
          </div>
        </div>
      </div>

      {/* ─── Row 2: Dense Table ─── */}
      <div className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-sm">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-4 gap-3">
          <p className="text-[11px] font-medium text-slate-500">Daftar Mata Kuliah Tersedia</p>
          <div className="relative w-full md:w-64">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
            <input
              type="text"
              placeholder="Cari kelas..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-md text-[11px] text-slate-700 focus:outline-none focus:border-emerald-500 focus:bg-white transition-all"
            />
          </div>
        </div>

        <div className="overflow-x-auto min-h-[300px]">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-100">
                <th className="pb-2.5 px-3 text-[10px] font-medium text-slate-400 uppercase w-12 text-center">Pilih</th>
                <th className="pb-2.5 px-3 text-[10px] font-medium text-slate-400 uppercase">Kode</th>
                <th className="pb-2.5 px-3 text-[10px] font-medium text-slate-400 uppercase">Mata Kuliah & Dosen</th>
                <th className="pb-2.5 px-3 text-[10px] font-medium text-slate-400 uppercase text-center">SKS</th>
                <th className="pb-2.5 px-3 text-[10px] font-medium text-slate-400 uppercase text-right">Status</th>
              </tr>
            </thead>
            <tbody>
              {paginatedClasses.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-slate-400 text-[12px]">
                    Mata kuliah tidak ditemukan.
                  </td>
                </tr>
              ) : (
                paginatedClasses.map((course) => {
                  const isSelected = selectedIds.includes(course.id);
                  const isFull = course.kuotaTerisi >= course.kuota;
                  const isRowLocked = isKrsLocked || isFull;

                  return (
                    <tr
                      key={course.id}
                      onClick={() => toggleCourse(course.id, course.mataKuliah?.sks || 0, isFull)}
                      className={`border-b border-slate-50 last:border-b-0 transition-colors ${isRowLocked ? "bg-slate-50/40 cursor-not-allowed" : "hover:bg-slate-50 cursor-pointer"} ${isSelected ? "bg-emerald-50/30" : ""}`}
                    >
                      <td className="py-2.5 px-3 text-center">
                        <div
                          className={`mx-auto flex h-4 w-4 items-center justify-center rounded border transition-colors ${
                            isKrsLocked ? "bg-slate-100 border-slate-200" : isSelected ? "bg-emerald-500 border-emerald-500" : "bg-white border-slate-300"
                          }`}
                        >
                          {isSelected && !isKrsLocked && <Check className="h-3 w-3 text-white" strokeWidth={3} />}
                          {isKrsLocked && <Lock className="h-2.5 w-2.5 text-slate-400" />}
                        </div>
                      </td>
                      <td className="py-2.5 px-3">
                        <span className="text-[11px] font-mono text-slate-500">{course.mataKuliah?.kode}</span>
                      </td>
                      <td className="py-2.5 px-3">
                        <p className={`text-[12px] font-medium leading-snug ${isRowLocked && !isSelected ? "text-slate-400" : "text-slate-700"}`}>{course.mataKuliah?.nama}</p>
                        <p className="text-[10px] text-slate-400 mt-0.5">
                          {course.dosen?.namaLengkap || "Belum Ditentukan"} • Grup {course.namaKelas}
                        </p>
                      </td>
                      <td className="py-2.5 px-3 text-center">
                        <span className={`text-[12px] font-medium ${isSelected && !isKrsLocked ? "text-emerald-600" : "text-slate-600"}`}>{course.mataKuliah?.sks}</span>
                      </td>
                      <td className="py-2.5 px-3 text-right">
                        {isFull && !isSelected ? (
                          <span className="inline-flex items-center gap-1 rounded bg-slate-100 px-1.5 py-0.5 text-[9px] font-medium text-slate-500 border border-slate-200/50">
                            <AlertCircle className="h-3 w-3" /> Kuota Penuh
                          </span>
                        ) : (
                          <span className={`inline-flex items-center rounded px-1.5 py-0.5 text-[9px] font-medium border ${isSelected ? "bg-emerald-50 text-emerald-700 border-emerald-200" : "bg-slate-50 text-slate-500 border-slate-200"}`}>
                            {isSelected ? "Terpilih" : "Tersedia"}
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {filteredClasses.length > 0 && (
          <div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-100">
            <span className="text-[11px] text-slate-500 font-medium">
              Hal {currentPage} / {totalPages}
            </span>
            <div className="flex items-center gap-1">
              <button disabled={currentPage === 1} onClick={() => setCurrentPage((p) => p - 1)} className="p-1 rounded border border-slate-200 text-slate-500 hover:bg-slate-50 disabled:opacity-30">
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button disabled={currentPage === totalPages} onClick={() => setCurrentPage((p) => p + 1)} className="p-1 rounded border border-slate-200 text-slate-500 hover:bg-slate-50 disabled:opacity-30">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* ─── Compact Sticky Action Bar ─── */}
      {!isKrsLocked && currentSKS > 0 && (
        <div className="fixed bottom-6 right-8 left-[250px] z-50 flex justify-end pointer-events-none">
          <div className="pointer-events-auto flex items-center gap-4 rounded-xl border border-slate-200 bg-white/95 backdrop-blur-sm p-2.5 pr-3 shadow-lg shadow-slate-200/50">
            <div className="flex flex-col text-right pl-3">
              <span className="text-[10px] text-slate-400">Total dipilih</span>
              <span className="text-[13px] font-medium text-slate-800">{currentSKS} SKS</span>
            </div>
            <div className="h-8 w-px bg-slate-100" />
            <button onClick={handleAjukanKrs} disabled={isSubmitting} className="flex items-center gap-1.5 rounded-lg bg-slate-800 px-4 py-2 text-[12px] font-medium text-white transition-colors hover:bg-slate-700 disabled:opacity-50">
              {isSubmitting ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : "Ajukan KRS"}
              {!isSubmitting && <Send className="h-3.5 w-3.5" />}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
