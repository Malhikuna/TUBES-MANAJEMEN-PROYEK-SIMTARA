"use client";

import { useEffect, useState } from "react";
import { mataKuliahService, MataKuliah } from "@/services/mata-kuliah.service";
import { programStudiService, ProgramStudi } from "@/services/program-studi.service";
import { BookOpen, Plus, Loader2, Edit2, Trash2, Search, Filter, Layers } from "lucide-react";
import MataKuliahModal from "@/components/mata-kuliah/MataKuliahModal";
import ConfirmModal from "@/components/shared/ConfirmModal";
import Toast from "@/components/shared/Toast";

export default function KurikulumPage() {
  const [mataKuliah, setMataKuliah] = useState<MataKuliah[]>([]);
  const [prodiList, setProdiList] = useState<ProgramStudi[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // State Filter Multi-lapis
  const [searchQuery, setSearchQuery] = useState("");
  const [filterProdi, setFilterProdi] = useState("ALL");
  const [filterSemester, setFilterSemester] = useState("ALL");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedData, setSelectedData] = useState<MataKuliah | null>(null);

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const [toast, setToast] = useState<{ isVisible: boolean; message: string; type: "success" | "error" }>({ isVisible: false, message: "", type: "success" });
  const showToast = (message: string, type: "success" | "error" = "success") => setToast({ isVisible: true, message, type });

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const [mkRes, prodiRes] = await Promise.all([mataKuliahService.getAll(), programStudiService.getAll()]);
      setMataKuliah(mkRes || []);
      setProdiList(prodiRes || []);
    } catch (error) {
      console.error("Gagal mengambil data:", error);
      setMataKuliah([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSave = async (data: any, id?: string) => {
    try {
      if (id) await mataKuliahService.update(id, data);
      else await mataKuliahService.create(data);
      showToast(`Mata kuliah berhasil ${id ? "diperbarui" : "ditambahkan"}!`);
      fetchData();
    } catch (error) {
      showToast("Gagal menyimpan data. Pastikan kode MK tidak duplikat.", "error");
      throw error;
    }
  };

  const executeDelete = async () => {
    if (!itemToDelete) return;
    setIsDeleting(true);
    try {
      await mataKuliahService.delete(itemToDelete);
      await fetchData();
      setIsDeleteModalOpen(false);
      showToast("Mata kuliah berhasil dihapus.");
    } catch (error) {
      showToast("Gagal menghapus data. MK ini mungkin masih terhubung dengan kelas atau prasyarat.", "error");
      setIsDeleteModalOpen(false);
    } finally {
      setIsDeleting(false);
      setItemToDelete(null);
    }
  };

  const filteredData = mataKuliah.filter((item) => {
    const matchSearch = item.nama.toLowerCase().includes(searchQuery.toLowerCase()) || item.kode.toLowerCase().includes(searchQuery.toLowerCase());
    const matchProdi = filterProdi === "ALL" || item.prodiId === filterProdi;
    const matchSemester = filterSemester === "ALL" || item.semester.toString() === filterSemester;

    return matchSearch && matchProdi && matchSemester;
  });

  return (
    <div className="flex flex-col gap-5 p-6 animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
      {/* Header Section */}
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-[17px] font-medium tracking-tight text-slate-800">Kurikulum & Mata Kuliah</h1>
          <p className="mt-0.5 text-[12px] text-slate-400">Kelola daftar mata kuliah, bobot SKS, dan struktur semester per program studi.</p>
        </div>
        <button
          onClick={() => {
            setSelectedData(null);
            setIsModalOpen(true);
          }}
          className="flex items-center gap-2 rounded-lg bg-emerald-600 px-3 py-2 text-[12px] font-medium text-white shadow-sm transition-colors hover:bg-emerald-700"
        >
          <Plus className="h-4 w-4" /> Tambah Mata Kuliah
        </button>
      </div>

      {/* Table Section */}
      <div className="flex flex-col rounded-xl border border-slate-200/80 bg-white shadow-sm overflow-hidden">
        {/* Toolbar Filter Lapis Ganda */}
        <div className="flex flex-wrap items-center justify-between border-b border-slate-100 px-4 py-3 gap-3">
          <div className="flex items-center gap-3 flex-wrap">
            <div className="flex items-center gap-2 rounded-md border border-slate-200 bg-slate-50 px-3 py-1.5 focus-within:border-emerald-500 focus-within:bg-white focus-within:ring-1 focus-within:ring-emerald-500 transition-all">
              <Search className="h-3.5 w-3.5 text-slate-400" />
              <input
                type="text"
                placeholder="Cari Kode atau Nama MK..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent text-[12px] outline-none placeholder:text-slate-400 w-52 text-slate-700"
              />
            </div>

            <div className="flex items-center gap-2 border-l border-slate-200 pl-3">
              <BookOpen className="h-3.5 w-3.5 text-slate-400" />
              <select
                value={filterProdi}
                onChange={(e) => setFilterProdi(e.target.value)}
                className="bg-slate-50 border border-slate-200 text-slate-600 text-[12px] rounded-md px-2 py-1.5 focus:outline-none focus:ring-1 focus:ring-emerald-500 cursor-pointer max-w-[160px] truncate"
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
              <Filter className="h-3.5 w-3.5 text-slate-400" />
              <select
                value={filterSemester}
                onChange={(e) => setFilterSemester(e.target.value)}
                className="bg-slate-50 border border-slate-200 text-slate-600 text-[12px] rounded-md px-2 py-1.5 focus:outline-none focus:ring-1 focus:ring-emerald-500 cursor-pointer"
              >
                <option value="ALL">Semua Semester</option>
                {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => (
                  <option key={sem} value={sem}>
                    Semester {sem}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="text-[11px] font-medium text-slate-400">Total: {filteredData.length} MK</div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-[12px]">
            <thead className="bg-slate-50 text-[11px] font-semibold uppercase tracking-wider text-slate-500 border-b border-slate-100">
              <tr>
                <th className="px-4 py-3">Mata Kuliah</th>
                <th className="px-4 py-3 text-center">Semester</th>
                <th className="px-4 py-3 text-center">SKS</th>
                <th className="px-4 py-3">Program Studi</th>
                <th className="px-4 py-3">Prasyarat</th>
                <th className="px-4 py-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {/* PERBAIKAN 1: Ubah colSpan menjadi 6 */}
              {isLoading && (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center">
                    <Loader2 className="h-5 w-5 animate-spin inline text-slate-400" />
                  </td>
                </tr>
              )}

              {/* PERBAIKAN 1: Ubah colSpan menjadi 6 */}
              {!isLoading && filteredData.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-4 py-12 text-center text-slate-400">
                    <Layers className="h-6 w-6 mx-auto mb-2 opacity-30" />
                    Belum ada mata kuliah yang sesuai kriteria.
                  </td>
                </tr>
              )}

              {!isLoading &&
                filteredData.map((item) => (
                  <tr key={item.id} className="transition-colors hover:bg-slate-50/50">
                    <td className="px-4 py-2.5">
                      <div className="flex flex-col">
                        <span className="font-bold text-slate-800">{item.nama}</span>
                        <span className="font-mono text-[10px] text-slate-500 mt-0.5">{item.kode}</span>
                      </div>
                    </td>
                    <td className="px-4 py-2.5 text-center">
                      <span className="inline-flex px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[10px] font-bold border border-slate-200">Smt. {item.semester}</span>
                    </td>
                    <td className="px-4 py-2.5 text-center font-bold text-slate-700">{item.sks}</td>
                    <td className="px-4 py-2.5 text-slate-600">{item.programStudi ? item.programStudi.nama : "-"}</td>
                    <td className="px-4 py-2.5">
                      {item.prasyaratUntuk && item.prasyaratUntuk.length > 0 ? (
                        <div className="flex flex-wrap gap-1">
                          {item.prasyaratUntuk.map((p, idx) => (
                            <span key={idx} className="inline-flex px-1.5 py-0.5 bg-slate-100 text-slate-600 text-[9px] font-bold font-mono rounded border border-slate-200" title={p.syaratMataKuliah.nama}>
                              {p.syaratMataKuliah.kode}
                            </span>
                          ))}
                        </div>
                      ) : (
                        <span className="text-[11px] text-slate-400 italic">Tanpa syarat</span>
                      )}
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

      <MataKuliahModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onSubmit={handleSave} initialData={selectedData} prodiList={prodiList} allMataKuliah={mataKuliah} />
      <ConfirmModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={executeDelete}
        title="Hapus Mata Kuliah"
        description="Apakah Anda yakin ingin menghapus mata kuliah ini? Data ini mungkin terhubung dengan kelas yang sedang berjalan."
        isLoading={isDeleting}
      />
      <Toast isVisible={toast.isVisible} message={toast.message} type={toast.type} onClose={() => setToast({ ...toast, isVisible: false })} />
    </div>
  );
}
