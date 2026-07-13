"use client";

import { useState, useEffect, useMemo } from "react";
import { Calculator, Save, CheckCircle2, Search, Download, FileSpreadsheet, ChevronLeft, ChevronRight, Loader2, BookOpen } from "lucide-react";
import { penilaianService } from "@/services/penilaian.service";
import { dosenService, JadwalMengajar } from "@/services/dosen.service";

// ─── TYPE ─────────────────────────────────────────────────────────
interface StudentGrade {
  krsItemId: string; // ID transaksi KRS Item di Database
  nim: string;
  nama: string;
  tugas: number | "";
  uts: number | "";
  uas: number | "";
}

// ─── LOGIKA MESIN KOMPUTASI NILAI (LIVE DI FRONTEND) ─────────────────
const hitungNilaiAkhir = (tugas: number | "", uts: number | "", uas: number | "") => {
  if (tugas === "" || uts === "" || uas === "") return null;
  return tugas * 0.3 + uts * 0.3 + uas * 0.4;
};

const konversiHuruf = (nilai: number | null) => {
  if (nilai === null) return "-";
  if (nilai >= 85) return "A";
  if (nilai >= 70) return "B";
  if (nilai >= 55) return "C";
  if (nilai >= 40) return "D";
  return "E";
};

// ─── COMPONENT ────────────────────────────────────────────────────────────────
export default function KalkulatorNilaiAdminPage() {
  const [jadwal, setJadwal] = useState<JadwalMengajar[]>([]);
  const [selectedKelas, setSelectedKelas] = useState<string>("");

  const [students, setStudents] = useState<StudentGrade[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [search, setSearch] = useState("");

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 10;

  // 1. Ambil Jadwal Dosen (Untuk Dropdown Pilih Kelas)
  useEffect(() => {
    const fetchJadwal = async () => {
      try {
        const token = localStorage.getItem("simtara_access_token");
        let nidn = "0401018001"; // Fallback demo
        if (token) {
          const payload = JSON.parse(atob(token.split(".")[1]));
          nidn = payload.username;
        }
        const data = await dosenService.getJadwal(nidn);
        setJadwal(data || []);
        if (data && data.length > 0) {
          setSelectedKelas(data[0].id); // Default ke kelas pertama
        }
      } catch (error) {
        console.error("Gagal menarik jadwal", error);
      }
    };
    fetchJadwal();
  }, []);

  // 2. Ambil Peserta Mahasiswa berdasarkan Kelas Terpilih
  useEffect(() => {
    if (!selectedKelas) return;
    const fetchPeserta = async () => {
      setIsLoading(true);
      try {
        const data: any[] = await penilaianService.getPesertaKelas(selectedKelas);

        // Mapping data dari backend ke state UI
        const mappedStudents: StudentGrade[] = data.map((item) => ({
          krsItemId: item.id,
          nim: item.krs?.mahasiswa?.nim || "-",
          nama: item.krs?.mahasiswa?.namaLengkap || "-",
          tugas: item.nilaiTugas ?? "",
          uts: item.nilaiUts ?? "",
          uas: item.nilaiUas ?? "",
        }));

        setStudents(mappedStudents);
        setCurrentPage(1); // Reset halaman jika ganti kelas
      } catch (error) {
        console.error("Gagal menarik peserta", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchPeserta();
  }, [selectedKelas]);

  // Handle perubahan input nilai
  const handleInputChange = (krsItemId: string, field: keyof StudentGrade, value: string) => {
    let numValue: number | "" = value === "" ? "" : Number(value);
    if (numValue !== "" && (numValue < 0 || numValue > 100)) return;

    setStudents((prev) => prev.map((s) => (s.krsItemId === krsItemId ? { ...s, [field]: numValue } : s)));
  };

  // 3. Save Nilai Massal ke Database
  const handleSave = async () => {
    setIsSaving(true);
    try {
      const payload = students.map((s) => ({
        krsItemId: s.krsItemId,
        nilaiTugas: s.tugas === "" ? undefined : s.tugas,
        nilaiUts: s.uts === "" ? undefined : s.uts,
        nilaiUas: s.uas === "" ? undefined : s.uas,
      }));

      await penilaianService.inputNilai(selectedKelas, payload);
      alert("🎉 Seluruh nilai berhasil dipublikasikan dan tersimpan di sistem.");
    } catch (error) {
      alert("Gagal menyimpan nilai.");
    } finally {
      setIsSaving(false);
    }
  };

  // Logika Pagination & Filter
  const filteredStudents = students.filter((s) => s.nama.toLowerCase().includes(search.toLowerCase()) || s.nim.includes(search));
  const totalPages = Math.ceil(filteredStudents.length / ITEMS_PER_PAGE) || 1;
  const paginatedStudents = filteredStudents.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  // Komputasi Analitik Real-time
  const stats = useMemo(() => {
    let a = 0,
      b = 0,
      c = 0,
      fail = 0,
      graded = 0;
    students.forEach((s) => {
      const na = hitungNilaiAkhir(s.tugas, s.uts, s.uas);
      if (na !== null) {
        graded++;
        if (na >= 85) a++;
        else if (na >= 70) b++;
        else if (na >= 55) c++;
        else fail++;
      }
    });
    return { a, b, c, fail, graded, total: students.length };
  }, [students]);

  const activeClassData = jadwal.find((j) => j.id === selectedKelas);

  return (
    <div className="flex flex-col gap-5 p-6 animate-in fade-in duration-500 pb-24">
      {/* ─── Topbar & Class Selector ─── */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-white p-4 rounded-xl border border-slate-200/80 shadow-sm">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 text-[10px] font-bold tracking-wider uppercase border border-indigo-200">Ganjil 2026</span>
            <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-600 text-[10px] font-bold tracking-wider uppercase border border-slate-200">{activeClassData?.mataKuliah?.sks || 0} SKS</span>
          </div>

          <select
            value={selectedKelas}
            onChange={(e) => setSelectedKelas(e.target.value)}
            className="text-[16px] font-bold tracking-tight text-slate-800 bg-transparent focus:outline-none focus:ring-2 focus:ring-emerald-500 rounded-md cursor-pointer hover:bg-slate-50 border-none px-0 py-1"
          >
            {jadwal.length === 0 ? <option value="">Belum ada kelas mengajar</option> : null}
            {jadwal.map((j) => (
              <option key={j.id} value={j.id}>
                {j.mataKuliah?.kode}: {j.mataKuliah?.nama} (Grup {j.namaKelas})
              </option>
            ))}
          </select>
          <p className="text-[11px] text-slate-400 font-medium">Beban Bobot: Tugas (30%), UTS (30%), UAS (40%)</p>
        </div>

        <div className="flex items-center gap-2">
          <button className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-[11px] font-medium rounded-lg transition-all shadow-sm">
            <FileSpreadsheet className="w-3.5 h-3.5" /> Import Excel
          </button>
          <button className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-[11px] font-medium rounded-lg transition-all shadow-sm">
            <Download className="w-3.5 h-3.5" /> Export PDF
          </button>
        </div>
      </div>

      {/* ─── Compact Analytics Cards ─── */}
      {/* ... [KODE CARD ANALYTICS TETAP SAMA PERSIS SEPERTI SEBELUMNYA] ... */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
        <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 flex flex-col justify-between shadow-md relative overflow-hidden">
          <div className="absolute right-[-10%] top-[-10%] opacity-10 pointer-events-none">
            <Calculator className="w-20 h-20 text-white" />
          </div>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider relative z-10">Data Terisi</p>
          <div className="text-[24px] font-medium text-white mt-1 relative z-10 flex items-baseline gap-1">
            {stats.graded} <span className="text-[14px] text-slate-500">/ {stats.total}</span>
          </div>
        </div>
        <div className="bg-emerald-50/50 p-4 rounded-xl border border-emerald-200/80 flex flex-col justify-between">
          <div className="flex items-center gap-1.5 mb-1">
            <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
            <p className="text-[10px] font-bold text-emerald-800 uppercase tracking-wider">Grade A (≥85)</p>
          </div>
          <div className="text-[24px] font-medium text-emerald-700">
            {stats.a} <span className="text-[11px] font-medium text-emerald-600/70">Mhs</span>
          </div>
        </div>
        <div className="bg-blue-50/50 p-4 rounded-xl border border-blue-200/80 flex flex-col justify-between">
          <div className="flex items-center gap-1.5 mb-1">
            <div className="w-2 h-2 rounded-full bg-blue-500"></div>
            <p className="text-[10px] font-bold text-blue-800 uppercase tracking-wider">Grade B (≥70)</p>
          </div>
          <div className="text-[24px] font-medium text-blue-700">
            {stats.b} <span className="text-[11px] font-medium text-blue-600/70">Mhs</span>
          </div>
        </div>
        <div className="bg-amber-50/50 p-4 rounded-xl border border-amber-200/80 flex flex-col justify-between">
          <div className="flex items-center gap-1.5 mb-1">
            <div className="w-2 h-2 rounded-full bg-amber-500"></div>
            <p className="text-[10px] font-bold text-amber-800 uppercase tracking-wider">Grade C (≥55)</p>
          </div>
          <div className="text-[24px] font-medium text-amber-700">
            {stats.c} <span className="text-[11px] font-medium text-amber-600/70">Mhs</span>
          </div>
        </div>
        <div className="bg-red-50/50 p-4 rounded-xl border border-red-200/80 flex flex-col justify-between">
          <div className="flex items-center gap-1.5 mb-1">
            <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
            <p className="text-[10px] font-bold text-red-800 uppercase tracking-wider">Gagal (D/E)</p>
          </div>
          <div className="text-[24px] font-medium text-red-700">
            {stats.fail} <span className="text-[11px] font-medium text-red-600/70">Mhs</span>
          </div>
        </div>
      </div>

      {/* ─── High-Density DataGrid dengan Pagination ─── */}
      <div className="bg-white border border-slate-200/80 rounded-xl shadow-sm flex flex-col overflow-hidden">
        {/* Table Toolbar */}
        <div className="flex flex-col md:flex-row justify-between items-center border-b border-slate-100 p-3 bg-slate-50/50 gap-4">
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
            <input
              type="text"
              placeholder="Cari Mahasiswa..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
              className="w-64 pl-8 pr-3 py-1.5 bg-white border border-slate-200 rounded-md text-[11px] text-slate-700 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
            />
          </div>
          <div className="text-[10px] font-bold text-emerald-600 uppercase tracking-wider flex items-center gap-1.5 px-3 py-1 bg-emerald-50 rounded border border-emerald-100">
            <Calculator className="w-3.5 h-3.5" /> Kalkulasi Otomatis AKTIF
          </div>
        </div>

        {/* The Grid */}
        <div className="overflow-x-auto min-h-[300px]">
          <table className="w-full text-left border-collapse whitespace-nowrap">
            <thead>
              <tr className="bg-white border-b border-slate-200 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                <th className="px-4 py-3 w-12 text-center border-r border-slate-100">No</th>
                <th className="px-4 py-3 border-r border-slate-100">Mahasiswa</th>
                <th className="px-3 py-3 w-28 text-center bg-slate-50/50">Tugas (30%)</th>
                <th className="px-3 py-3 w-28 text-center bg-slate-50/50">UTS (30%)</th>
                <th className="px-3 py-3 w-28 text-center bg-slate-50/50 border-r border-slate-100">UAS (40%)</th>
                <th className="px-4 py-3 w-24 text-center bg-indigo-50/30">Nilai Akhir</th>
                <th className="px-4 py-3 w-20 text-center bg-indigo-50/50">Huruf</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-[12px]">
              {isLoading ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-slate-400">
                    <Loader2 className="h-6 w-6 animate-spin mx-auto mb-2 text-indigo-500" />
                    Memuat data peserta kelas...
                  </td>
                </tr>
              ) : paginatedStudents.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-slate-400">
                    Tidak ada mahasiswa ditemukan.
                  </td>
                </tr>
              ) : (
                paginatedStudents.map((student, idx) => {
                  const globalIdx = (currentPage - 1) * ITEMS_PER_PAGE + idx + 1;
                  const nilaiAkhir = hitungNilaiAkhir(student.tugas, student.uts, student.uas);
                  const huruf = konversiHuruf(nilaiAkhir);
                  const isFail = huruf === "D" || huruf === "E";

                  return (
                    <tr key={student.krsItemId} className={`group ${isFail ? "bg-red-50/30 hover:bg-red-50/50" : "hover:bg-slate-50/50"}`}>
                      <td className="px-4 py-2 text-center text-slate-400 font-mono border-r border-slate-100">{globalIdx}</td>
                      <td className="px-4 py-2 border-r border-slate-100">
                        <div className="font-medium text-slate-800 leading-tight">{student.nama}</div>
                        <div className="text-[10px] text-slate-400 font-mono">{student.nim}</div>
                      </td>
                      <td className="p-1 bg-slate-50/20">
                        <input
                          type="number"
                          value={student.tugas}
                          onChange={(e) => handleInputChange(student.krsItemId, "tugas", e.target.value)}
                          className="w-full text-center bg-transparent border border-transparent hover:border-slate-300 focus:bg-white focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded py-1.5 font-medium text-slate-800 transition-all outline-none hide-arrows placeholder:text-slate-300"
                          placeholder="-"
                        />
                      </td>
                      <td className="p-1 bg-slate-50/20">
                        <input
                          type="number"
                          value={student.uts}
                          onChange={(e) => handleInputChange(student.krsItemId, "uts", e.target.value)}
                          className="w-full text-center bg-transparent border border-transparent hover:border-slate-300 focus:bg-white focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded py-1.5 font-medium text-slate-800 transition-all outline-none hide-arrows placeholder:text-slate-300"
                          placeholder="-"
                        />
                      </td>
                      <td className="p-1 bg-slate-50/20 border-r border-slate-100">
                        <input
                          type="number"
                          value={student.uas}
                          onChange={(e) => handleInputChange(student.krsItemId, "uas", e.target.value)}
                          className="w-full text-center bg-transparent border border-transparent hover:border-slate-300 focus:bg-white focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded py-1.5 font-medium text-slate-800 transition-all outline-none hide-arrows placeholder:text-slate-300"
                          placeholder="-"
                        />
                      </td>
                      <td className="px-4 py-2 text-center bg-indigo-50/10">
                        <span className="text-[13px] font-bold text-slate-800 font-mono">{nilaiAkhir !== null ? nilaiAkhir.toFixed(2) : "-"}</span>
                      </td>
                      <td className="px-4 py-2 text-center bg-indigo-50/30">
                        <span
                          className={`inline-flex items-center justify-center w-6 h-6 rounded font-bold text-[11px] ${huruf === "A" ? "bg-emerald-100 text-emerald-700" : huruf === "B" ? "bg-blue-100 text-blue-700" : huruf === "C" ? "bg-amber-100 text-amber-700" : huruf === "D" || huruf === "E" ? "bg-red-100 text-red-700" : "bg-white text-slate-400 border border-slate-200"}`}
                        >
                          {huruf}
                        </span>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Custom Inline Pagination */}
        {!isLoading && filteredStudents.length > 0 && (
          <div className="flex items-center justify-between px-4 py-3 border-t border-slate-100 bg-slate-50/50">
            <span className="text-[11px] text-slate-500 font-medium">
              Menampilkan {(currentPage - 1) * ITEMS_PER_PAGE + 1} - {Math.min(currentPage * ITEMS_PER_PAGE, filteredStudents.length)} dari {filteredStudents.length} Mahasiswa
            </span>
            <div className="flex items-center gap-1 bg-white border border-slate-200 rounded-lg p-1 shadow-sm">
              <button disabled={currentPage === 1} onClick={() => setCurrentPage((p) => p - 1)} className="p-1 rounded text-slate-500 hover:bg-slate-100 disabled:opacity-30">
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-[11px] font-bold text-slate-700 px-2">
                Hal {currentPage} / {totalPages}
              </span>
              <button disabled={currentPage === totalPages} onClick={() => setCurrentPage((p) => p + 1)} className="p-1 rounded text-slate-500 hover:bg-slate-100 disabled:opacity-30">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* ─── Compact Sticky Action Bar ─── */}
      {stats.graded > 0 && (
        <div className="fixed bottom-6 right-8 z-50 flex justify-end pointer-events-none">
          <div className="pointer-events-auto flex items-center gap-4 rounded-xl border border-slate-200 bg-white/95 backdrop-blur-sm p-2 shadow-lg shadow-slate-200/50">
            <div className="flex items-center gap-2 pl-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-500" />
              <span className="text-[11px] font-medium text-slate-600">{stats.graded} baris data siap diproses.</span>
            </div>
            <div className="h-6 w-px bg-slate-200" />
            <button
              onClick={handleSave}
              disabled={isSaving}
              className="flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-[11px] font-bold text-white transition-all hover:bg-indigo-700 disabled:bg-slate-300 disabled:cursor-wait"
            >
              {isSaving ? "Menyimpan ke Database..." : "Publikasikan Nilai"} <Save className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Helper CSS */}
      <style dangerouslySetInnerHTML={{ __html: `input[type=number]::-webkit-inner-spin-button, input[type=number]::-webkit-outer-spin-button { -webkit-appearance: none; margin: 0; } .hide-arrows { -moz-appearance: textfield; }` }} />
    </div>
  );
}
