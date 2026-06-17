import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Info, Check, AlertCircle, ArrowLeft } from 'lucide-react';
import { MainLayout } from '../../Layouts/MainLayout';
import { ClassService } from '../../../core/api/ClassService';
import { StudentService } from '../../../core/api/StudentService';
import { ViolationService } from '../../../core/api/ViolationService';

export const AddViolationPage = () => {
  const navigate = useNavigate();
  
  const [classes, setClasses] = useState<string[]>([]);
  const [students, setStudents] = useState<string[]>([]);
  const [violationTypes, setViolationTypes] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  const [selectedClass, setSelectedClass] = useState('');
  const [selectedStudent, setSelectedStudent] = useState('');
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [description, setDescription] = useState('');
  const [user, setUser] = useState<{ name: string; role: string; email: string } | null>(null);

  useEffect(() => {
    const savedUser = sessionStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    } else {
      setUser({ name: 'Admin SIPEL', role: 'Super Admin', email: 'admin@sipel.com' });
    }

    Promise.all([
      ClassService.getClasses(),
      StudentService.getStudents(),
      ViolationService.getCategories(),
    ])
      .then(([classList, studentList, categoryList]) => {
        const clsNames = classList.map((c) => c.name);
        setClasses(clsNames);
        if (clsNames.length > 0) setSelectedClass(clsNames[0]);

        const stdNames = studentList.map((s) => s.nama);
        setStudents(stdNames);
        if (stdNames.length > 0) setSelectedStudent(stdNames[0]);

        setViolationTypes(categoryList.map((c) => c.name));
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  // Filter siswa berdasarkan kelas yang dipilih
  useEffect(() => {
    if (!selectedClass) return;
    StudentService.getStudents({ class: selectedClass })
      .then((res) => {
        const names = res.map((s) => s.nama);
        setStudents(names);
        if (names.length > 0) {
          setSelectedStudent(names[0]);
        } else {
          setSelectedStudent('');
        }
      })
      .catch((err) => console.error(err));
  }, [selectedClass]);

  const handleSelectViolation = (type: string) => {
    if (type && !selectedTypes.includes(type)) {
      setSelectedTypes([...selectedTypes, type]);
    }
  };

  const handleRemoveViolation = (type: string) => {
    setSelectedTypes(selectedTypes.filter(t => t !== type));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStudent) {
      alert('Pilih siswa terlebih dahulu.');
      return;
    }
    if (selectedTypes.length === 0) {
      alert('Pilih minimal satu jenis pelanggaran.');
      return;
    }

    try {
      await ViolationService.createViolation({
        student_name: selectedStudent,
        violation_types: selectedTypes,
        description,
      });
      alert('Catatan pelanggaran berhasil disimpan!');
      navigate('/violations');
    } catch (err: any) {
      alert(err.message || 'Gagal menyimpan catatan pelanggaran.');
    }
  };

  if (loading || !user) {
    return (
      <div className="min-h-screen w-full flex items-center justify-center bg-slate-50">
        <div className="animate-spin h-10 w-10 rounded-full border-b-2 border-brand-500" />
      </div>
    );
  }

  return (
    <MainLayout user={user}>
      <div className="mx-auto w-full max-w-4xl space-y-6">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/violations')}
            type="button"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 transition"
          >
            <ArrowLeft size={16} />
          </button>
          <div>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">Tambah Catatan Pelanggaran</h1>
            <p className="text-xs text-slate-500">Catat data kedisiplinan siswa secara akurat ke dalam sistem.</p>
          </div>
        </div>

        <form onSubmit={handleSave} className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden divide-y divide-slate-100">
          <div className="px-6 py-5 flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-slate-900">Formulir Input Pelanggaran</h2>
              <p className="text-xs text-slate-400 mt-0.5">Pastikan data siswa sudah sesuai sebelum menyimpan.</p>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-brand-50 text-brand-600 text-xs font-bold">
              <Check size={12} />
              Input Baru
            </span>
          </div>

          <div className="p-6 space-y-6">
            <div className="space-y-4">
              <h3 className="text-xs font-bold text-brand-500 uppercase tracking-widest flex items-center gap-2">
                <User size={16} />
                DATA IDENTITAS SISWA
              </h3>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">Kelas</label>
                <select
                  value={selectedClass}
                  onChange={(e) => setSelectedClass(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-500 text-sm bg-slate-50/50 transition font-medium"
                >
                  {classes.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">Nama Siswa</label>
                <select
                  value={selectedStudent}
                  onChange={(e) => setSelectedStudent(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-500 text-sm bg-slate-50/50 transition font-medium"
                >
                  {students.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            </div>

            <div className="space-y-4 pt-4 border-t border-slate-100">
              <h3 className="text-xs font-bold text-brand-500 uppercase tracking-widest flex items-center gap-2">
                <Info size={16} />
                RINCIAN PELANGGARAN
              </h3>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">Jenis Pelanggaran (Multi-select)</label>
                <select
                  onChange={(e) => handleSelectViolation(e.target.value)}
                  defaultValue=""
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-500 text-sm bg-slate-50/50 transition font-medium"
                >
                  <option value="" disabled>Tambah Jenis Pelanggaran...</option>
                  {violationTypes.map((type) => <option key={type} value={type}>{type}</option>)}
                </select>
                {selectedTypes.length > 0 && (
                  <div className="flex flex-wrap gap-2 p-3 border border-slate-100 rounded-xl bg-slate-50/30 mt-2">
                    {selectedTypes.map((type) => (
                      <span key={type} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-slate-200 text-xs font-semibold text-slate-600">
                        {type}
                        <button
                          type="button"
                          onClick={() => handleRemoveViolation(type)}
                          className="hover:text-rose-500 text-slate-400 font-bold ml-1 text-[10px]"
                        >
                          ✕
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">Keterangan Tambahan</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Tuliskan detail kejadian, waktu, atau catatan tambahan lainnya di sini..."
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-500 text-sm placeholder:text-slate-400 bg-slate-50/50 transition"
                />
              </div>
              <p className="text-[10px] text-slate-400 flex items-center gap-1.5 italic font-medium">
                <Info size={12} />
                Catatan ini akan tersimpan dalam riwayat permanen siswa.
              </p>
            </div>
          </div>

          <div className="px-6 py-4 flex items-center justify-end gap-3 bg-slate-50/30">
            <button
              onClick={() => navigate('/violations')}
              type="button"
              className="px-5 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600 bg-white hover:bg-slate-50 transition"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-brand-500 text-sm font-semibold text-white shadow-md shadow-brand-500/20 hover:bg-brand-600 transition"
            >
              Simpan Catatan
            </button>
          </div>
        </form>

        <div className="rounded-xl border border-brand-100 bg-brand-50/20 p-5 flex items-start gap-4">
          <AlertCircle size={20} className="text-brand-500 flex-shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h4 className="text-xs font-bold text-brand-600">Informasi Penting</h4>
            <p className="text-xs text-slate-500 leading-relaxed font-medium">
              Data yang sudah disimpan akan otomatis dikalkulasi ke dalam poin pelanggaran siswa. Jika terdapat kesalahan input, silakan hubungi Koordinator Kesiswaan untuk koreksi data.
            </p>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default AddViolationPage;
