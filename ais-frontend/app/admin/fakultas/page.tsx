"use client";

import { useEffect, useState } from "react";
import { fakultasService, Fakultas } from "@/services/fakultas.service";
import { Building2, Plus, Loader2, Edit2, Trash2, Search } from "lucide-react";
import FakultasModal from "@/components/fakultas/FakultasModal";
import ConfirmModal from "@/components/shared/ConfirmModal";
import Toast from "@/components/shared/Toast";

export default function FakultasPage() {
  const [fakultas, setFakultas] = useState<Fakultas[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  // State untuk Form Modal (Tambah/Edit)
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedData, setSelectedData] = useState<Fakultas | null>(null);

  // State untuk Delete Modal
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // State untuk Toast Notification
  const [toast, setToast] = useState<{ isVisible: boolean; message: string; type: "success" | "error" }>({
    isVisible: false,
    message: "",
    type: "success",
  });

  const showToast = (message: string, type: "success" | "error" = "success") => {
    setToast({ isVisible: true, message, type });
  };

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const response = await fakultasService.getAll();
      setFakultas(response || []);
    } catch (error) {
      console.error("Gagal mengambil data:", error);
      setFakultas([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSave = async (data: { kode: string; nama: string }, id?: string) => {
    try {
      if (id) {
        await fakultasService.update(id, data);
        showToast("Data fakultas berhasil diperbarui!");
      } else {
        await fakultasService.create(data);
        showToast("Data fakultas berhasil ditambahkan!");
      }
      fetchData();
    } catch (error) {
      showToast("Gagal menyimpan data. Silakan coba lagi.", "error");
      throw error;
    }
  };

  const confirmDeleteClick = (id: string) => {
    setItemToDelete(id);
    setIsDeleteModalOpen(true);
  };

  const executeDelete = async () => {
    if (!itemToDelete) return;

    setIsDeleting(true);
    try {
      await fakultasService.delete(itemToDelete);
      await fetchData();
      setIsDeleteModalOpen(false);
      showToast("Data fakultas berhasil dihapus secara permanen.");
    } catch (error) {
      showToast("Gagal menghapus data. Pastikan prodi kosong.", "error");
      setIsDeleteModalOpen(false);
    } finally {
      setIsDeleting(false);
      setItemToDelete(null);
    }
  };

  const openEditModal = (item: Fakultas) => {
    setSelectedData(item);
    setIsModalOpen(true);
  };

  const openAddModal = () => {
    setSelectedData(null);
    setIsModalOpen(true);
  };

  // Filter data berdasarkan input pencarian
  const filteredData = fakultas.filter((item) => item.nama.toLowerCase().includes(searchQuery.toLowerCase()) || item.kode.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <div className="flex flex-col gap-5 p-6 animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
      {/* ─── Header Section (High Density) ─── */}
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-[17px] font-medium tracking-tight text-slate-800">Fakultas</h1>
          <p className="mt-0.5 text-[12px] text-slate-400">Kelola data induk fakultas Universitas Nusantara Raya.</p>
        </div>
        <button onClick={openAddModal} className="flex items-center gap-2 rounded-lg bg-emerald-600 px-3 py-2 text-[12px] font-medium text-white shadow-sm transition-colors hover:bg-emerald-700">
          <Plus className="h-4 w-4" />
          Tambah Data
        </button>
      </div>

      {/* ─── Table Section (High Density) ─── */}
      <div className="flex flex-col rounded-xl border border-slate-200/80 bg-white shadow-sm overflow-hidden">
        {/* Table Toolbar */}
        <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
          <div className="flex items-center gap-2 rounded-md border border-slate-200 bg-slate-50 px-3 py-1.5 focus-within:border-emerald-500 focus-within:bg-white focus-within:ring-1 focus-within:ring-emerald-500 transition-all">
            <Search className="h-3.5 w-3.5 text-slate-400" />
            <input type="text" placeholder="Cari kode atau nama..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="bg-transparent text-[12px] outline-none placeholder:text-slate-400 w-64 text-slate-700" />
          </div>
          <div className="text-[11px] font-medium text-slate-400">Total: {filteredData.length} data</div>
        </div>

        {/* Table Content */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-[12px]">
            <thead className="bg-slate-50 text-[11px] font-semibold uppercase tracking-wider text-slate-500 border-b border-slate-100">
              <tr>
                <th className="px-4 py-3">Kode</th>
                <th className="px-4 py-3">Nama Fakultas</th>
                <th className="px-4 py-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {/* State: Loading */}
              {isLoading && (
                <tr>
                  <td colSpan={3} className="px-4 py-8 text-center">
                    <div className="flex items-center justify-center gap-2 text-slate-400">
                      <Loader2 className="h-5 w-5 animate-spin" />
                      <span className="text-[12px]">Memuat data fakultas...</span>
                    </div>
                  </td>
                </tr>
              )}

              {/* State: Data Kosong */}
              {!isLoading && filteredData.length === 0 && (
                <tr>
                  <td colSpan={3} className="px-4 py-12 text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-slate-50">
                      <Building2 className="h-6 w-6 text-slate-400" />
                    </div>
                    <p className="mt-3 text-[13px] font-medium text-slate-800">Belum ada data</p>
                    <p className="mt-1 text-[12px] text-slate-400">Data fakultas tidak ditemukan atau belum ditambahkan.</p>
                  </td>
                </tr>
              )}

              {/* State: Berhasil Tampil */}
              {!isLoading &&
                filteredData.map((item) => (
                  <tr key={item.id} className="transition-colors hover:bg-slate-50/50">
                    <td className="px-4 py-2.5">
                      <span className="inline-flex items-center justify-center px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 text-[11px] font-mono font-medium border border-slate-200/50">{item.kode}</span>
                    </td>
                    <td className="px-4 py-2.5 font-medium text-slate-800">{item.nama}</td>
                    <td className="px-4 py-2.5 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button onClick={() => openEditModal(item)} className="rounded p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-blue-600" title="Edit">
                          <Edit2 className="h-3.5 w-3.5" />
                        </button>
                        <button onClick={() => confirmDeleteClick(item.id)} className="rounded p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-red-600" title="Hapus">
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

      <FakultasModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onSubmit={handleSave} initialData={selectedData} />

      <ConfirmModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={executeDelete}
        title="Hapus Fakultas"
        description="Apakah Anda yakin ingin menghapus data fakultas ini? Tindakan ini tidak dapat dibatalkan dan akan gagal jika masih ada Program Studi yang terhubung."
        isLoading={isDeleting}
      />

      <Toast isVisible={toast.isVisible} message={toast.message} type={toast.type} onClose={() => setToast({ ...toast, isVisible: false })} />
    </div>
  );
}
