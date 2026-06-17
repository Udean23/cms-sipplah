import { User, X, Calendar, Phone, Hash } from 'lucide-react';
import { useState } from 'react';

interface AddStudentModalProps {
  isOpen: boolean;
  onClose: () => void;
  classList?: string[];
  onAdd: (student: {
    nama: string;
    nis: string;
    gender: 'Laki-laki' | 'Perempuan';
    dob: string;
    phone: string;
    kelas?: string | null;
  }) => void;
}

export const AddStudentModal = ({ isOpen, onClose, classList = [], onAdd }: AddStudentModalProps) => {
  const [nama, setNama] = useState('');
  const [nis, setNis] = useState('');
  const [gender, setGender] = useState<'Laki-laki' | 'Perempuan'>('Laki-laki');
  const [dob, setDob] = useState('2007-05-14');
  const [phone, setPhone] = useState('');
  const [kelas, setKelas] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (nama && nis && phone) {
      onAdd({ nama, nis, gender, dob, phone, kelas });
      setNama('');
      setNis('');
      setPhone('');
      setKelas(null);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative z-10 w-full max-w-lg rounded-2xl bg-white shadow-xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-brand-50 text-brand-500 flex items-center justify-center">
              <User size={20} />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">Tambah Data Siswa</h3>
              <p className="text-xs text-slate-400">Lengkapi formulir di bawah untuk mendaftarkan siswa baru.</p>
            </div>
          </div>
          <button onClick={onClose} className="rounded-full p-1.5 text-slate-400 hover:bg-slate-50 hover:text-slate-600 transition">
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
              Nama Lengkap <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <User size={16} />
              </div>
              <input
                type="text"
                required
                placeholder="Ahmad Fauzi"
                value={nama}
                onChange={(e) => setNama(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-500 text-sm placeholder:text-slate-400 transition"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
              Nomor Induk Siswa (NIS) <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Hash size={16} />
              </div>
              <input
                type="text"
                required
                placeholder="12345"
                value={nis}
                onChange={(e) => setNis(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-500 text-sm placeholder:text-slate-400 transition"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                Jenis Kelamin <span className="text-rose-500">*</span>
              </label>
              <div className="flex border border-slate-200 rounded-xl overflow-hidden p-1">
                <button
                  type="button"
                  onClick={() => setGender('Laki-laki')}
                  className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition ${
                    gender === 'Laki-laki'
                      ? 'bg-slate-100 text-slate-800'
                      : 'text-slate-500 hover:bg-slate-50'
                  }`}
                >
                  Laki-laki
                </button>
                <button
                  type="button"
                  onClick={() => setGender('Perempuan')}
                  className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition ${
                    gender === 'Perempuan'
                      ? 'bg-slate-100 text-slate-800'
                      : 'text-slate-500 hover:bg-slate-50'
                  }`}
                >
                  Perempuan
                </button>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                Tanggal Lahir <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Calendar size={16} />
                </div>
                <input
                  type="date"
                  required
                  value={dob}
                  onChange={(e) => setDob(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-500 text-sm transition"
                />
              </div>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
              Kontak / No. Telepon <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Phone size={16} />
              </div>
              <input
                type="tel"
                required
                placeholder="081234567890"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-500 text-sm placeholder:text-slate-400 transition"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
              Kelas (opsional)
            </label>
            <select
              value={kelas ?? ''}
              onChange={(e) => setKelas(e.target.value || null)}
              className="w-full pl-3 pr-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-500 text-sm transition"
            >
              <option value="">Tidak Ada Kelas</option>
              {classList.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-50 transition"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-brand-500 text-sm font-semibold text-white hover:bg-brand-600 shadow-md shadow-brand-500/20 transition"
            >
              Simpan Data
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddStudentModal;
