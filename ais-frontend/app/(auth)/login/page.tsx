"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Lock, User, ArrowRight, ShieldCheck, Building, GraduationCap, LayoutDashboard, Loader2, AlertCircle } from "lucide-react";
import { authService } from "@/services/auth.service";

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMsg("");

    try {
      const data = await authService.login({ username, password });

      // Simpan token sesi
      authService.setToken(data.access_token);

      // Routing cerdas berdasarkan Role
      if (data.user.role === "ADMIN") {
        router.push("/admin/dashboard");
      } else if (data.user.role === "DOSEN") {
        router.push("/dosen/dashboard");
      } else if (data.user.role === "MAHASISWA") {
        router.push("/mahasiswa/dashboard");
      } else {
        throw new Error("Role tidak teridentifikasi");
      }
    } catch (error: any) {
      setErrorMsg(error.message || "Terjadi kesalahan sistem. Silakan coba lagi.");
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen w-full bg-slate-50 font-sans">
      {/* ─── LEFT PANEL: Form Autentikasi ─── */}
      <div className="flex w-full flex-col justify-center px-6 py-5 lg:w-5/12 xl:px-24">
        <div className="mx-auto w-full max-w-[380px]">
          {/* Header Brand */}
          <div className="mb-8 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500 shadow-md shadow-emerald-500/20">
              <span className="text-[14px] font-bold text-white tracking-wider">IC</span>
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-bold text-slate-800 leading-none">SIMTARA</span>
              <span className="text-[11px] font-medium text-slate-500 uppercase tracking-widest mt-1">Univ. Nusantara Raya</span>
            </div>
          </div>

          <div className="mb-6">
            <h1 className="text-[22px] font-bold tracking-tight text-slate-900">Akses Portal Akademik</h1>
            <p className="mt-1.5 text-[13px] text-slate-500 leading-relaxed">Masukkan Nomor Induk (NIM/NIDN) dan kata sandi yang telah diregistrasikan oleh Biro Administrasi Akademik.</p>
          </div>

          {/* Pesan Error */}
          {errorMsg && (
            <div className="mb-5 flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-red-700 animate-in fade-in zoom-in-95 duration-300">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <p className="text-[12px] font-medium">{errorMsg}</p>
            </div>
          )}

          {/* Form Login */}
          <form onSubmit={handleLogin} className="flex flex-col gap-4">
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold uppercase tracking-wider text-slate-600">ID Pengguna</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="NIM / NIDN / Admin ID"
                  className="h-10 w-full rounded-lg border border-slate-200 bg-white pl-10 pr-4 text-[13px] text-slate-800 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 transition-all"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-[11px] font-bold uppercase tracking-wider text-slate-600">Kata Sandi</label>
                <a href="#" className="text-[11px] font-medium text-emerald-600 hover:text-emerald-700 hover:underline">
                  Lupa akses?
                </a>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="h-10 w-full rounded-lg border border-slate-200 bg-white pl-10 pr-4 text-[13px] text-slate-800 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 transition-all"
                />
              </div>
            </div>

            <div className="flex items-center mt-1">
              <input type="checkbox" id="remember" className="h-3.5 w-3.5 rounded border-slate-300 text-emerald-600 focus:ring-emerald-600 cursor-pointer" />
              <label htmlFor="remember" className="ml-2 text-[12px] text-slate-500 cursor-pointer">
                Simpan sesi login di perangkat ini
              </label>
            </div>

            <button
              type="submit"
              disabled={isLoading || !username || !password}
              className="mt-2 flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 text-[13px] font-bold text-white shadow-md shadow-emerald-500/20 transition-all hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> Mengautentikasi...
                </>
              ) : (
                <>
                  Masuk Sistem <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </form>

          {/* ─── KOTAK BANTUAN DEVELOPMENT (BISA DIHAPUS SAAT PRODUCTION) ─── */}
          <div className="mt-8 rounded-xl border border-indigo-100 bg-indigo-50/50 p-4">
            <div className="flex items-center gap-2 mb-3">
              <ShieldCheck className="h-4 w-4 text-indigo-600" />
              <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-900">Kredensial Pengujian</span>
            </div>
            <div className="flex flex-col gap-2">
              <div
                className="flex items-center justify-between text-[11px] bg-white border border-indigo-100 px-3 py-2 rounded-md cursor-pointer hover:border-indigo-300"
                onClick={() => {
                  setUsername("admin");
                  setPassword("admin123");
                }}
              >
                <span className="flex items-center gap-1.5 font-medium text-slate-700">
                  <LayoutDashboard className="h-3.5 w-3.5 text-indigo-500" /> Admin
                </span>
                <span className="font-mono text-slate-500">admin / admin123</span>
              </div>
              <div
                className="flex items-center justify-between text-[11px] bg-white border border-indigo-100 px-3 py-2 rounded-md cursor-pointer hover:border-indigo-300"
                onClick={() => {
                  setUsername("0401018001");
                  setPassword("dosen123");
                }}
              >
                <span className="flex items-center gap-1.5 font-medium text-slate-700">
                  <Building className="h-3.5 w-3.5 text-indigo-500" /> Dosen
                </span>
                <span className="font-mono text-slate-500">0401018001 / dosen123</span>
              </div>
              <div
                className="flex items-center justify-between text-[11px] bg-white border border-indigo-100 px-3 py-2 rounded-md cursor-pointer hover:border-indigo-300"
                onClick={() => {
                  setUsername("233040090");
                  setPassword("mhs123");
                }}
              >
                <span className="flex items-center gap-1.5 font-medium text-slate-700">
                  <GraduationCap className="h-3.5 w-3.5 text-indigo-500" /> Mahasiswa
                </span>
                <span className="font-mono text-slate-500">233040090 / mhs123</span>
              </div>
            </div>
          </div>

          <div className="mt-8 text-center text-[11px] text-slate-400">
            <p>&copy; 2026 Universitas Nusantara Raya.</p>
            <p>Sistem Informasi Manajemen Terpadu Akademik (SIMTARA) v3.2.0</p>
          </div>
        </div>
      </div>

      {/* ─── RIGHT PANEL: Image Visual ─── */}
      <div className="relative hidden w-7/12 lg:block overflow-hidden bg-slate-900">
        <Image
          src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=2070&auto=format&fit=crop"
          alt="Universitas Nusantara Raya Campus"
          fill
          className="object-cover opacity-60 transition-transform duration-1000 hover:scale-105"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />

        {/* Overlay Text */}
        <div className="absolute bottom-16 left-16 max-w-xl text-white">
          <div className="mb-4 inline-flex items-center rounded-full border border-emerald-500/30 bg-emerald-500/20 px-3 py-1 text-[11px] font-medium text-emerald-300 backdrop-blur-md">Pusat Data Terintegrasi</div>
          <h2 className="text-3xl font-bold leading-tight">Membangun Ekosistem Akademik Digital yang Transparan dan Responsif.</h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-300">
            Infrastruktur SIMTARA memfasilitasi seluruh proses administratif perkuliahan, penjadwalan komputasional, hingga pelaporan PDDikti dengan standar validasi data tertinggi.
          </p>
        </div>
      </div>
    </div>
  );
}
