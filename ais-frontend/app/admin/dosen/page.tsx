"use client";

import { useEffect, useState } from "react";
import { dosenService, Dosen } from "@/services/dosen.service";
import { programStudiService, ProgramStudi } from "@/services/program-studi.service";
import { Users, Plus, Loader2, Edit2, Trash2, Search, BookOpen } from "lucide-react";
import DosenModal from "@/components/dosen/DosenModal";
import ConfirmModal from "@/components/shared/ConfirmModal";
import Toast from "@/components/shared/Toast";
import Pagination from "@/components/shared/Pagination"; // 1. Import Pagination

export default function DosenPage() {
  const [dosen, setDosen] = useState<Dosen[]>([]);
  const [prodiList, setProdiList] = useState<ProgramStudi[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const [searchQuery, setSearchQuery] = useState("");
  const [filterProdi, setFilterProdi] = useState("ALL");

  // 2. State Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 10;

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedData, setSelectedData] = useState<Dosen | null>(null);

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const [toast, setToast] = useState<{ isVisible: boolean; message: string; type: "success" | "error" }>({
    isVisible: false,
    message: "",
    type: "success",
  });

  const showToast = (message: string, type: "success" | "error" = "success") => setToast({ isVisible: true, message, type });

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const [dosenRes, prodiRes] = await Promise.all([dosenService.getAll(), programStudiService.getAll()]);
      setDosen(dosenRes || []);
      setProdiList(prodiRes || []);
    } catch (error) {
      console.error("Gagal mengambil data:", error);
      setDosen([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // 3. Reset halaman ke 1 saat Filter berubah
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, filterProdi]);

  const handleSave = async (data: { nidn: string; namaLengkap: string; prodiId: string }, id?: string) => {
    try {
      if (id) await dosenService.update(id, data);
      else await dosenService.create(data);

      showToast(`Data dosen berhasil ${id ? "diperbarui" : "ditambahkan"}!`);
      fetchData();
    } catch (error) {
      showToast("Gagal menyimpan data. Pastikan NIDN tidak duplikat.", "error");
      throw error;
    }
  };

  const executeDelete = async () => {
    if (!itemToDelete) return;
    setIsDeleting(true);
    try {
      await dosenService.delete(itemToDelete);
      await fetchData();
      setIsDeleteModalOpen(false);
      showToast("Data dosen berhasil dihapus.");
    } catch (error) {
      showToast("Gagal menghapus data dosen karena masih terhubung dengan relasi kelas atau mahasiswa wali.", "error");
      setIsDeleteModalOpen(false);
    } finally {
      setIsDeleting(false);
      setItemToDelete(null);
    }
  };

  const filteredData = dosen.filter((item) => {
    const matchSearch = item.namaLengkap.toLowerCase().includes(searchQuery.toLowerCase()) || item.nidn.toLowerCase().includes(searchQuery.toLowerCase());
    const matchProdi = filterProdi === "ALL" || item.prodiId === filterProdi;
    return matchSearch && matchProdi;
  });

  // 4. Logika Pemotongan Data (Pagination)
  const totalPages = Math.ceil(filteredData.length / ITEMS_PER_PAGE);
  const paginatedData = filteredData.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  return (
    <div className="flex flex-col gap-5 p-6 animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-[17px] font-medium tracking-tight text-slate-800">Tenaga Pengajar (Dosen)</h1>
          <p className="mt-0.5 text-[12px] text-slate-400">Kelola direktori data dosen dan penempatan homebase program studi.</p>
        </div>
        <button
          onClick={() => {
            setSelectedData(null);
            setIsModalOpen(true);
          }}
          className="flex items-center gap-2 rounded-lg bg-emerald-600 px-3 py-2 text-[12px] font-medium text-white shadow-sm transition-colors hover:bg-emerald-700"
        >
          <Plus className="h-4 w-4" /> Tambah Dosen
        </button>
      </div>

      <div className="flex flex-col rounded-xl border border-slate-200/80 bg-white shadow-sm overflow-hidden">
        <div className="flex flex-wrap items-center justify-between border-b border-slate-100 px-4 py-3 gap-3 bg-slate-50/50">
          <div className="flex items-center gap-3 flex-wrap">
            <div className="flex items-center gap-2 rounded-md border border-slate-200 bg-white px-3 py-1.5 focus-within:border-emerald-500 focus-within:ring-1 focus-within:ring-emerald-500 transition-all">
              <Search className="h-3.5 w-3.5 text-slate-400" />
              <input
                type="text"
                placeholder="Cari NIDN atau Nama Dosen..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent text-[12px] outline-none placeholder:text-slate-400 w-64 text-slate-700"
              />
            </div>

            <div className="flex items-center gap-2 border-l border-slate-200 pl-3">
              <BookOpen className="h-3.5 w-3.5 text-slate-400" />
              <select
                value={filterProdi}
                onChange={(e) => setFilterProdi(e.target.value)}
                className="bg-white border border-slate-200 text-slate-600 text-[12px] rounded-md px-2 py-1.5 focus:outline-none focus:ring-1 focus:ring-emerald-500 cursor-pointer max-w-[200px] truncate"
              >
                <option value="ALL">Semua Program Studi</option>
                {prodiList.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.jenjang} - {p.nama}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* 5. Ganti iterasi map ke paginatedData */}
        <div className="overflow-x-auto min-h-[400px]">
          <table className="w-full text-left text-[12px]">
            <thead className="bg-slate-50 text-[11px] font-semibold uppercase tracking-wider text-slate-500 border-b border-slate-100">
              <tr>
                <th className="px-4 py-3">NIDN</th>
                <th className="px-4 py-3">Nama Lengkap</th>
                <th className="px-4 py-3">Program Studi</th>
                <th className="px-4 py-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {isLoading && (
                <tr>
                  <td colSpan={4} className="px-4 py-12 text-center">
                    <Loader2 className="h-5 w-5 animate-spin inline text-emerald-500" />
                  </td>
                </tr>
              )}
              {!isLoading && filteredData.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-4 py-12 text-center text-slate-400">
                    <Users className="h-8 w-8 mx-auto mb-3 opacity-20" />
                    Pencarian tidak ditemukan.
                  </td>
                </tr>
              )}
              {!isLoading &&
                paginatedData.map((item) => (
                  <tr key={item.id} className="transition-colors hover:bg-slate-50/50">
                    <td className="px-4 py-2.5">
                      <span className="inline-flex items-center justify-center px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 text-[11px] font-mono font-medium border border-slate-200/50">{item.nidn}</span>
                    </td>
                    <td className="px-4 py-2.5 font-medium text-slate-800">{item.namaLengkap}</td>
                    <td className="px-4 py-2.5 flex items-center gap-1.5 text-slate-500">
                      <BookOpen className="h-3.5 w-3.5 text-slate-400" />
                      {item.programStudi ? `${item.programStudi.jenjang} - ${item.programStudi.nama}` : "Tidak Diketahui"}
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

        {/* 6. Footer Pagination Dosen */}
        {!isLoading && filteredData.length > 0 && (
          <div className="flex items-center justify-between border-t border-slate-100 px-4 py-3 bg-white">
            <span className="text-[11px] text-slate-500 font-medium">
              Menampilkan {(currentPage - 1) * ITEMS_PER_PAGE + 1}-{Math.min(currentPage * ITEMS_PER_PAGE, filteredData.length)} dari {filteredData.length} data
            </span>
            <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
          </div>
        )}
      </div>

      <DosenModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onSubmit={handleSave} initialData={selectedData} prodiList={prodiList} />
      <ConfirmModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={executeDelete}
        title="Hapus Data Dosen"
        description="Apakah Anda yakin ingin menghapus dosen ini? Data kelas yang diajar oleh dosen ini akan kehilangan relasinya."
        isLoading={isDeleting}
      />
      <Toast isVisible={toast.isVisible} message={toast.message} type={toast.type} onClose={() => setToast({ ...toast, isVisible: false })} />
    </div>
  );
}
