import { useEffect, useState } from "react";
import { Fakultas } from "@/services/fakultas.service";

interface FakultasModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: { kode: string; nama: string }, id?: string) => Promise<void>;
  initialData?: Fakultas | null;
}

export default function FakultasModal({ isOpen, onClose, onSubmit, initialData }: FakultasModalProps) {
  const [formData, setFormData] = useState({ kode: "", nama: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (initialData) {
      setFormData({ kode: initialData.kode, nama: initialData.nama });
    } else {
      setFormData({ kode: "", nama: "" });
    }
  }, [initialData, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await onSubmit(formData, initialData?.id);
      onClose();
    } catch (error) {
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-900/40 backdrop-blur-sm animate-in fade-in">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-xl border border-neutral-200/60 p-6 animate-in zoom-in-95 duration-200">
        <h2 className="text-xl font-bold text-slate-800 mb-1">{initialData ? "Edit Fakultas" : "Fakultas Baru"}</h2>
        <p className="text-sm text-slate-500 mb-6">{initialData ? "Ubah detail informasi fakultas." : "Masukkan kode dan nama fakultas yang akan didaftarkan."}</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Kode Fakultas</label>
            <input
              type="text"
              required
              placeholder="Cth: FT"
              value={formData.kode}
              onChange={(e) => setFormData({ ...formData, kode: e.target.value })}
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Nama Fakultas</label>
            <input
              type="text"
              required
              placeholder="Cth: Fakultas Teknik"
              value={formData.nama}
              onChange={(e) => setFormData({ ...formData, nama: e.target.value })}
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
            />
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 mt-6">
            <button type="button" onClick={onClose} disabled={isSubmitting} className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-colors">
              Batal
            </button>
            <button type="submit" disabled={isSubmitting} className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium rounded-xl transition-colors shadow-sm disabled:opacity-50 flex items-center gap-2">
              {isSubmitting ? "Menyimpan..." : "Simpan Data"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
