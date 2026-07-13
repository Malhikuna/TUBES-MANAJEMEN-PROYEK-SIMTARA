// components/dosen/DosenModal.tsx
import { useEffect, useState } from "react";
import { Dosen } from "@/services/dosen.service";
import { ProgramStudi } from "@/services/program-studi.service";

interface DosenModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: { nidn: string; namaLengkap: string; prodiId: string }, id?: string) => Promise<void>;
  initialData?: Dosen | null;
  prodiList: ProgramStudi[]; // Menerima daftar prodi untuk dropdown
}

export default function DosenModal({ isOpen, onClose, onSubmit, initialData, prodiList }: DosenModalProps) {
  const [formData, setFormData] = useState({ nidn: "", namaLengkap: "", prodiId: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (initialData) {
      setFormData({ nidn: initialData.nidn, namaLengkap: initialData.namaLengkap, prodiId: initialData.prodiId });
    } else {
      // Set nilai default ke prodi pertama jika tersedia saat mode Tambah
      setFormData({ nidn: "", namaLengkap: "", prodiId: prodiList.length > 0 ? prodiList[0].id : "" });
    }
  }, [initialData, isOpen, prodiList]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await onSubmit(formData, initialData?.id);
      onClose();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-xl border border-slate-200/60 p-6 animate-in zoom-in-95 duration-200">
        <h2 className="text-xl font-bold text-slate-800 mb-1">{initialData ? "Edit Data Dosen" : "Tambah Dosen Baru"}</h2>
        <p className="text-sm text-slate-500 mb-6">Masukkan Nomor Induk Dosen Nasional (NIDN) dan identitas pengajar.</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[12px] font-bold text-slate-700 mb-1.5 uppercase tracking-wider">NIDN</label>
            <input
              type="text"
              required
              placeholder="Contoh: 0412345678"
              value={formData.nidn}
              onChange={(e) => setFormData({ ...formData, nidn: e.target.value })}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-[13px] font-mono focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
            />
          </div>

          <div>
            <label className="block text-[12px] font-bold text-slate-700 mb-1.5 uppercase tracking-wider">Nama Lengkap (Beserta Gelar)</label>
            <input
              type="text"
              required
              placeholder="Contoh: Prof. Dr. Budi Santoso, M.Kom."
              value={formData.namaLengkap}
              onChange={(e) => setFormData({ ...formData, namaLengkap: e.target.value })}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-[13px] focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
            />
          </div>

          <div>
            <label className="block text-[12px] font-bold text-slate-700 mb-1.5 uppercase tracking-wider">Program Studi Induk (Homebase)</label>
            <select
              required
              value={formData.prodiId}
              onChange={(e) => setFormData({ ...formData, prodiId: e.target.value })}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-[13px] focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
            >
              <option value="" disabled>
                -- Pilih Program Studi --
              </option>
              {prodiList.map((prodi) => (
                <option key={prodi.id} value={prodi.id}>
                  {prodi.jenjang} - {prodi.nama}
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
