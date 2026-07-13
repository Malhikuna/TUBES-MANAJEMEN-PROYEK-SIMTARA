"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { QrCode, Users, Clock, ShieldCheck, RefreshCw, ScanLine, MapPin, CheckCircle2, ArrowLeft, PowerOff, Copy } from "lucide-react";
import { presensiService } from "@/services/presensi.service";

function PresensiContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  // Tangkap ID dari URL, atau fallback ke sessionStorage jika dosen baru saja me-refresh halaman
  const urlId = searchParams.get("id");
  const [pertemuanId, setPertemuanId] = useState<string | null>(null);

  const [timeLeft, setTimeLeft] = useState(15);
  const [sesiData, setSesiData] = useState<any>(null);
  const [liveLog, setLiveLog] = useState<any[]>([]);
  const [qrToken, setQrToken] = useState("MEMUAT_TOKEN...");
  const [qrImage, setQrImage] = useState<string | null>(null);
  const [isClosing, setIsClosing] = useState(false);

  // LOGIKA "MENGINGAT" SESI AKTIF
  useEffect(() => {
    if (urlId) {
      setPertemuanId(urlId);
      sessionStorage.setItem("active_sesi_id", urlId); // Simpan ID
    } else {
      const savedId = sessionStorage.getItem("active_sesi_id");
      if (savedId) setPertemuanId(savedId); // Gunakan ID yang tersimpan
    }
  }, [urlId]);

  // 1. Fetch Detail Sesi
  useEffect(() => {
    if (!pertemuanId) return;
    const fetchSesi = async () => {
      try {
        const data = await presensiService.getSesiAktif(pertemuanId);
        setSesiData(data);
      } catch (e) {
        // Jika data tidak ditemukan (misal sudah dihapus), bersihkan memori
        sessionStorage.removeItem("active_sesi_id");
        setPertemuanId(null);
      }
    };
    fetchSesi();
  }, [pertemuanId]);

  // 2. Interval Fetch Live Log
  useEffect(() => {
    if (!pertemuanId) return;
    const fetchLog = async () => {
      try {
        const data = await presensiService.getLiveLog(pertemuanId);
        setLiveLog(data);
      } catch (e) {}
    };

    fetchLog();
    const interval = setInterval(fetchLog, 3000);
    return () => clearInterval(interval);
  }, [pertemuanId]);

  // 3. Interval Hitung Mundur & Refresh QR Token
  useEffect(() => {
    if (!pertemuanId) return;
    const refreshToken = async () => {
      try {
        const resToken = await presensiService.getDynamicQrToken(pertemuanId);
        setQrToken(resToken.token);

        const resQr = await presensiService.generateQrCode(pertemuanId);
        setQrImage(resQr.qrImage);

        setTimeLeft(15);
      } catch (e) {}
    };

    refreshToken();
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          refreshToken();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [pertemuanId]);

  // ─── FUNGSI TUTUP KELAS ───
  const handleTutupKelas = async () => {
    if (!pertemuanId) return;
    if (!confirm("Akhiri sesi kelas ini? Sistem akan mencatat siapa saja yang alpa dan membersihkan sesi aktif.")) return;

    setIsClosing(true);
    try {
      // 1. Hapus dari database (Atau ubah statusnya menjadi SELESAI jika kamu mau menyimpan record)
      // Untuk kebutuhan simulasi ini, kita hapus agar tidak dobel.
      await presensiService.tutupSesi(pertemuanId);

      // 2. Bersihkan memori lokal
      sessionStorage.removeItem("active_sesi_id");

      // 3. Pindah halaman
      alert("Kelas berhasil ditutup.");
      router.push("/dosen/jadwal");
    } catch (error) {
      alert("Gagal menutup kelas.");
    } finally {
      setIsClosing(false);
    }
  };

  // ─── FUNGSI COPY ID ───
  const copyToClipboard = () => {
    if (pertemuanId) {
      navigator.clipboard.writeText(pertemuanId);
      alert("ID Pertemuan berhasil disalin! Silakan paste di halaman mahasiswa.");
    }
  };

  // ─── TAMPILAN JIKA TIDAK ADA ID DI URL / MEMORI ───
  if (!pertemuanId) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center gap-4 animate-in fade-in zoom-in-95 duration-500">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-slate-50 border-8 border-slate-100/50 mb-2 shadow-inner">
          <ScanLine className="h-8 w-8 text-slate-400" />
        </div>
        <div className="text-center mb-2">
          <h2 className="text-[20px] font-bold text-slate-800 tracking-tight">Tidak Ada Sesi Aktif</h2>
          <p className="text-[13px] text-slate-500 mt-1 max-w-md leading-relaxed">Anda belum membuka kelas atau sesi sebelumnya telah diakhiri.</p>
        </div>
        <button
          onClick={() => router.push("/dosen/jadwal")}
          className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-[13px] font-bold text-white hover:bg-indigo-700 transition-all shadow-md shadow-indigo-500/20"
        >
          <ArrowLeft className="h-4 w-4" /> Kembali ke Jadwal Mengajar
        </button>
      </div>
    );
  }

  // ─── LOADING STATE ───
  if (!sesiData)
    return (
      <div className="p-10 flex flex-col items-center justify-center min-h-[50vh] text-emerald-600">
        <RefreshCw className="h-8 w-8 animate-spin mb-4" /> Mengenkripsi sesi kehadiran...
      </div>
    );

  const scannedCount = liveLog.length;
  const maxKuota = sesiData?.kuotaMax || 40;

  return (
    <div className="flex flex-col gap-5 p-6 animate-in fade-in duration-500 pb-12 relative">
      {/* ─── Compact Header ─── */}
      <div className="rounded-xl bg-slate-900 p-5 shadow-lg flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-full bg-gradient-to-l from-emerald-500/20 to-transparent pointer-events-none" />

        <div className="relative z-10 flex flex-col gap-1.5 w-full lg:w-auto">
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] font-bold tracking-wider uppercase bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span> Sesi Aktif
            </span>
            <span className="text-[11px] text-slate-400 font-medium flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" /> {sesiData?.kelasKuliah?.jamMulai || "08:00"} - {sesiData?.kelasKuliah?.jamSelesai || "10:30"} WIB
            </span>
          </div>
          <h1 className="text-[20px] font-bold text-white tracking-tight">
            {sesiData?.kelasKuliah?.mataKuliah?.kode || "MKS-001"}: {sesiData?.kelasKuliah?.mataKuliah?.nama || "Mode Simulasi Kelas"}
          </h1>
          <p className="text-[11px] text-slate-400 flex items-center gap-3">
            <span className="flex items-center gap-1">
              <Users className="w-3.5 h-3.5" /> Grup {sesiData?.kelasKuliah?.namaKelas || "A"}
            </span>
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5" /> {sesiData?.kelasKuliah?.ruangan || "Studio Demo"}
            </span>
          </p>
        </div>

        {/* Action Group dalam Header */}
        <div className="relative z-10 flex flex-col sm:flex-row items-center gap-4 w-full lg:w-auto">
          <div className="bg-slate-800/50 border border-slate-700 px-6 py-3 rounded-xl flex flex-col w-full sm:w-auto min-w-[180px]">
            <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold mb-0.5">Kehadiran</p>
            <div className="flex items-baseline gap-1">
              <span className="text-[28px] font-medium text-white leading-none">{scannedCount}</span>
              <span className="text-[12px] font-medium text-slate-500">/ {maxKuota} Mhs</span>
            </div>
            <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden mt-2">
              <div className="bg-emerald-500 h-full transition-all duration-300" style={{ width: `${(scannedCount / maxKuota) * 100}%` }}></div>
            </div>
          </div>

          <button
            onClick={handleTutupKelas}
            disabled={isClosing}
            className="flex items-center justify-center gap-2 bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white border border-red-500/30 px-5 py-4 rounded-xl text-[12px] font-bold transition-all disabled:opacity-50 w-full sm:w-auto h-full"
          >
            {isClosing ? <RefreshCw className="w-4 h-4 animate-spin" /> : <PowerOff className="w-4 h-4" />}
            {isClosing ? "Menutup..." : "Akhiri Kelas"}
          </button>
        </div>
      </div>

      {/* ─── Split Layout (QR & LOG) ─── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Kolom Kiri: Generator QR (Lebar 1/3) */}
        <div className="rounded-xl border border-slate-200/80 bg-white p-6 shadow-sm flex flex-col items-center justify-center min-h-[450px]">
          <div className="text-center mb-6">
            <h2 className="text-[14px] font-bold text-slate-800">Pemindai Kehadiran</h2>
            <p className="text-[11px] text-slate-500 mt-1">Arahkan aplikasi ICMS Mobile mahasiswa ke QR berikut.</p>
          </div>

          <div className="relative bg-white p-4 rounded-xl shadow-sm border border-slate-200 w-56 h-56 flex items-center justify-center overflow-hidden group">
            {/* Sudut Frame */}
            <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-slate-900 rounded-tl-lg m-2"></div>
            <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-slate-900 rounded-tr-lg m-2"></div>
            <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-slate-900 rounded-bl-lg m-2"></div>
            <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-slate-900 rounded-br-lg m-2"></div>

            <div className={`transition-all duration-300 w-40 h-40 flex flex-col items-center justify-center ${timeLeft === 0 ? "opacity-0 scale-95" : "opacity-100 scale-100"}`}>
              {qrImage ? <img src={qrImage} alt="QR Absensi" className="w-full h-full object-contain mix-blend-multiply" /> : <QrCode className="w-full h-full text-slate-200" strokeWidth={1} />}
              <p className="text-[6px] text-slate-300 font-mono absolute bottom-0 opacity-50">{qrToken}</p>
            </div>

            {timeLeft === 0 && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/95 backdrop-blur-sm">
                <RefreshCw className="w-6 h-6 text-slate-800 animate-spin mb-2" />
                <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">Segarkan Kunci...</span>
              </div>
            )}
          </div>

          <div className="mt-8 flex flex-col items-center gap-2 w-full">
            <div className="flex items-center justify-between w-full px-4 py-2.5 bg-slate-50 rounded-lg border border-slate-100">
              <span className="text-[11px] text-slate-600 font-medium flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" /> Dynamic Encrypted
              </span>
              <div className="flex items-center gap-1.5 text-[11px] font-mono font-bold text-slate-700">
                <RefreshCw className={`w-3 h-3 ${timeLeft < 5 ? "text-red-500 animate-spin" : "text-slate-400"}`} /> 00:{timeLeft.toString().padStart(2, "0")}
              </div>
            </div>

            {/* KOTAK ID PERTEMUAN (UNTUK SIMULASI MAHASISWA) */}
            <div 
              onClick={copyToClipboard}
              className="w-full mt-2 bg-indigo-50 hover:bg-indigo-100 transition-colors border border-indigo-100 rounded-lg p-3 cursor-pointer group"
              title="Klik untuk menyalin"
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] text-indigo-500 font-bold uppercase tracking-wider">ID Pertemuan (Simulasi)</span>
                <Copy className="w-3 h-3 text-indigo-400 group-hover:text-indigo-600" />
              </div>
              <p className="text-[11px] font-mono font-bold text-indigo-700 truncate">{pertemuanId}</p>
            </div>
          </div>
        </div>

        {/* Kolom Kanan: Live Feed Log (Lebar 2/3) */}
        <div className="lg:col-span-2 rounded-xl border border-slate-200/80 bg-white shadow-sm flex flex-col overflow-hidden h-[450px]">
          <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
            <div className="flex items-center gap-2">
              <ScanLine className="w-4 h-4 text-slate-400" />
              <h2 className="text-[13px] font-medium text-slate-800">Live Server Log: Verifikasi Perangkat</h2>
            </div>
            <span className="text-[10px] text-slate-400 font-mono bg-white px-2 py-0.5 border border-slate-200 rounded">Auto-sync: ON</span>
          </div>

          <div className="p-0 flex-1 overflow-y-auto custom-scrollbar bg-white relative">
            <table className="w-full text-left relative z-10">
              <thead className="sticky top-0 bg-white/95 backdrop-blur-sm border-b border-slate-100">
                <tr>
                  <th className="py-2 px-4 text-[10px] font-medium text-slate-400 uppercase w-12 text-center">#</th>
                  <th className="py-2 px-4 text-[10px] font-medium text-slate-400 uppercase">Waktu Scan</th>
                  <th className="py-2 px-4 text-[10px] font-medium text-slate-400 uppercase">Identitas Mahasiswa</th>
                  <th className="py-2 px-4 text-[10px] font-medium text-slate-400 uppercase text-right">Status Konfirmasi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {liveLog.map((log, idx) => (
                  <tr key={log.id} className="hover:bg-slate-50 transition-colors animate-in fade-in slide-in-from-top-2 duration-300">
                    <td className="py-2.5 px-4 text-[11px] text-slate-400 text-center font-mono">{scannedCount - idx}</td>
                    <td className="py-2.5 px-4">
                      <span className="text-[11px] font-mono text-slate-600 bg-slate-100 px-1.5 py-0.5 rounded">{new Date(log.waktuAbsen).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit", second: "2-digit" })}</span>
                    </td>
                    <td className="py-2.5 px-4">
                      <p className="text-[12px] font-medium text-slate-800 leading-none mb-0.5">{log.mahasiswa?.namaLengkap}</p>
                      <p className="text-[10px] font-mono text-slate-500">{log.mahasiswa?.nim}</p>
                    </td>
                    <td className="py-2.5 px-4 text-right">
                      <span className="inline-flex items-center gap-1 rounded bg-emerald-50 px-1.5 py-0.5 text-[9px] font-bold text-emerald-600 border border-emerald-100 uppercase tracking-wider">
                        <CheckCircle2 className="w-3 h-3" /> Valid
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {scannedCount === 0 && (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-400 space-y-3 bg-white z-0">
                <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center border border-slate-100">
                  <ScanLine className="w-5 h-5 text-slate-300" />
                </div>
                <p className="text-[11px] font-medium">Menunggu pindaian dari mahasiswa...</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// WAJIB KARENA MENGGUNAKAN useSearchParams() di Next.js 13+ App Router
export default function LivePresensiAdminPage() {
  return (
    <Suspense fallback={<div className="p-10 text-center text-slate-500">Memuat komponen presensi...</div>}>
      <PresensiContent />
    </Suspense>
  );
}