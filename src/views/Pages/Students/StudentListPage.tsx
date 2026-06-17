import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Upload, Download, Plus, Eye, Edit3, Trash2, ArrowUpDown, ChevronLeft, ChevronRight } from 'lucide-react';
import { MainLayout } from '../../Layouts/MainLayout';
import AddStudentModal from '../../Components/Modals/AddStudentModal';
import ImportCsvModal from '../../Components/Modals/ImportCsvModal';
import ConfirmDeactivateModal from '../../Components/Modals/ConfirmDeactivateModal';
import { StudentService } from '../../../core/api/StudentService';
import type { StudentItem } from '../../../core/api/StudentService';
import { ClassService } from '../../../core/api/ClassService';

export const StudentListPage = () => {
  const navigate = useNavigate();
  const [students, setStudents] = useState<StudentItem[]>([]);
  const [classList, setClassList] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedKelas, setSelectedKelas] = useState('Semua Kelas');
  const [sortBy, setSortBy] = useState<'name' | 'poin'>('name');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isImportOpen, setIsImportOpen] = useState(false);
  const [deactivateStudent, setDeactivateStudent] = useState<StudentItem | null>(null);
  const [user, setUser] = useState<{ name: string; role: string; email: string } | null>(null);

  useEffect(() => {
    const savedUser = sessionStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    } else {
      setUser({ name: 'Admin SIPEL', role: 'Super Admin', email: 'admin@sipel.com' });
    }

    ClassService.getClasses()
      .then((res) => {
        setClassList(res.map((c) => c.name));
      })
      .catch((err) => console.error(err));
  }, []);

  useEffect(() => {
    const handler = setTimeout(() => fetchStudents(), 500);
    return () => clearTimeout(handler);
  }, [selectedKelas, search, sortBy, sortOrder]);

  const fetchStudents = () => {
    setLoading(true);
    StudentService.getStudents({
      class: selectedKelas,
      search,
      sort_by: sortBy,
      sort_order: sortOrder,
    })
      .then((res) => {
        setStudents(res);
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  };

  const handleAddStudent = async (newStudent: { nama: string; nis: string; gender: 'Laki-laki' | 'Perempuan'; dob: string; phone: string; kelas?: string | null }) => {
    try {
      await StudentService.createStudent({
        nama: newStudent.nama,
        nis: newStudent.nis,
        gender: newStudent.gender,
        kelas: newStudent.kelas ?? null,
        dob: newStudent.dob,
        phone: newStudent.phone,
        address: '-',
      });
      alert('Siswa berhasil ditambahkan.');
      setIsAddOpen(false);
      fetchStudents();
    } catch (err: any) {
      alert(err.message || 'Gagal menambahkan siswa.');
    }
  };

  const handleExport = async () => {
    try {
      const blob = await StudentService.exportCsv();
      const url = window.URL.createObjectURL(blob as any);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'students_export.csv';
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      alert('Gagal mengekspor CSV.');
    }
  };

  const handleImportCsv = async (file: File) => {
    try {
      await StudentService.importCsv(file);
      alert('Berhasil mengimpor CSV siswa.');
      setIsImportOpen(false);
      fetchStudents();
    } catch (err: any) {
      alert(err.message || 'Gagal mengimpor CSV.');
    }
  };

  const handleConfirmDeactivate = async () => {
    if (deactivateStudent) {
      try {
        await StudentService.deactivateStudent(deactivateStudent.id);
        alert('Siswa berhasil dinonaktifkan.');
        setDeactivateStudent(null);
        fetchStudents();
      } catch (err) {
        alert('Gagal menonaktifkan siswa.');
      }
    }
  };

  const toggleSortOrder = () => {
    if (sortBy === 'name') {
      setSortBy('poin');
      setSortOrder('desc');
    } else {
      setSortBy('name');
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    }
  };

  const handleMoveStudent = async (studentId: string, currentClass: string) => {
    const target = prompt('Pindahkan siswa ke kelas (kosongkan untuk hapus kelas):', currentClass === 'Tidak Ada Kelas' ? '' : currentClass);
    if (target === null) return; // cancel
    try {
      await StudentService.updateStudent(studentId, { kelas: target || null });
      alert('Siswa berhasil dipindahkan.');
      fetchStudents();
    } catch (err) {
      alert('Gagal memindahkan siswa.');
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
      <div className="mx-auto w-full max-w-7xl space-y-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Manajemen Siswa</h1>
            <p className="text-sm text-slate-500 mt-1">Kelola data seluruh siswa dan pantau poin pelanggaran mereka secara real-time.</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsImportOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-600 hover:bg-slate-50 transition"
            >
              <Upload size={16} />
              Impor CSV
            </button>
            <button onClick={handleExport} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-600 hover:bg-slate-50 transition">
              <Download size={16} />
              Ekspor
            </button>
            <button
              onClick={() => setIsAddOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-brand-500 text-sm font-semibold text-white shadow-md shadow-brand-500/20 hover:bg-brand-600 transition"
            >
              <Plus size={16} />
              Tambah Siswa
            </button>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-[1fr_auto_auto]">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <Search size={18} />
            </div>
            <input
              type="text"
              placeholder="Cari nama atau NIS siswa..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-500 text-sm placeholder:text-slate-400 bg-white transition"
            />
          </div>

          <select
            value={selectedKelas}
            onChange={(e) => setSelectedKelas(e.target.value)}
            className="px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600 bg-white focus:outline-none focus:border-brand-500 min-w-[150px] transition"
          >
            <option>Semua Kelas</option>
            {classList.map((cls) => (
              <option key={cls} value={cls}>
                {cls}
              </option>
            ))}
          </select>

          <button
            onClick={toggleSortOrder}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-600 hover:bg-slate-50 transition"
          >
            <ArrowUpDown size={16} />
            Urut: {sortBy === 'name' ? 'Nama (A-Z)' : 'Poin (Tertinggi)'}
          </button>
        </div>

        <div className="rounded-xl border border-slate-200/80 bg-white shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/50 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  <th className="px-6 py-4">No</th>
                  <th className="px-6 py-4">Nama Lengkap</th>
                  <th className="px-6 py-4">NIS</th>
                  <th className="px-6 py-4">Kelas</th>
                  <th className="px-6 py-4">Jenis Kelamin</th>
                  <th className="px-6 py-4">Poin</th>
                  <th className="px-6 py-4 text-center">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {students.map((student, index) => (
                  <tr key={student.id} className="hover:bg-slate-50/30 transition-colors">
                    <td className="px-6 py-4 text-sm text-slate-500 font-medium">{index + 1}</td>
                    <td className="px-6 py-4 text-sm font-bold text-slate-800">{student.nama}</td>
                    <td className="px-6 py-4 text-sm text-slate-500 font-medium">{student.nis}</td>
                    <td className="px-6 py-4">
                      <span className="inline-flex px-2.5 py-1 text-xs font-bold text-slate-500 bg-slate-100 rounded-full">
                        {student.kelas}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-500 font-medium">{student.gender}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center justify-center h-7 min-w-[2.5rem] px-2.5 rounded-full text-xs font-bold text-white ${
                        student.poin >= 80 ? 'bg-rose-500' :
                        student.poin >= 45 ? 'bg-orange-500' :
                        student.poin >= 15 ? 'bg-amber-500' :
                        'bg-emerald-500'
                      }`}>
                        {student.poin}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => navigate(`/students/${student.id}`)}
                          className="h-8 w-8 rounded-lg border border-slate-100 flex items-center justify-center text-brand-500 hover:bg-brand-50 transition"
                        >
                          <Eye size={16} />
                        </button>
                        <button onClick={() => handleMoveStudent(student.id, student.kelas)} className="h-8 w-8 rounded-lg border border-slate-100 flex items-center justify-center text-slate-500 hover:bg-slate-50 transition">
                          <Edit3 size={16} />
                        </button>
                        <button
                          onClick={() => setDeactivateStudent(student)}
                          className="h-8 w-8 rounded-lg border border-slate-100 flex items-center justify-center text-rose-500 hover:bg-rose-50 transition"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-6 py-4 border-t border-slate-100">
            <span className="text-xs font-semibold text-slate-400">
              Menampilkan <span className="text-slate-700">{students.length}</span> siswa terdaftar
            </span>
            <div className="flex items-center gap-1.5">
              <button className="h-8 w-8 rounded-lg border border-slate-200 flex items-center justify-center text-slate-400 hover:bg-slate-50 transition disabled:opacity-50" disabled>
                <ChevronLeft size={16} />
              </button>
              <button className="h-8 w-8 rounded-lg bg-brand-500 text-white flex items-center justify-center text-xs font-bold shadow-md shadow-brand-500/20">
                1
              </button>
              <button className="h-8 w-8 rounded-lg border border-slate-200 flex items-center justify-center text-xs font-bold text-slate-600 hover:bg-slate-50 transition">
                2
              </button>
              <button className="h-8 w-8 rounded-lg border border-slate-200 flex items-center justify-center text-xs font-bold text-slate-600 hover:bg-slate-50 transition">
                3
              </button>
              <span className="px-1 text-slate-400">...</span>
              <button className="h-8 w-8 rounded-lg border border-slate-200 flex items-center justify-center text-xs font-bold text-slate-600 hover:bg-slate-50 transition">
                12
              </button>
              <button className="h-8 w-8 rounded-lg border border-slate-200 flex items-center justify-center text-slate-400 hover:bg-slate-50 transition">
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <AddStudentModal
        isOpen={isAddOpen}
        onClose={() => setIsAddOpen(false)}
        onAdd={handleAddStudent}
        classList={classList}
      />

      <ImportCsvModal
        isOpen={isImportOpen}
        onClose={() => setIsImportOpen(false)}
        onImport={handleImportCsv}
      />

      <ConfirmDeactivateModal
        isOpen={deactivateStudent !== null}
        onClose={() => setDeactivateStudent(null)}
        onConfirm={handleConfirmDeactivate}
        studentName={deactivateStudent?.nama || ''}
        nis={deactivateStudent?.nis || ''}
        kelas={deactivateStudent?.kelas || ''}
      />
    </MainLayout>
  );
};

export default StudentListPage;
