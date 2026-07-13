// components/mahasiswa/MahasiswaModal.tsx
import { useEffect, useState } from "react";
import { Mahasiswa, StatusMhs } from "@/services/mahasiswa.service";
import { ProgramStudi } from "@/services/program-studi.service";
import { Dosen } from "@/services/dosen.service";

interface MahasiswaModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: any, id?: string) => Promise<void>;
  initialData?: Mahasiswa | null;
  prodiList: ProgramStudi[];
  dosenList: Dosen[];
}

export default function MahasiswaModal({ isOpen, onClose, onSubmit, initialData, prodiList, dosenList }: MahasiswaModalProps) {
  const currentYear = new Date().getFullYear();
  const [formData, setFormData] = useState({
    nim: "",
    namaLengkap: "",
    angkatan: currentYear,
    status: "AKTIF" as StatusMhs,
    prodiId: "",
    dosenWaliId: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (initialData) {
      setFormData({
        nim: initialData.nim,
        namaLengkap: initialData.namaLengkap,
        angkatan: initialData.angkatan,
        status: initialData.status,
        prodiId: initialData.prodiId,
        dosenWaliId: initialData.dosenWaliId || "",
      });
    } else {
      setFormData({
        nim: "",
        namaLengkap: "",
        angkatan: currentYear,
        status: "AKTIF",
        prodiId: prodiList.length > 0 ? prodiList[0].id : "",
        dosenWaliId: "",
      });
    }
  }, [initialData, isOpen, prodiList, currentYear]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      // Jika dosenWaliId kosong, ubah menjadi null agar Prisma tidak eror
      const payload = { ...formData, dosenWaliId: formData.dosenWaliId || null };
      await onSubmit(payload, initialData?.id);
      onClose();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-lg rounded-2xl shadow-xl border border-slate-200/60 p-6 animate-in zoom-in-95 duration-200">
        <h2 className="text-xl font-bold text-slate-800 mb-1">{initialData ? "Edit Mahasiswa" : "Tambah Mahasiswa"}</h2>
        <p className="text-sm text-slate-500 mb-6">Lengkapi data akademik mahasiswa di bawah ini.</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[12px] font-bold text-slate-700 mb-1.5 uppercase tracking-wider">NIM</label>
              <input
                type="text"
                required
                placeholder="Cth: 233040111"
                value={formData.nim}
                onChange={(e) => setFormData({ ...formData, nim: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-[13px] font-mono focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
              />
            </div>
            <div>
              <label className="block text-[12px] font-bold text-slate-700 mb-1.5 uppercase tracking-wider">Tahun Angkatan</label>
              <input
                type="number"
                required
                min="2000"
                max="2100"
                value={formData.angkatan}
                onChange={(e) => setFormData({ ...formData, angkatan: parseInt(e.target.value) })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-[13px] focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-[12px] font-bold text-slate-700 mb-1.5 uppercase tracking-wider">Nama Lengkap</label>
            <input
              type="text"
              required
              placeholder="Cth: Ahmad Dzaki"
              value={formData.namaLengkap}
              onChange={(e) => setFormData({ ...formData, namaLengkap: e.target.value })}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-[13px] focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[12px] font-bold text-slate-700 mb-1.5 uppercase tracking-wider">Program Studi</label>
              <select
                required
                value={formData.prodiId}
                onChange={(e) => setFormData({ ...formData, prodiId: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-[13px] focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
              >
                <option value="" disabled>
                  -- Pilih Prodi --
                </option>
                {prodiList.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.jenjang} - {p.nama}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[12px] font-bold text-slate-700 mb-1.5 uppercase tracking-wider">Status Akademik</label>
              <select
                required
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value as StatusMhs })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-[13px] focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
              >
                <option value="AKTIF">Aktif</option>
                <option value="CUTI">Cuti</option>
                <option value="LULUS">Lulus</option>
                <option value="DROP_OUT">Drop Out</option>
                <option value="MUTASI">Mutasi</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-[12px] font-bold text-slate-700 mb-1.5 uppercase tracking-wider">Dosen Wali (Opsional)</label>
            <select
              value={formData.dosenWaliId}
              onChange={(e) => setFormData({ ...formData, dosenWaliId: e.target.value })}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-[13px] focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
            >
              <option value="">-- Belum Ditentukan --</option>
              {dosenList.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.namaLengkap}
                </option>
              ))}
            </select>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 mt-6">
            <button type="button" onClick={onClose} disabled={isSubmitting} className="px-4 py-2 text-[13px] font-medium text-slate-600 hover:bg-slate-100 rounded-xl transition-colors">
              Batal
            </button>
            <button type="submit" disabled={isSubmitting} className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-[13px] font-medium rounded-xl transition-colors shadow-sm disabled:opacity-50">
              {isSubmitting ? "Menyimpan..." : "Simpan Data"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
