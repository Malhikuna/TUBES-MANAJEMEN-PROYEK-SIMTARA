// app/(dashboard)/layout.tsx
import Sidebar from "../../components/Sidebar";
import Topbar from "../../components/Topbar"; // Import Topbar baru

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />

      <div className="flex-1 flex flex-col">
        {/* Ganti header lama dengan komponen Topbar ini */}
        <Topbar />

        <main className="flex-1 p-8">
          <div className="max-w-7xl mx-auto">{children}</div>
        </main>
      </div>
    </div>
  );
}
