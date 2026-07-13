import { AlertTriangle, TrendingDown, X, PhoneCall, CheckCircle2 } from "lucide-react";
import { AlertMahasiswa } from "@/services/ews.service";

interface ModalIntervensiProps {
  student: AlertMahasiswa | null;
  onClose: () => void;
  onLogIntervention: () => void;
}

export default function ModalIntervensi({ student, onClose, onLogIntervention }: ModalIntervensiProps) {
  if (!student) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200">
        {/* Header Modal */}
        <div className={`p-4 border-b flex items-center justify-between ${student.status === "KRITIS" ? "bg-red-50 border-red-100" : "bg-amber-50 border-amber-100"}`}>
          <div className="flex items-center gap-2">
            {student.status === "KRITIS" ? <AlertTriangle className="h-5 w-5 text-red-600" /> : <TrendingDown className="h-5 w-5 text-amber-600" />}
            <h3 className={`text-[14px] font-bold uppercase tracking-wider ${student.status === "KRITIS" ? "text-red-900" : "text-amber-900"}`}>Tindakan Intervensi Akademik</h3>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 transition-colors">
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body Modal */}
        <div className="p-5">
          <div className="mb-5">
            <h2 className="text-[18px] font-bold text-slate-800">{student.nama}</h2>
            <p className="text-[12px] font-mono text-slate-500 mt-0.5">NIM: {student.nim}</p>
          </div>

          <div className="grid grid-cols-3 gap-3 mb-6">
            <div className="border border-slate-100 rounded-lg p-3 text-center bg-slate-50">
              <p className="text-[10px] text-slate-400 uppercase font-medium mb-1">IPK</p>
              <p className={`text-[16px] font-mono font-bold ${student.ipk < 2.0 ? "text-red-600" : "text-slate-700"}`}>{student.ipk.toFixed(2)}</p>
            </div>
            <div className="border border-slate-100 rounded-lg p-3 text-center bg-slate-50">
              <p className="text-[10px] text-slate-400 uppercase font-medium mb-1">Kehadiran</p>
              <p className={`text-[16px] font-mono font-bold ${student.absensi < 75 ? "text-amber-600" : "text-slate-700"}`}>{student.absensi}%</p>
            </div>
            <div className="border border-slate-100 rounded-lg p-3 text-center bg-slate-50">
              <p className="text-[10px] text-slate-400 uppercase font-medium mb-1">SKS</p>
              <p className={`text-[16px] font-mono font-bold ${student.sks < 15 ? "text-red-600" : "text-slate-700"}`}>{student.sks}</p>
            </div>
          </div>

          <div className="space-y-3">
            <button onClick={onLogIntervention} className="w-full flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-[12px] font-medium text-slate-700 hover:bg-slate-50 transition-colors">
              <PhoneCall className="h-4 w-4 text-slate-400" /> Hubungi Mahasiswa / Orang Tua
            </button>
            <button
              onClick={onLogIntervention}
              className="w-full flex items-center justify-center gap-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 px-4 py-2.5 text-[12px] font-medium text-white transition-colors shadow-sm shadow-indigo-200"
            >
              <CheckCircle2 className="h-4 w-4" /> Tandai Sudah Diintervensi
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
