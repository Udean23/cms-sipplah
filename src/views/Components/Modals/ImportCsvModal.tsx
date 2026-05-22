import { UploadCloud, X } from 'lucide-react';
import { useState } from 'react';

interface ImportCsvModalProps {
  isOpen: boolean;
  onClose: () => void;
  onImport: (file: File) => void;
}

export const ImportCsvModal = ({ isOpen, onClose, onImport }: ImportCsvModalProps) => {
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  if (!isOpen) return null;

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (file.name.endsWith('.csv') || file.name.endsWith('.xls') || file.name.endsWith('.xlsx')) {
        setSelectedFile(file);
      }
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleSubmit = () => {
    if (selectedFile) {
      onImport(selectedFile);
      setSelectedFile(null);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative z-10 w-full max-w-2xl rounded-2xl bg-white shadow-xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 bg-brand-500 text-white">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-white/10 flex items-center justify-center">
              <UploadCloud size={20} />
            </div>
            <div>
              <h3 className="text-base font-bold">Import Data Siswa (.csv)</h3>
              <p className="text-xs text-brand-100">Unggah file spreadsheet untuk menambahkan banyak siswa sekaligus.</p>
            </div>
          </div>
          <button onClick={onClose} className="rounded-full p-1.5 text-white/80 hover:bg-white/10 hover:text-white transition">
            <X size={18} />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div
            onDragEnter={handleDrag}
            onDragOver={handleDrag}
            onDragLeave={handleDrag}
            onDrop={handleDrop}
            className={`relative flex flex-col items-center justify-center border-2 border-dashed rounded-2xl p-8 text-center transition-all ${
              dragActive ? 'border-brand-500 bg-brand-50/30' : 'border-slate-200 hover:border-slate-300'
            }`}
          >
            <div className="h-12 w-12 rounded-full bg-brand-50 text-brand-500 flex items-center justify-center mb-4">
              <UploadCloud size={24} />
            </div>
            {selectedFile ? (
              <div>
                <p className="text-sm font-semibold text-slate-800">{selectedFile.name}</p>
                <p className="text-xs text-slate-400 mt-1">{(selectedFile.size / 1024).toFixed(1)} KB</p>
                <button
                  type="button"
                  onClick={() => setSelectedFile(null)}
                  className="mt-3 text-xs text-rose-500 font-semibold hover:underline"
                >
                  Hapus File
                </button>
              </div>
            ) : (
              <div>
                <p className="text-sm font-bold text-slate-700">Tarik dan lepas file di sini</p>
                <p className="text-xs text-slate-400 mt-1">
                  atau <label className="text-brand-500 font-semibold cursor-pointer hover:underline">klik untuk memilih file<input type="file" className="hidden" accept=".csv,.xls,.xlsx" onChange={handleChange} /></label> dari komputer Anda
                </p>
                <div className="flex gap-2 justify-center mt-4">
                  <span className="px-2 py-1 bg-slate-100 text-[10px] font-bold text-slate-500 rounded">CSV</span>
                  <span className="px-2 py-1 bg-slate-100 text-[10px] font-bold text-slate-500 rounded">XLS</span>
                  <span className="px-2 py-1 bg-slate-100 text-[10px] font-bold text-slate-500 rounded">MAKS. 5MB</span>
                </div>
              </div>
            )}
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-2">
              <span className="inline-block w-1 h-3 bg-brand-500 rounded-full" /> Instruksi Pengunggahan
            </h4>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="border border-slate-100 rounded-xl p-4 bg-slate-50/50">
                <h5 className="text-xs font-bold text-slate-800">1. Format Kolom</h5>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  Pastikan file memiliki kolom: <span className="font-semibold text-brand-600">nis</span>, <span className="font-semibold text-brand-600">nama_lengkap</span>, <span className="font-semibold text-brand-600">kelas</span>, dan <span className="font-semibold text-brand-600">gender</span>.
                </p>
              </div>
              <div className="border border-slate-100 rounded-xl p-4 bg-slate-50/50">
                <h5 className="text-xs font-bold text-slate-800">2. Tipografi</h5>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  Gunakan format teks standar. Hindari penggunaan karakter khusus yang tidak didukung pada file CSV.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-slate-100 bg-slate-50/50">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600 bg-white hover:bg-slate-50 transition"
          >
            Batal
          </button>
          <button
            onClick={handleSubmit}
            disabled={!selectedFile}
            className={`px-5 py-2.5 rounded-xl text-sm font-semibold text-white shadow-md transition ${
              selectedFile
                ? 'bg-brand-500 hover:bg-brand-600 shadow-brand-500/20'
                : 'bg-slate-300 shadow-none cursor-not-allowed'
            }`}
          >
            Proses Impor
          </button>
        </div>
      </div>
    </div>
  );
};

export default ImportCsvModal;
