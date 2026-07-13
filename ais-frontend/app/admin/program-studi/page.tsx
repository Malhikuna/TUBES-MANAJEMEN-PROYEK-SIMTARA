"use client";

import { useEffect, useState } from "react";
import { programStudiService, ProgramStudi } from "@/services/program-studi.service";
import { fakultasService, Fakultas } from "@/services/fakultas.service";
import { BookOpen, Plus, Loader2, Edit2, Trash2, Search, Building, Filter } from "lucide-react";
import ProgramStudiModal from "@/components/program-studi/ProgramStudiModal";
import ConfirmModal from "@/components/shared/ConfirmModal";
import Toast from "@/components/shared/Toast";

export default function ProgramStudiPage() {
  const [prodi, setProdi] = useState<ProgramStudi[]>([]);
  const [fakultasList, setFakultasList] = useState<Fakultas[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // State untuk Filter & Pencarian
  const [searchQuery, setSearchQuery] = useState("");
  const [filterFakultas, setFilterFakultas] = useState("ALL");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedData, setSelectedData] = useState<ProgramStudi | null>(null);

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const [toast, setToast] = useState<{ isVisible: boolean; message: string; type: "success" | "error" }>({ isVisible: false, message: "", type: "success" });

  const showToast = (message: string, type: "success" | "error" = "success") => setToast({ isVisible: true, message, type });

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const [prodiRes, fakultasRes] = await Promise.all([programStudiService.getAll(), fakultasService.getAll()]);
      setProdi(prodiRes || []);
      setFakultasList(fakultasRes || []);
    } catch (error) {
      console.error("Gagal mengambil data:", error);
      setProdi([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSave = async (data: Omit<ProgramStudi, "id" | "fakultas">, id?: string) => {
    try {
      if (id) await programStudiService.update(id, data);
      else await programStudiService.create(data);
      showToast(`Data program studi berhasil ${id ? "diperbarui" : "ditambahkan"}!`);
      fetchData();
    } catch (error) {
      showToast("Gagal menyimpan data. Silakan coba lagi.", "error");
      throw error;
    }
  };

  const executeDelete = async () => {
    if (!itemToDelete) return;
    setIsDeleting(true);
    try {
      await programStudiService.delete(itemToDelete);
      await fetchData();
      setIsDeleteModalOpen(false);
      showToast("Data program studi berhasil dihapus.");
    } catch (error) {
      showToast("Gagal menghapus data. Pastikan tidak ada mahasiswa terhubung.", "error");
      setIsDeleteModalOpen(false);
    } finally {
      setIsDeleting(false);
      setItemToDelete(null);
    }
  };

  // LOGIKA FILTER GANDA (Pencarian Teks + Dropdown Fakultas)
  const filteredData = prodi.filter((item) => {
    const matchSearch = item.nama.toLowerCase().includes(searchQuery.toLowerCase()) || item.kode.toLowerCase().includes(searchQuery.toLowerCase());
    const matchFakultas = filterFakultas === "ALL" || item.fakultasId === filterFakultas;

    return matchSearch && matchFakultas;
  });

  return (
    <div className="flex flex-col gap-5 p-6 animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-[17px] font-medium tracking-tight text-slate-800">Program Studi</h1>
          <p className="mt-0.5 text-[12px] text-slate-400">Kelola data program studi dan relasinya dengan fakultas.</p>
        </div>
        <button
          onClick={() => {
            setSelectedData(null);
            setIsModalOpen(true);
          }}
          className="flex items-center gap-2 rounded-lg bg-emerald-600 px-3 py-2 text-[12px] font-medium text-white shadow-sm transition-colors hover:bg-emerald-700"
        >
          <Plus className="h-4 w-4" /> Tambah Prodi
        </button>
      </div>

      <div className="flex flex-col rounded-xl border border-slate-200/80 bg-white shadow-sm overflow-hidden">
        {/* TOOLBAR DENGAN FILTER DROPDOWN */}
        <div className="flex flex-wrap items-center justify-between border-b border-slate-100 px-4 py-3 gap-3">
          <div className="flex items-center gap-3">
            {/* Input Pencarian */}
            <div className="flex items-center gap-2 rounded-md border border-slate-200 bg-slate-50 px-3 py-1.5 focus-within:border-emerald-500 focus-within:bg-white focus-within:ring-1 focus-within:ring-emerald-500 transition-all">
              <Search className="h-3.5 w-3.5 text-slate-400" />
              <input
                type="text"
                placeholder="Cari kode atau nama prodi..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent text-[12px] outline-none placeholder:text-slate-400 w-56 text-slate-700"
              />
            </div>

            {/* Dropdown Filter Fakultas */}
            <div className="flex items-center gap-2 border-l border-slate-200 pl-3">
              <Filter className="h-3.5 w-3.5 text-slate-400" />
              <select
                value={filterFakultas}
                onChange={(e) => setFilterFakultas(e.target.value)}
                className="bg-slate-50 border border-slate-200 text-slate-600 text-[12px] rounded-md px-2 py-1.5 focus:outline-none focus:ring-1 focus:ring-emerald-500 cursor-pointer"
              >
                <option value="ALL">Semua Fakultas</option>
                {fakultasList.map((fak) => (
                  <option key={fak.id} value={fak.id}>
                    {fak.nama}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="text-[11px] font-medium text-slate-400">Total: {filteredData.length} data</div>
        </div>

        <div className="overflow-x-auto">
          {/* ... (Sisa tabel sama persis seperti sebelumnya) ... */}
          <table className="w-full text-left text-[12px]">
            <thead className="bg-slate-50 text-[11px] font-semibold uppercase tracking-wider text-slate-500 border-b border-slate-100">
              <tr>
                <th className="px-4 py-3">Kode</th>
                <th className="px-4 py-3">Program Studi</th>
                <th className="px-4 py-3">Induk Fakultas</th>
                <th className="px-4 py-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {isLoading && (
                <tr>
                  <td colSpan={4} className="px-4 py-8 text-center">
                    <Loader2 className="h-5 w-5 animate-spin inline text-slate-400" />
                  </td>
                </tr>
              )}
              {!isLoading && filteredData.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-4 py-12 text-center text-slate-400">
                    <BookOpen className="h-6 w-6 mx-auto mb-2 opacity-30" />
                    Tidak ada program studi yang sesuai filter.
                  </td>
                </tr>
              )}
              {!isLoading &&
                filteredData.map((item) => (
                  <tr key={item.id} className="transition-colors hover:bg-slate-50/50">
                    <td className="px-4 py-2.5">
                      <span className="inline-flex items-center justify-center px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 text-[11px] font-mono font-medium border border-slate-200/50">{item.kode}</span>
                    </td>
                    <td className="px-4 py-2.5 font-medium text-slate-800">
                      {item.nama}
                      <span className="ml-2 inline-flex items-center px-1.5 py-0.5 rounded bg-blue-50 text-blue-600 text-[10px] font-bold uppercase">{item.jenjang}</span>
                    </td>
                    <td className="px-4 py-2.5 flex items-center gap-1.5 text-slate-500">
                      <Building className="h-3.5 w-3.5 text-slate-400" /> {item.fakultas?.nama || "Tidak ada Fakultas"}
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
      </div>

      <ProgramStudiModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onSubmit={handleSave} initialData={selectedData} fakultasList={fakultasList} />
      <ConfirmModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={executeDelete}
        title="Hapus Program Studi"
        description="Yakin ingin menghapus prodi ini? Aksi ini akan gagal jika ada mahasiswa yang terdaftar di dalamnya."
        isLoading={isDeleting}
      />
      <Toast isVisible={toast.isVisible} message={toast.message} type={toast.type} onClose={() => setToast({ ...toast, isVisible: false })} />
    </div>
  );
}
