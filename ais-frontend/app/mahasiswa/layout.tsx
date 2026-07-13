// app/(mahasiswa)/layout.tsx
import Sidebar from "../../components/Sidebar";
import Topbar from "../../components/Topbar"; // Komponen ini yang tadi ketinggalan

export default function MahasiswaLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen bg-slate-50">
      <Sidebar role="mahasiswa" />

      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Tambahkan prop role="mahasiswa" di bawah ini */}
        <Topbar role="mahasiswa" />

        <main className="flex-1 overflow-y-auto p-8">
          <div className="max-w-5xl mx-auto">{children}</div>
        </main>
      </div>
    </div>
  );
}
