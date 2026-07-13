"use client";

import { useState, useRef, useEffect } from "react";
import { Search, Bell, Command, ChevronDown, LogOut, User as UserIcon, Settings, ShieldCheck } from "lucide-react";
import { authService } from "@/services/auth.service";

type Role = "admin" | "dosen" | "mahasiswa";

export default function Topbar({ role = "admin" }: { role?: Role }) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Listener untuk menutup dropdown saat mengklik area di luar menu
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Eksekusi fungsi logout dari service
  const handleLogout = () => {
    authService.logout();
  };

  // Data profil dinamis menggunakan Object Mapping
  const profileData = {
    admin: { initial: "AK", name: "Admin Akademik", type: "Superuser", email: "admin@unr.ac.id" },
    dosen: { initial: "BS", name: "Prof. Dr. Budi Santoso", type: "Dosen Pengajar", email: "budi.s@unr.ac.id" },
    mahasiswa: { initial: "AD", name: "Ahmad Dzaki", type: "Mahasiswa", email: "233040090@student.unr.ac.id" },
  };

  const placeholderData = {
    admin: "Cari data mahasiswa, kelas...",
    dosen: "Cari jadwal mengajar, persetujuan KRS...",
    mahasiswa: "Cari mata kuliah, jadwal, atau tugas...",
  };

  const profile = profileData[role] || profileData.admin;
  const searchPlaceholder = placeholderData[role] || placeholderData.admin;

  return (
    <header className="h-16 sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-100 flex items-center justify-between px-8 transition-all">
      {/* ─── Bagian Kiri: Breadcrumbs ─── */}
      <div className="flex items-center gap-2 text-[13px] font-medium text-slate-500">
        <span className="hover:text-slate-900 cursor-pointer transition-colors">SIMTARA</span>
        <span className="text-slate-300">/</span>
        <span className="text-slate-900 capitalize">{role}</span>
        <span className="text-slate-300">/</span>
        <span className="text-slate-900">Dashboard</span>
      </div>

      {/* ─── Bagian Kanan: Aksi & Profil Terpadu ─── */}
      <div className="flex items-center gap-5">
        {/* Tombol Search (Command Palette Style) */}
        <button className="hidden md:flex items-center gap-3 px-3 py-1.5 rounded-lg bg-slate-50 hover:bg-slate-100 text-slate-500 text-[12px] transition-colors border border-slate-200/60 shadow-sm">
          <Search className="w-3.5 h-3.5" />
          <span>{searchPlaceholder}</span>
          <kbd className="hidden sm:flex items-center gap-1 font-sans text-[10px] bg-white border border-slate-200 px-1.5 py-0.5 rounded text-slate-400 shadow-sm ml-4">
            <Command className="w-3 h-3" /> K
          </kbd>
        </button>

        <div className="h-6 w-px bg-slate-200 hidden md:block"></div>

        {/* Ikon Notifikasi */}
        <button className="relative p-2 text-slate-400 hover:text-slate-700 transition-colors rounded-full hover:bg-slate-50">
          <Bell className="w-4 h-4" />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-red-500 ring-2 ring-white"></span>
        </button>

        {/* Dropdown Profil (High-Density SaaS Style) */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className={`flex items-center gap-3 p-1.5 pr-2 rounded-xl transition-all border outline-none ${isDropdownOpen ? "bg-slate-50 border-slate-200 shadow-inner" : "border-transparent hover:bg-slate-50 hover:border-slate-100"}`}
          >
            <div className="w-8 h-8 rounded-lg bg-slate-900 text-white flex items-center justify-center text-[11px] font-bold shadow-sm">{profile.initial}</div>
            <div className="hidden md:flex flex-col items-start text-left">
              <span className="text-[12px] font-bold text-slate-800 leading-none">{profile.name}</span>
              <span className="text-[10px] text-slate-500 mt-1">{profile.type}</span>
            </div>
            <ChevronDown className={`w-3.5 h-3.5 text-slate-400 ml-1 hidden md:block transition-transform duration-200 ${isDropdownOpen ? "rotate-180" : ""}`} />
          </button>

          {/* Menu Dropdown */}
          {isDropdownOpen && (
            <div className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.1)] border border-slate-100 py-1.5 z-100 animate-in fade-in slide-in-from-top-2 duration-200">
              {/* Header Dropdown */}
              <div className="px-4 py-3 border-b border-slate-50 flex flex-col gap-0.5">
                <span className="text-[13px] font-bold text-slate-800 truncate">{profile.name}</span>
                <span className="text-[11px] text-slate-500 truncate font-mono">{profile.email}</span>
              </div>

              {/* Grup Menu 1 */}
              <div className="p-1.5">
                <button className="w-full flex items-center gap-2.5 px-2.5 py-2 text-[12px] font-medium rounded-lg text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors">
                  <UserIcon className="w-4 h-4 text-slate-400" /> Profil Publik
                </button>
                <button className="w-full flex items-center gap-2.5 px-2.5 py-2 text-[12px] font-medium rounded-lg text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors">
                  <Settings className="w-4 h-4 text-slate-400" /> Pengaturan Akun
                </button>
                <button className="w-full flex items-center gap-2.5 px-2.5 py-2 text-[12px] font-medium rounded-lg text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors">
                  <ShieldCheck className="w-4 h-4 text-slate-400" /> Keamanan & Akses
                </button>
              </div>

              <div className="h-px w-full bg-slate-50 my-0.5"></div>

              {/* Grup Menu 2 (Logout) */}
              <div className="p-1.5">
                <button onClick={handleLogout} className="w-full flex items-center gap-2.5 px-2.5 py-2 text-[12px] font-bold rounded-lg text-red-600 hover:bg-red-50 transition-colors">
                  <LogOut className="w-4 h-4" /> Keluar Sistem
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
