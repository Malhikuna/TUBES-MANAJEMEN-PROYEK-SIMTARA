"use client";

import { useEffect, useState } from "react";
import { mahasiswaService, Mahasiswa } from "@/services/mahasiswa.service";
import { programStudiService, ProgramStudi } from "@/services/program-studi.service";
import { dosenService, Dosen } from "@/services/dosen.service";
import { Users, Plus, Loader2, Edit2, Trash2, Search, BookOpen, GraduationCap } from "lucide-react";
import MahasiswaModal from "@/components/mahasiswa/MahasiswaModal";
import ConfirmModal from "@/components/shared/ConfirmModal";
import Toast from "@/components/shared/Toast";
import Pagination from "@/components/shared/Pagination"; // 1. Import komponen baru

export default function MahasiswaPage() {
  const [mahasiswa, setMahasiswa] = useState<Mahasiswa[]>([]);
  const [prodiList, setProdiList] = useState<ProgramStudi[]>([]);
  const [dosenList, setDosenList] = useState<Dosen[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const [searchQuery, setSearchQuery] = useState("");
  const [filterProdi, setFilterProdi] = useState("ALL");
  const [filterStatus, setFilterStatus] = useState("ALL");

  // 2. State untuk Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 10; // Jumlah data per halaman

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedData, setSelectedData] = useState<Mahasiswa | null>(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const [toast, setToast] = useState<{ isVisible: boolean; message: string; type: "success" | "error" }>({ isVisible: false, message: "", type: "success" });
  const showToast = (message: string, type: "success" | "error" = "success") => setToast({ isVisible: true, message, type });

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const [mhsRes, prodiRes, dosenRes] = await Promise.all([mahasiswaService.getAll(), programStudiService.getAll(), dosenService.getAll()]);
      setMahasiswa(mhsRes || []);
      setProdiList(prodiRes || []);
      setDosenList(dosenRes || []);
    } catch (error) {
      console.error("Gagal mengambil data:", error);
      setMahasiswa([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // 3. Reset ke halaman 1 setiap kali user mengetik/mengganti filter
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, filterProdi, filterStatus]);

  const handleSave = async (data: any, id?: string) => {
    try {
      if (id) await mahasiswaService.update(id, data);
      else await mahasiswaService.create(data);
      showToast(`Data mahasiswa berhasil ${id ? "diperbarui" : "ditambahkan"}!`);
      fetchData();
    } catch (error) {
      showToast("Gagal menyimpan data. Pastikan NIM tidak duplikat.", "error");
      throw error;
    }
  };

  const executeDelete = async () => {
    if (!itemToDelete) return;
    setIsDeleting(true);
    try {
      await mahasiswaService.delete(itemToDelete);
      await fetchData();
      setIsDeleteModalOpen(false);
      showToast("Data mahasiswa berhasil dihapus.");
    } catch (error) {
      showToast("Gagal menghapus data.", "error");
      setIsDeleteModalOpen(false);
    } finally {
      setIsDeleting(false);
      setItemToDelete(null);
    }
  };

  // 4. Logika Filter
  const filteredData = mahasiswa.filter((item) => {
    const matchSearch = item.namaLengkap.toLowerCase().includes(searchQuery.toLowerCase()) || item.nim.toLowerCase().includes(searchQuery.toLowerCase());
    const matchProdi = filterProdi === "ALL" || item.prodiId === filterProdi;
    const matchStatus = filterStatus === "ALL" || item.status === filterStatus;
    return matchSearch && matchProdi && matchStatus;
  });

  // 5. Logika Pemotongan (Slicing) untuk Pagination
  const totalPages = Math.ceil(filteredData.length / ITEMS_PER_PAGE);
  const paginatedData = filteredData.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  const StatusBadge = ({ status }: { status: string }) => {
    const statusConfig: Record<string, { bg: string; text: string; label: string }> = {
      AKTIF: { bg: "bg-emerald-50 border-emerald-200", text: "text-emerald-700", label: "Aktif" },
      CUTI: { bg: "bg-amber-50 border-amber-200", text: "text-amber-700", label: "Cuti" },
      LULUS: { bg: "bg-blue-50 border-blue-200", text: "text-blue-700", label: "Lulus" },
      DROP_OUT: { bg: "bg-red-50 border-red-200", text: "text-red-700", label: "Drop Out" },
      MUTASI: { bg: "bg-slate-50 border-slate-300", text: "text-slate-600", label: "Mutasi" },
    };
    const conf = statusConfig[status] || statusConfig.AKTIF;
    return <span className={`inline-flex px-2 py-0.5 rounded-md text-[10px] font-bold border ${conf.bg} ${conf.text}`}>{conf.label}</span>;
  };

  return (
    <div className="flex flex-col gap-5 p-6 animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-[17px] font-medium tracking-tight text-slate-800">Direktori Mahasiswa</h1>
          <p className="mt-0.5 text-[12px] text-slate-400">Kelola data seluruh mahasiswa, status akademik, dan dosen wali.</p>
        </div>
        <button
          onClick={() => {
            setSelectedData(null);
            setIsModalOpen(true);
          }}
          className="flex items-center gap-2 rounded-lg bg-emerald-600 px-3 py-2 text-[12px] font-medium text-white shadow-sm transition-colors hover:bg-emerald-700"
        >
          <Plus className="h-4 w-4" /> Tambah Mahasiswa
        </button>
      </div>

      <div className="flex flex-col rounded-xl border border-slate-200/80 bg-white shadow-sm overflow-hidden">
        {/* Toolbar */}
        <div className="flex flex-wrap items-center justify-between border-b border-slate-100 px-4 py-3 gap-3 bg-slate-50/50">
          <div className="flex items-center gap-3 flex-wrap">
            <div className="flex items-center gap-2 rounded-md border border-slate-200 bg-white px-3 py-1.5 focus-within:border-emerald-500 focus-within:ring-1 focus-within:ring-emerald-500 transition-all">
              <Search className="h-3.5 w-3.5 text-slate-400" />
              <input type="text" placeholder="Cari NIM atau Nama..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="bg-transparent text-[12px] outline-none placeholder:text-slate-400 w-52 text-slate-700" />
            </div>
            <div className="flex items-center gap-2 border-l border-slate-200 pl-3">
              <BookOpen className="h-3.5 w-3.5 text-slate-400" />
              <select
                value={filterProdi}
                onChange={(e) => setFilterProdi(e.target.value)}
                className="bg-white border border-slate-200 text-slate-600 text-[12px] rounded-md px-2 py-1.5 focus:outline-none focus:ring-1 focus:ring-emerald-500 cursor-pointer max-w-[160px] truncate"
              >
                <option value="ALL">Semua Prodi</option>
                {prodiList.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.nama}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex items-center gap-2 border-l border-slate-200 pl-3">
              <GraduationCap className="h-3.5 w-3.5 text-slate-400" />
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="bg-white border border-slate-200 text-slate-600 text-[12px] rounded-md px-2 py-1.5 focus:outline-none focus:ring-1 focus:ring-emerald-500 cursor-pointer"
              >
                <option value="ALL">Semua Status</option>
                <option value="AKTIF">Aktif</option>
                <option value="CUTI">Cuti</option>
                <option value="LULUS">Lulus</option>
                <option value="DROP_OUT">Drop Out</option>
                <option value="MUTASI">Mutasi</option>
              </select>
            </div>
          </div>
        </div>

        {/* Table Content */}
        <div className="overflow-x-auto min-h-[400px]">
          <table className="w-full text-left text-[12px]">
            <thead className="bg-slate-50 text-[11px] font-semibold uppercase tracking-wider text-slate-500 border-b border-slate-100">
              <tr>
                <th className="px-4 py-3">Profil Mahasiswa</th>
                <th className="px-4 py-3">Program Studi</th>
                <th className="px-4 py-3">Dosen Wali</th>
                <th className="px-4 py-3 text-center">Status</th>
                <th className="px-4 py-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {isLoading && (
                <tr>
                  <td colSpan={5} className="px-4 py-12 text-center">
                    <Loader2 className="h-5 w-5 animate-spin inline text-emerald-500" />
                  </td>
                </tr>
              )}
              {!isLoading && filteredData.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-12 text-center text-slate-400">
                    <GraduationCap className="h-8 w-8 mx-auto mb-3 opacity-20" />
                    Pencarian tidak ditemukan.
                  </td>
                </tr>
              )}
              {/* 6. Menggunakan paginatedData, bukan filteredData */}
              {!isLoading &&
                paginatedData.map((item) => (
                  <tr key={item.id} className="transition-colors hover:bg-slate-50/50">
                    <td className="px-4 py-2.5">
                      <div className="flex flex-col">
                        <span className="font-bold text-slate-800">{item.namaLengkap}</span>
                        <div className="flex items-center gap-2 mt-0.5">
                          <span className="font-mono text-[10px] text-slate-500">{item.nim}</span>
                          <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                          <span className="text-[10px] text-slate-500">Angkatan {item.angkatan}</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-2.5 text-slate-600">{item.programStudi ? `${item.programStudi.jenjang} - ${item.programStudi.nama}` : "Tidak Diketahui"}</td>
                    <td className="px-4 py-2.5 text-slate-600">{item.dosenWali ? item.dosenWali.namaLengkap : <span className="text-slate-400 italic">Belum Ditentukan</span>}</td>
                    <td className="px-4 py-2.5 text-center">
                      <StatusBadge status={item.status} />
                    </td>
                    <td className="px-4 py-2.5 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => {
                            setSelectedData(item);
                            setIsModalOpen(true);
                          }}
                          className="rounded p-1.5 text-slate-400 hover:bg-slate-100 hover:text-blue-600"
                        >
                          <Edit2 className="h-3.5 w-3.5" />
                        </button>
                        <button
                          onClick={() => {
                            setItemToDelete(item.id);
                            setIsDeleteModalOpen(true);
                          }}
                          className="rounded p-1.5 text-slate-400 hover:bg-slate-100 hover:text-red-600"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>

        {/* 7. Footer Tabel: Informasi Data & Komponen Pagination */}
        {!isLoading && filteredData.length > 0 && (
          <div className="flex items-center justify-between border-t border-slate-100 px-4 py-3 bg-white">
            <span className="text-[11px] text-slate-500 font-medium">
              Menampilkan {(currentPage - 1) * ITEMS_PER_PAGE + 1}-{Math.min(currentPage * ITEMS_PER_PAGE, filteredData.length)} dari {filteredData.length} data
            </span>
            <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
          </div>
        )}
      </div>

      <MahasiswaModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onSubmit={handleSave} initialData={selectedData} prodiList={prodiList} dosenList={dosenList} />
      <ConfirmModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={executeDelete}
        title="Hapus Data Mahasiswa"
        description="Apakah Anda yakin ingin menghapus mahasiswa ini? Tindakan ini tidak bisa dibatalkan."
        isLoading={isDeleting}
      />
      <Toast isVisible={toast.isVisible} message={toast.message} type={toast.type} onClose={() => setToast({ ...toast, isVisible: false })} />
    </div>
  );
}
