import { AlertTriangle, X } from 'lucide-react';

interface ConfirmDeactivateModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  studentName: string;
  nis: string;
  kelas: string;
}

export const ConfirmDeactivateModal = ({
  isOpen,
  onClose,
  onConfirm,
  studentName,
  nis,
  kelas,
}: ConfirmDeactivateModalProps) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative z-10 w-full max-w-md rounded-2xl bg-white shadow-xl overflow-hidden">
        <div className="absolute right-4 top-4">
          <button onClick={onClose} className="rounded-full p-1.5 text-slate-400 hover:bg-slate-50 hover:text-slate-600 transition">
            <X size={18} />
          </button>
        </div>
        <div className="flex flex-col items-center px-6 pt-8 pb-6 border-b border-slate-100">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-rose-50 text-rose-500 mb-4">
            <AlertTriangle size={28} />
          </div>
          <h3 className="text-lg font-bold text-slate-900">Konfirmasi Nonaktifkan</h3>
          <p className="mt-3 text-sm text-slate-500 text-center leading-relaxed">
            Apakah Anda yakin ingin menonaktifkan siswa <span className="font-semibold text-slate-800">{studentName}</span>? Data pelanggaran akan tetap tersimpan namun status siswa menjadi tidak aktif.
          </p>
        </div>
        <div className="px-6 py-4 bg-slate-50/50">
          <div className="flex items-center justify-between py-1.5 text-sm">
            <span className="text-slate-400">NIS:</span>
            <span className="font-semibold text-slate-800">{nis}</span>
          </div>
          <div className="flex items-center justify-between py-1.5 text-sm">
            <span className="text-slate-400">Kelas:</span>
            <span className="font-semibold text-slate-800">{kelas}</span>
          </div>
        </div>
        <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-slate-100 bg-white">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-50 transition"
          >
            Batal
          </button>
          <button
            onClick={onConfirm}
            className="px-5 py-2.5 rounded-xl bg-rose-500 text-sm font-semibold text-white hover:bg-rose-600 shadow-md shadow-rose-500/20 transition"
          >
            Konfirmasi (Nonaktifkan)
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmDeactivateModal;
