"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Calendar, Clock, MapPin, Users, BookOpen, Loader2, PlayCircle, X, AlignLeft } from "lucide-react";
import { dosenService, JadwalMengajar } from "@/services/dosen.service";
import { presensiService } from "@/services/presensi.service";

export default function JadwalMengajarPage() {
  const router = useRouter();
  const [jadwal, setJadwal] = useState<JadwalMengajar[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [dosenInfo, setDosenInfo] = useState({ nama: "Memuat...", nidn: "" });

  // State untuk Modal Buka Kelas
  const [selectedKelas, setSelectedKelas] = useState<JadwalMengajar | null>(null);
  const [materi, setMateri] = useState("");
  const [metode, setMetode] = useState("OFFLINE");
  const [isOpening, setIsOpening] = useState(false);

  useEffect(() => {
    const fetchJadwal = async () => {
      try {
        const token = localStorage.getItem("simtara_access_token");
        let nidn = "0401018001";
        if (token) {
          const payload = JSON.parse(atob(token.split(".")[1]));
          nidn = payload.username;
          setDosenInfo({ nama: payload.nama || "Dosen Pengajar", nidn: payload.username });
        }
        const data = await dosenService.getJadwal(nidn);
        const dayMap: Record<string, number> = { Senin: 1, Selasa: 2, Rabu: 3, Kamis: 4, Jumat: 5, Sabtu: 6, Minggu: 7 };
        const sortedData = (data || []).sort((a, b) => {
          if (dayMap[a.hari] !== dayMap[b.hari]) return dayMap[a.hari] - dayMap[b.hari];
          return a.jamMulai.localeCompare(b.jamMulai);
        });
        setJadwal(sortedData);
      } catch (error) {
        console.error("Gagal mengambil jadwal", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchJadwal();
  }, []);

  const totalSesi = jadwal.length;
  const totalSks = jadwal.reduce((acc, curr) => acc + (curr.mataKuliah?.sks || 0), 0);
  const totalKapasitas = jadwal.reduce((acc, curr) => acc + curr.kuota, 0);
  const totalMahasiswa = Math.floor(totalKapasitas * 0.85);
  const inisial = dosenInfo.nama.substring(0, 2).toUpperCase();

  // FUNGSI EKSEKUSI BUKA KELAS
  const handleBukaKelas = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedKelas) return;

    setIsOpening(true);
    try {
      // 1. Buat Pertemuan Baru di Backend
      const pertemuanBaru = await presensiService.createPertemuan({
        kelasKuliahId: selectedKelas.id,
        pertemuanKe: Math.floor(Math.random() * 14) + 1, // Simulasi Angka Pertemuan
        tanggal: new Date().toISOString(),
        materi: materi,
        metode: metode,
      });

      // 2. Redirect ke Halaman Presensi QR dengan ID tersebut
      router.push(`/dosen/presensi-qr?id=${pertemuanBaru.id}`);
    } catch (error: any) {
      alert(error.message || "Gagal membuka kelas. Mungkin kelas ini sudah dibuka hari ini.");
      setIsOpening(false);
    }
  };

  return (
    <div className="flex flex-col gap-5 p-6 animate-in fade-in duration-500 pb-24 relative">
      {/* ─── Topbar & Profil Dosen ─── */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-[17px] font-medium tracking-tight text-slate-800">Jadwal Mengajar</h1>
          <p className="mt-0.5 text-[12px] text-slate-400">Daftar kelas dan alokasi waktu perkuliahan semester berjalan.</p>
        </div>
        <div className="flex items-center gap-3 bg-white border border-slate-200 rounded-full px-1.5 py-1.5 shadow-sm pr-4">
          <div className="h-8 w-8 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-[11px]">{inisial}</div>
          <div>
            <p className="text-[11px] font-bold text-slate-700 leading-none">{dosenInfo.nama}</p>
            <p className="text-[10px] text-slate-400 mt-0.5">NIDN: {dosenInfo.nidn}</p>
          </div>
        </div>
      </div>

      {/* ─── Metrics Row (Disingkat visualisasinya) ─── */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {/* ... (Metrics sama seperti sebelumnya) ... */}
        <div className="rounded-xl border border-slate-200/80 bg-white p-4 flex items-center gap-4 shadow-sm">
          <div className="h-10 w-10 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600">
            <BookOpen className="h-4 w-4" />
          </div>
          <div>
            <p className="text-[11px] font-medium text-slate-500">Beban SKS Aktif</p>
            <p className="text-[20px] font-bold text-slate-800 leading-tight">
              {isLoading ? "-" : totalSks} <span className="text-[11px] text-slate-400 font-normal">SKS / Pekan</span>
            </p>
          </div>
        </div>
        <div className="rounded-xl border border-slate-200/80 bg-white p-4 flex items-center gap-4 shadow-sm">
          <div className="h-10 w-10 rounded-lg bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600">
            <Calendar className="h-4 w-4" />
          </div>
          <div>
            <p className="text-[11px] font-medium text-slate-500">Total Sesi Kelas</p>
            <p className="text-[20px] font-bold text-slate-800 leading-tight">
              {isLoading ? "-" : totalSesi} <span className="text-[11px] text-slate-400 font-normal">Pertemuan</span>
            </p>
          </div>
        </div>
        <div className="rounded-xl border border-slate-200/80 bg-white p-4 flex items-center gap-4 shadow-sm">
          <div className="h-10 w-10 rounded-lg bg-amber-50 border border-amber-100 flex items-center justify-center text-amber-600">
            <Users className="h-4 w-4" />
          </div>
          <div>
            <p className="text-[11px] font-medium text-slate-500">Estimasi Mahasiswa</p>
            <p className="text-[20px] font-bold text-slate-800 leading-tight">
              {isLoading ? "-" : totalMahasiswa.toLocaleString("id-ID")} <span className="text-[11px] text-slate-400 font-normal">Terdaftar</span>
            </p>
          </div>
        </div>
      </div>

      {/* ─── Tabel Jadwal Mengajar ─── */}
      <div className="rounded-xl border border-slate-200/80 bg-white flex flex-col shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-100 p-4 bg-slate-50/50 rounded-t-xl">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-slate-400" />
            <h2 className="text-[13px] font-medium text-slate-800">Rincian Jadwal Tatap Muka</h2>
          </div>
        </div>

        <div className="overflow-x-auto min-h-[300px]">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-100 bg-white">
                <th className="pb-2.5 pt-3 px-4 text-[10px] font-medium text-slate-400 uppercase">Waktu & Hari</th>
                <th className="pb-2.5 pt-3 px-4 text-[10px] font-medium text-slate-400 uppercase">Mata Kuliah & SKS</th>
                <th className="pb-2.5 pt-3 px-4 text-[10px] font-medium text-slate-400 uppercase">Ruangan & Kelas</th>
                <th className="pb-2.5 pt-3 px-4 text-[10px] font-medium text-slate-400 uppercase text-center">Partisipan</th>
                <th className="pb-2.5 pt-3 px-4 text-[10px] font-medium text-slate-400 uppercase text-right">Aksi Mengajar</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {isLoading && (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-slate-400">
                    <Loader2 className="h-6 w-6 animate-spin mx-auto mb-2 text-indigo-500" />
                    Memuat jadwal dosen...
                  </td>
                </tr>
              )}
              {!isLoading && jadwal.length === 0 && (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-slate-400">
                    Belum ada jadwal mengajar yang dialokasikan untuk semester ini.
                  </td>
                </tr>
              )}

              {!isLoading &&
                jadwal.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="py-3 px-4 w-[20%]">
                      <div className="flex items-center gap-1.5 mb-1">
                        <Clock className="h-3 w-3 text-emerald-500" />
                        <span className="text-[12px] font-mono font-bold text-slate-800">
                          {item.jamMulai} - {item.jamSelesai}
                        </span>
                      </div>
                      <span className="inline-flex items-center rounded bg-slate-100 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-slate-500 ml-4.5">{item.hari}</span>
                    </td>
                    <td className="py-3 px-4 w-[30%]">
                      <p className="text-[12px] font-medium text-slate-800 leading-snug">{item.mataKuliah?.nama}</p>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-[10px] font-mono text-slate-500">{item.mataKuliah?.kode}</span>
                        <span className="text-[9px] text-slate-300">•</span>
                        <span className="text-[10px] font-medium text-indigo-600 bg-indigo-50 px-1.5 rounded">{item.mataKuliah?.sks} SKS</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 w-[20%]">
                      <div className="flex items-center gap-1.5 mb-0.5">
                        <MapPin className="h-3 w-3 text-slate-400" />
                        <p className="text-[12px] font-medium text-slate-700">{item.ruangan}</p>
                      </div>
                      <p className="text-[10px] text-slate-500 ml-4.5">
                        Grup: <span className="font-medium text-slate-700">{item.namaKelas}</span>
                      </p>
                    </td>
                    <td className="py-3 px-4 text-center w-[15%]">
                      <div className="flex flex-col items-center">
                        <div className="flex items-center gap-1">
                          <Users className="h-3 w-3 text-slate-400" />
                          <span className="text-[12px] font-mono font-bold text-slate-700">{Math.floor(item.kuota * 0.9)}</span>
                          <span className="text-[10px] text-slate-400">/ {item.kuota}</span>
                        </div>
                        <div className="w-16 h-1 bg-slate-100 rounded-full mt-1.5 overflow-hidden">
                          <div className="h-full bg-emerald-400" style={{ width: "90%" }} />
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-right w-[15%]">
                      {/* TRIGGER MEMBUKA MODAL */}
                      <button onClick={() => setSelectedKelas(item)} className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 px-3 py-1.5 text-[10px] font-medium text-white transition-colors shadow-sm">
                        <PlayCircle className="h-3.5 w-3.5" /> Buka Kelas
                      </button>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ─── MODAL BUKA KELAS ─── */}
      {selectedKelas && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between p-4 border-b border-slate-100 bg-slate-50/50">
              <h3 className="text-[14px] font-bold text-slate-800 flex items-center gap-2">
                <PlayCircle className="h-4 w-4 text-emerald-600" /> Konfirmasi Buka Kelas
              </h3>
              <button onClick={() => setSelectedKelas(null)} className="text-slate-400 hover:text-slate-600">
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleBukaKelas} className="p-5 flex flex-col gap-4">
              <div className="bg-slate-50 rounded-lg p-3 border border-slate-100 mb-2">
                <p className="text-[11px] text-slate-500 uppercase font-bold tracking-wider mb-1">Detail Kelas</p>
                <p className="text-[13px] font-medium text-slate-800">{selectedKelas.mataKuliah?.nama}</p>
                <p className="text-[11px] text-slate-500">
                  {selectedKelas.hari}, {selectedKelas.jamMulai} - Grup {selectedKelas.namaKelas}
                </p>
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-bold uppercase tracking-wider text-slate-600 flex items-center gap-1.5">
                  <AlignLeft className="h-3 w-3" /> Materi / Topik Hari Ini
                </label>
                <textarea
                  required
                  value={materi}
                  onChange={(e) => setMateri(e.target.value)}
                  placeholder="Contoh: Pengenalan struktur data Array..."
                  className="w-full text-[12px] p-3 rounded-lg border border-slate-200 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 min-h-[80px] resize-none"
                ></textarea>
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-bold uppercase tracking-wider text-slate-600">Metode Perkuliahan</label>
                <select value={metode} onChange={(e) => setMetode(e.target.value)} className="w-full text-[12px] p-2.5 rounded-lg border border-slate-200 focus:outline-none focus:border-emerald-500 bg-white">
                  <option value="OFFLINE">Tatap Muka (Offline)</option>
                  <option value="ONLINE">Daring (Online)</option>
                  <option value="HYBRID">Campuran (Hybrid)</option>
                </select>
              </div>

              <div className="flex gap-3 mt-4">
                <button type="button" onClick={() => setSelectedKelas(null)} className="flex-1 py-2.5 rounded-lg border border-slate-200 text-[12px] font-medium text-slate-600 hover:bg-slate-50">
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={isOpening}
                  className="flex-1 py-2.5 rounded-lg bg-emerald-600 text-[12px] font-medium text-white hover:bg-emerald-700 shadow-md shadow-emerald-500/20 disabled:opacity-70 flex justify-center items-center gap-2"
                >
                  {isOpening ? <Loader2 className="h-4 w-4 animate-spin" /> : "Mulai Presensi QR"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
