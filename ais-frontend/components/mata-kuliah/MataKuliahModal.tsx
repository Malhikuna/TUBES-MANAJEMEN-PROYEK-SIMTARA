import { useEffect, useState } from "react";
import { MataKuliah, MataKuliahPayload } from "@/services/mata-kuliah.service";
import { ProgramStudi } from "@/services/program-studi.service";

interface MataKuliahModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: MataKuliahPayload, id?: string) => Promise<void>;
  initialData?: MataKuliah | null;
  prodiList: ProgramStudi[];
  allMataKuliah: MataKuliah[]; // Tambahan: Menerima semua MK untuk list prasyarat
}

export default function MataKuliahModal({ isOpen, onClose, onSubmit, initialData, prodiList, allMataKuliah }: MataKuliahModalProps) {
  const [formData, setFormData] = useState<MataKuliahPayload>({
    kode: "",
    nama: "",
    sks: 3,
    semester: 1,
    prodiId: "",
    prasyaratIds: [],
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (initialData) {
      setFormData({
        kode: initialData.kode,
        nama: initialData.nama,
        sks: initialData.sks,
        semester: initialData.semester,
        prodiId: initialData.prodiId,
        // Ekstrak ID dari array objek prasyaratDari bawaan backend
        prasyaratIds: initialData.prasyaratUntuk?.map((p) => p.syaratMataKuliah.id) || [],
      });
    } else {
      setFormData({
        kode: "",
        nama: "",
        sks: 3,
        semester: 1,
        prodiId: prodiList.length > 0 ? prodiList[0].id : "",
        prasyaratIds: [],
      });
    }
  }, [initialData, isOpen, prodiList]);

  if (!isOpen) return null;

  // Handler untuk checklist prasyarat
  const handlePrasyaratToggle = (id: string) => {
    setFormData((prev) => {
      const isSelected = prev.prasyaratIds?.includes(id);
      return {
        ...prev,
        prasyaratIds: isSelected
          ? prev.prasyaratIds?.filter((pid) => pid !== id) // Hapus jika sudah ada
          : [...(prev.prasyaratIds || []), id], // Tambah jika belum ada
      };
    });
  };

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

  // Filter MK: Tidak boleh menjadikan diri sendiri sebagai prasyarat
  const availablePrasyarat = allMataKuliah.filter((mk) => mk.id !== initialData?.id);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-xl border border-slate-200/60 p-6 flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-200">
        <div>
          <h2 className="text-xl font-bold text-slate-800 mb-1">{initialData ? "Edit Mata Kuliah" : "Tambah Mata Kuliah"}</h2>
          <p className="text-sm text-slate-500 mb-6">Kelola atribut akademik dan prasyarat mata kuliah ini.</p>
        </div>

        <div className="overflow-y-auto pr-2 custom-scrollbar flex-1">
          <form id="mk-form" onSubmit={handleSubmit} className="space-y-4">
            {/* ... (Input Kode, Prodi, Nama, SKS, Semester SAMA PERSIS SEPERTI SEBELUMNYA) ... */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[12px] font-bold text-slate-700 mb-1.5 uppercase tracking-wider">Kode MK</label>
                <input
                  type="text"
                  required
                  placeholder="Cth: TIF301"
                  value={formData.kode}
                  onChange={(e) => setFormData({ ...formData, kode: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-[13px] font-mono focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
                />
              </div>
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
            </div>

            <div>
              <label className="block text-[12px] font-bold text-slate-700 mb-1.5 uppercase tracking-wider">Nama Mata Kuliah</label>
              <input
                type="text"
                required
                placeholder="Cth: Pemrograman Web Lanjut"
                value={formData.nama}
                onChange={(e) => setFormData({ ...formData, nama: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-[13px] focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[12px] font-bold text-slate-700 mb-1.5 uppercase tracking-wider">Semester</label>
                <input
                  type="number"
                  required
                  min="1"
                  max="8"
                  value={formData.semester}
                  onChange={(e) => setFormData({ ...formData, semester: parseInt(e.target.value) })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-[13px] focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
                />
              </div>
              <div>
                <label className="block text-[12px] font-bold text-slate-700 mb-1.5 uppercase tracking-wider">Bobot SKS</label>
                <input
                  type="number"
                  required
                  min="1"
                  max="6"
                  value={formData.sks}
                  onChange={(e) => setFormData({ ...formData, sks: parseInt(e.target.value) })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-[13px] focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
                />
              </div>
            </div>

            {/* SEKSI PRASYARAT BARU */}
            <div className="pt-4 border-t border-slate-100">
              <label className="block text-[12px] font-bold text-slate-700 mb-2 uppercase tracking-wider">Mata Kuliah Prasyarat (Opsional)</label>
              <div className="border border-slate-200 rounded-xl max-h-48 overflow-y-auto bg-slate-50 p-2 space-y-1">
                {availablePrasyarat.length === 0 ? (
                  <p className="text-xs text-slate-400 p-2 italic">Belum ada mata kuliah lain yang tersedia.</p>
                ) : (
                  availablePrasyarat.map((mk) => (
                    <label key={mk.id} className="flex items-center gap-3 p-2 hover:bg-white rounded-lg cursor-pointer border border-transparent hover:border-slate-200 transition-colors">
                      <input
                        type="checkbox"
                        checked={formData.prasyaratIds?.includes(mk.id)}
                        onChange={() => handlePrasyaratToggle(mk.id)}
                        className="w-4 h-4 text-emerald-600 rounded border-slate-300 focus:ring-emerald-500 cursor-pointer"
                      />
                      <div className="flex flex-col">
                        <span className="text-[12px] font-medium text-slate-800 leading-none">{mk.nama}</span>
                        <span className="text-[10px] text-slate-500 font-mono mt-1">
                          {mk.kode} - Smt {mk.semester}
                        </span>
                      </div>
                    </label>
                  ))
                )}
              </div>
            </div>
          </form>
        </div>

        <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 mt-4 shrink-0">
          <button type="button" onClick={onClose} disabled={isSubmitting} className="px-4 py-2 text-[13px] font-medium text-slate-600 hover:bg-slate-100 rounded-xl transition-colors">
            Batal
          </button>
          <button form="mk-form" type="submit" disabled={isSubmitting} className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-[13px] font-medium rounded-xl transition-colors shadow-sm disabled:opacity-50">
            {isSubmitting ? "Menyimpan..." : "Simpan Data"}
          </button>
        </div>
      </div>
    </div>
  );
}
