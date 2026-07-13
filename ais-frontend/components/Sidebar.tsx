"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, BookCheck, BookOpen, Cpu, QrCode, Calculator, FileText, AlertTriangle, Database, Calendar, GraduationCap, ScanLine, Users, Building } from "lucide-react";

// Update tipe role menjadi 3
type Role = "admin" | "dosen" | "mahasiswa";
type NavItem = { name: string; icon: React.ElementType; href: string; badge?: string };
type NavSection = { label: string; items: NavItem[] };

const getNavSections = (role: Role): NavSection[] => {
  // ==========================================
  // MENU MAHASISWA
  // ==========================================
  if (role === "mahasiswa") {
    return [
      {
        label: "Utama",
        items: [{ name: "Dashboard", icon: LayoutDashboard, href: "/mahasiswa/dashboard" }],
      },
      {
        label: "Akademik",
        items: [
          { name: "Jadwal Kuliah", icon: Calendar, href: "/mahasiswa/jadwal" },
          { name: "KRS Online", icon: BookCheck, href: "/mahasiswa/krs" },
          { name: "Presensi", icon: ScanLine, href: "/mahasiswa/presensi" },
          { name: "Nilai & Transkrip", icon: FileText, href: "/mahasiswa/nilai" },
          { name: "Tugas Akhir", icon: GraduationCap, href: "/mahasiswa/tugas-akhir" },
        ],
      },
    ];
  }

  // ==========================================
  // MENU DOSEN
  // ==========================================
  if (role === "dosen") {
    return [
      {
        label: "Utama",
        items: [
          { name: "Dashboard", icon: LayoutDashboard, href: "/dosen/dashboard" },
          { name: "Approval KRS", icon: BookCheck, href: "/dosen/approval-krs" },
        ],
      },
      {
        label: "Akademik",
        items: [
          { name: "Jadwal Mengajar", icon: Calendar, href: "/dosen/jadwal" },
          { name: "Presensi QR", icon: QrCode, href: "/dosen/presensi-qr" },
          { name: "Kalkulator Nilai", icon: Calculator, href: "/dosen/nilai" },
          { name: "Tugas Akhir", icon: FileText, href: "/dosen/tugas-akhir" },
        ],
      },
    ];
  }

  // ==========================================
  // MENU ADMIN AKADEMIK
  // ==========================================
  return [
    {
      label: "Utama",
      items: [
        { name: "Dashboard", icon: LayoutDashboard, href: "/admin/dashboard" },
        { name: "Kurikulum & SKS", icon: BookOpen, href: "/admin/kurikulum" },
        { name: "Tahun Akademik", icon: Calendar, href: "/admin/tahun-akademik" },
      ],
    },
    {
      label: "Master Data",
      items: [
        { name: "Data Dosen", icon: Users, href: "/admin/dosen" },
        { name: "Data Mahasiswa", icon: Users, href: "/admin/mahasiswa" },
        { name: "Fakultas", icon: Building, href: "/admin/fakultas" },
        { name: "Program Studi", icon: BookOpen, href: "/admin/program-studi" },
      ],
    },
    {
      label: "Sistem & Operasional",
      items: [
        { name: "Penjadwalan Kelas", icon: Cpu, href: "/admin/penjadwalan" },
        { name: "EWS", icon: AlertTriangle, href: "/admin/ews" },
        { name: "PDDikti", icon: Database, href: "/admin/pddikti" },
      ],
    },
  ];
};

export default function Sidebar({ role = "admin" }: { role?: Role }) {
  const pathname = usePathname();
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const sections = getNavSections(role);

  return (
    <aside className="sticky top-0 flex h-screen w-[220px] shrink-0 flex-col border-r border-slate-100 bg-white">
      {/* Logo Area */}
      <div className="flex items-center gap-3 px-5 py-6">
        <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-500 shadow-sm">
          <span className="text-[12px] font-bold text-white">IC</span>
        </div>
        <div className="flex flex-col">
          <span className="text-sm font-bold text-slate-800">SIMTARA</span>
          <span className="text-[10px] text-slate-400 font-medium">Univ. Nusantara Raya</span>
        </div>
      </div>

      {/* Navigasi Dinamis */}
      <nav className="flex-1 overflow-y-auto px-3 py-2 space-y-6 custom-scrollbar">
        {sections.map((section) => (
          <div key={section.label}>
            <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">{section.label}</p>
            <div className="space-y-0.5">
              {section.items.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all ${active ? "bg-slate-100 text-slate-900" : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"}`}
                  >
                    <Icon className={`h-4 w-4 ${active ? "text-emerald-600" : "text-slate-400"}`} strokeWidth={2} />
                    {item.name}
                    {item.badge && <span className="ml-auto text-[10px] font-bold bg-emerald-100 text-emerald-700 px-1.5 py-0.5 rounded-md">{item.badge}</span>}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>
    </aside>
  );
}
