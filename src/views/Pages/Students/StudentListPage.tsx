import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Upload, Download, Plus, Eye, Edit3, Trash2, ArrowUpDown, ChevronLeft, ChevronRight } from 'lucide-react';
import { MainLayout } from '../../Layouts/MainLayout';
import AddStudentModal from '../../Components/Modals/AddStudentModal';
import ImportCsvModal from '../../Components/Modals/ImportCsvModal';
import ConfirmDeactivateModal from '../../Components/Modals/ConfirmDeactivateModal';

const initialStudents = [
  { id: '1', nama: 'Ahmad Zaelani', nis: '2122001', kelas: 'XI-IPA-1', gender: 'Laki-laki', poin: 15, active: true },
  { id: '2', nama: 'Bella Safira', nis: '2122045', kelas: 'XI-IPS-2', gender: 'Perempuan', poin: 0, active: true },
  { id: '3', nama: 'Candra Wijaya', nis: '2122088', kelas: 'X-IPA-3', gender: 'Laki-laki', poin: 45, active: true },
  { id: '4', nama: 'Dinda Kirana', nis: '2122102', kelas: 'XI-IPA-1', gender: 'Perempuan', poin: 5, active: true },
  { id: '5', nama: 'Eko Prasetyo', nis: '2122156', kelas: 'XI-IPA-2', gender: 'Laki-laki', poin: 80, active: true },
];

export const StudentListPage = () => {
  const navigate = useNavigate();
  const [students, setStudents] = useState(initialStudents);
  const [search, setSearch] = useState('');
  const [selectedKelas, setSelectedKelas] = useState('Semua Kelas');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isImportOpen, setIsImportOpen] = useState(false);
  const [deactivateStudent, setDeactivateStudent] = useState<typeof initialStudents[0] | null>(null);

  const user = { name: 'Admin SIPEL', role: 'Super Admin', email: 'admin@sipel.com' };

  const handleAddStudent = (newStudent: { nama: string; nis: string; gender: 'Laki-laki' | 'Perempuan'; dob: string; phone: string }) => {
    const student = {
      id: String(students.length + 1),
      nama: newStudent.nama,
      nis: newStudent.nis,
      kelas: 'X-IPA-1',
      gender: newStudent.gender,
      poin: 0,
      active: true,
    };
    setStudents([...students, student]);
  };

  const handleImportCsv = (file: File) => {
    const imported = {
      id: String(students.length + 1),
      nama: file.name.split('.')[0] || 'Siswa Impor',
      nis: '2122999',
      kelas: 'X-IPA-1',
      gender: 'Laki-laki' as const,
      poin: 0,
      active: true,
    };
    setStudents([...students, imported]);
  };

  const handleConfirmDeactivate = () => {
    if (deactivateStudent) {
      setStudents(students.map(s => s.id === deactivateStudent.id ? { ...s, active: false } : s));
      setDeactivateStudent(null);
    }
  };

  const filteredStudents = students
    .filter(s => s.active)
    .filter(s => {
      const matchSearch = s.nama.toLowerCase().includes(search.toLowerCase()) || s.nis.includes(search);
      const matchKelas = selectedKelas === 'Semua Kelas' || s.kelas === selectedKelas;
      return matchSearch && matchKelas;
    })
    .sort((a, b) => {
      if (sortOrder === 'asc') return a.nama.localeCompare(b.nama);
      return b.nama.localeCompare(a.nama);
    });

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
            <button className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-600 hover:bg-slate-50 transition">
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
            <option>XI-IPA-1</option>
            <option>XI-IPA-2</option>
            <option>XI-IPS-2</option>
            <option>X-IPA-3</option>
          </select>

          <button
            onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-600 hover:bg-slate-50 transition"
          >
            <ArrowUpDown size={16} />
            Nama {sortOrder === 'asc' ? 'A-Z' : 'Z-A'}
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
                {filteredStudents.map((student, index) => (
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
                        <button className="h-8 w-8 rounded-lg border border-slate-100 flex items-center justify-center text-slate-500 hover:bg-slate-50 transition">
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
              Menampilkan <span className="text-slate-700">{filteredStudents.length}</span> dari <span className="text-slate-700">{students.length}</span> siswa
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
