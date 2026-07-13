"use client";

import { useEffect, useState } from "react";
import { Plus, Search, CheckCircle2, XCircle, Edit2, Trash2, Calendar, Loader2 } from "lucide-react";
// Sesuaikan path import ini dengan lokasi file service kamu
import { tahunAkademikService, TahunAkademik } from "@/services/tahun-akademik.service";

export default function TahunAkademikPage() {
  const [data, setData] = useState<TahunAkademik[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  // Memanggil API saat komponen pertama kali di-render
  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await tahunAkademikService.getAll();
        setData(result);
      } catch (err: any) {
        setError(err.message || "Terjadi kesalahan saat mengambil data.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="flex flex-col gap-5 p-6">
      {/* ─── Header Section ─── */}
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-[17px] font-medium tracking-tight text-slate-800">Tahun Akademik</h1>
          <p className="mt-0.5 text-[12px] text-slate-400">Kelola master data semester dan tahun ajaran aktif.</p>
        </div>
        <button className="flex items-center gap-2 rounded-lg bg-emerald-600 px-3 py-2 text-[12px] font-medium text-white shadow-sm transition-colors hover:bg-emerald-700">
          <Plus className="h-4 w-4" />
          Tambah Data
        </button>
      </div>

      {/* ─── Table Section (High Density) ─── */}
      <div className="flex flex-col rounded-xl border border-slate-200/80 bg-white shadow-sm">
        {/* Table Toolbar */}
        <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
          <div className="flex items-center gap-2 rounded-md border border-slate-200 bg-slate-50 px-3 py-1.5 focus-within:border-emerald-500 focus-within:bg-white focus-within:ring-1 focus-within:ring-emerald-500 transition-all">
            <Search className="h-3.5 w-3.5 text-slate-400" />
            <input type="text" placeholder="Cari kode atau nama..." className="bg-transparent text-[12px] outline-none placeholder:text-slate-400 w-64 text-slate-700" />
          </div>
          <div className="text-[11px] font-medium text-slate-400">Total: {data.length} data</div>
        </div>

        {/* Table Content */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-[12px]">
            <thead className="bg-slate-50 text-[11px] font-semibold uppercase tracking-wider text-slate-500 border-b border-slate-100">
              <tr>
                <th className="px-4 py-3">Kode</th>
                <th className="px-4 py-3">Nama Tahun Ajaran</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {/* State: Loading */}
              {isLoading && (
                <tr>
                  <td colSpan={4} className="px-4 py-8 text-center">
                    <div className="flex items-center justify-center gap-2 text-slate-400">
                      <Loader2 className="h-5 w-5 animate-spin" />
                      <span className="text-[12px]">Memuat data...</span>
                    </div>
                  </td>
                </tr>
              )}

              {/* State: Error */}
              {!isLoading && error && (
                <tr>
                  <td colSpan={4} className="px-4 py-8 text-center text-red-500 text-[12px]">
                    {error}
                  </td>
                </tr>
              )}

              {/* State: Data Kosong */}
              {!isLoading && !error && data.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-4 py-12 text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-slate-50">
                      <Calendar className="h-6 w-6 text-slate-400" />
                    </div>
                    <p className="mt-3 text-[13px] font-medium text-slate-800">Belum ada data</p>
                    <p className="mt-1 text-[12px] text-slate-400">Klik tombol Tambah Data untuk memulai.</p>
                  </td>
                </tr>
              )}

              {/* State: Berhasil Tampil */}
              {!isLoading &&
                !error &&
                data.map((item) => (
                  <tr key={item.id} className="transition-colors hover:bg-slate-50/50">
                    <td className="px-4 py-2.5 font-mono text-[11px] font-medium text-slate-600">{item.kode}</td>
                    <td className="px-4 py-2.5 font-medium text-slate-800">{item.nama}</td>
                    <td className="px-4 py-2.5">
                      {item.statusAktif ? (
                        <span className="inline-flex items-center gap-1.5 rounded-md bg-emerald-50 px-2 py-1 text-[10px] font-bold text-emerald-700 border border-emerald-200/50">
                          <CheckCircle2 className="h-3 w-3" /> Aktif
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 rounded-md bg-slate-100 px-2 py-1 text-[10px] font-bold text-slate-500 border border-slate-200/50">
                          <XCircle className="h-3 w-3" /> Nonaktif
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-2.5 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button className="rounded p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-blue-600" title="Edit">
                          <Edit2 className="h-3.5 w-3.5" />
                        </button>
                        <button className="rounded p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-red-600" title="Hapus">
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
    </div>
  );
}
