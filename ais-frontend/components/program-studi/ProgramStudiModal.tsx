import { useEffect, useState } from "react";
import { ProgramStudi } from "@/services/program-studi.service";
import { Fakultas } from "@/services/fakultas.service";

interface ProgramStudiModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: Omit<ProgramStudi, "id" | "fakultas">, id?: string) => Promise<void>;
  initialData?: ProgramStudi | null;
  fakultasList: Fakultas[];
}

export default function ProgramStudiModal({ isOpen, onClose, onSubmit, initialData, fakultasList }: ProgramStudiModalProps) {
  const [formData, setFormData] = useState({ kode: "", nama: "", jenjang: "S1", fakultasId: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (initialData) {
      setFormData({ kode: initialData.kode, nama: initialData.nama, jenjang: initialData.jenjang, fakultasId: initialData.fakultasId });
    } else {
      setFormData({ kode: "", nama: "", jenjang: "S1", fakultasId: fakultasList.length > 0 ? fakultasList[0].id : "" });
    }
  }, [initialData, isOpen, fakultasList]);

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
        <h2 className="text-xl font-bold text-slate-800 mb-1">{initialData ? "Edit Program Studi" : "Program Studi Baru"}</h2>
        <p className="text-sm text-slate-500 mb-6">Lengkapi detail informasi program studi di bawah ini.</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[12px] font-bold text-slate-700 mb-1.5 uppercase tracking-wider">Kode Prodi</label>
              <input
                type="text"
                required
                placeholder="Cth: TIF"
                value={formData.kode}
                onChange={(e) => setFormData({ ...formData, kode: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-[13px] focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
              />
            </div>
            <div>
              <label className="block text-[12px] font-bold text-slate-700 mb-1.5 uppercase tracking-wider">Jenjang</label>
              <select
                value={formData.jenjang}
                onChange={(e) => setFormData({ ...formData, jenjang: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-[13px] focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
              >
                <option value="D3">D3 (Diploma 3)</option>
                <option value="D4">D4 (Sarjana Terapan)</option>
                <option value="S1">S1 (Sarjana)</option>
                <option value="S2">S2 (Magister)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-[12px] font-bold text-slate-700 mb-1.5 uppercase tracking-wider">Nama Program Studi</label>
            <input
              type="text"
              required
              placeholder="Cth: Teknik Informatika"
              value={formData.nama}
              onChange={(e) => setFormData({ ...formData, nama: e.target.value })}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-[13px] focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="block text-[12px] font-bold text-slate-700 mb-1.5 uppercase tracking-wider">Induk Fakultas</label>
            <select
              required
              value={formData.fakultasId}
              onChange={(e) => setFormData({ ...formData, fakultasId: e.target.value })}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-[13px] focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
            >
              <option value="" disabled>
                -- Pilih Fakultas --
              </option>
              {fakultasList.map((fak) => (
                <option key={fak.id} value={fak.id}>
                  {fak.nama}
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
