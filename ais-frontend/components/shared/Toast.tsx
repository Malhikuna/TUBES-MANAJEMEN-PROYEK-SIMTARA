import { useEffect } from "react";
import { CheckCircle2, AlertCircle, X } from "lucide-react";

interface ToastProps {
  message: string;
  type?: "success" | "error";
  isVisible: boolean;
  onClose: () => void;
}

export default function Toast({ message, type = "success", isVisible, onClose }: ToastProps) {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        onClose();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [isVisible, onClose]);

  if (!isVisible) return null;

  const isSuccess = type === "success";

  return (
    <div className="fixed bottom-6 right-6 z-[70] flex items-center gap-3 bg-white px-4 py-3 rounded-xl shadow-lg border border-slate-200/60 animate-in slide-in-from-bottom-5 fade-in duration-300">
      {isSuccess ? <CheckCircle2 className="h-5 w-5 text-emerald-500" /> : <AlertCircle className="h-5 w-5 text-red-500" />}
      <p className="text-[13px] font-medium text-slate-700">{message}</p>
      <button onClick={onClose} className="ml-4 p-1 rounded-md text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors">
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
