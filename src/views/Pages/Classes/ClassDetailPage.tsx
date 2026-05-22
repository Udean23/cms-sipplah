import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Search, Plus, Upload, Download, MoreVertical, UserX, SlidersHorizontal, Users, User, ArrowLeft } from 'lucide-react';
import { MainLayout } from '../../Layouts/MainLayout';
import ImportCsvModal from '../../Components/Modals/ImportCsvModal';

const initialStudents = [
  { no: 1, name: 'Ahmad Fauzi', nis: '12204501', gender: 'Laki-laki', status: 'Aktif' },
  { no: 2, name: 'Siti Aminah', nis: '12204502', gender: 'Perempuan', status: 'Aktif' },
  { no: 3, name: 'Budi Santoso', nis: '12204503', gender: 'Laki-laki', status: 'Aktif' },
  { no: 4, name: 'Laraswati Putri', nis: '12204504', gender: 'Perempuan', status: 'Aktif' },
  { no: 5, name: 'Diki Hermawan', nis: '12204505', gender: 'Laki-laki', status: 'Aktif' },
  { no: 6, name: 'Rina Kartika', nis: '12204506', gender: 'Perempuan', status: 'Aktif' },
  { no: 7, name: 'Eko Prasetyo', nis: '12204507', gender: 'Laki-laki', status: 'Aktif' },
  { no: 8, name: 'Dewi Lestari', nis: '12204508', gender: 'Perempuan', status: 'Aktif' },
];

export const ClassDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [students, setStudents] = useState(initialStudents);
  const [search, setSearch] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<'Semua' | 'Aktif' | 'Nonaktif'>('Semua');
  const [selectedGender, setSelectedGender] = useState<'Semua' | 'Laki-laki' | 'Perempuan'>('Semua');
  const [showFilterPanel, setShowFilterPanel] = useState(false);
  const [isImportOpen, setIsImportOpen] = useState(false);
  const [page, setPage] = useState(1);
  const pageSize = 5;
  const user = { name: 'Admin SIPEL', role: 'Super Admin', email: 'admin@sipel.com' };

  const classId = id || 'XII IPA 1';

  const handleDelete = (no: number) => {
    setStudents((prev) => prev.filter(s => s.no !== no));
  };

  const filteredStudents = students
    .filter(s =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.nis.includes(search)
    )
    .filter(s => selectedStatus === 'Semua' || s.status === selectedStatus)
    .filter(s => selectedGender === 'Semua' || s.gender === selectedGender);

  useEffect(() => {
    setPage(1);
  }, [search, selectedStatus, selectedGender]);

  const pageCount = Math.max(1, Math.ceil(filteredStudents.length / pageSize));
  const displayedStudents = filteredStudents.slice((page - 1) * pageSize, page * pageSize);
  const startItem = displayedStudents.length === 0 ? 0 : (page - 1) * pageSize + 1;
  const endItem = (page - 1) * pageSize + displayedStudents.length;

  const maleCount = students.filter(s => s.gender === 'Laki-laki').length;
  const femaleCount = students.filter(s => s.gender === 'Perempuan').length;
  const totalStudents = students.length;

  const handleImportCsv = (file: File) => {
    const name = file.name.split('.')[0] || 'Siswa Impor';
    setStudents((prev) => [
      ...prev,
      {
        no: prev.length + 1,
        name,
        nis: `1220450${prev.length + 1}`,
        gender: 'Laki-laki',
        status: 'Aktif',
      },
    ]);
  };

  return (
    <MainLayout user={user}>
      <div className="mx-auto w-full max-w-7xl space-y-6">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-400">
            <span className="cursor-pointer hover:text-slate-600" onClick={() => navigate('/classes')}>Manajemen Data</span>
            <span>/</span>
            <span className="text-slate-600 font-bold">Kelas {classId}</span>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/classes')}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 transition"
            >
              <ArrowLeft size={16} />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Daftar Siswa Kelas</h1>
            </div>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total Siswa</p>
              <h3 className="text-2xl font-extrabold text-slate-900 mt-1">{totalStudents}</h3>
            </div>
            <div className="h-11 w-11 rounded-xl bg-blue-50 text-blue-500 flex items-center justify-center flex-shrink-0">
              <Users size={20} />
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Laki-laki</p>
              <h3 className="text-2xl font-extrabold text-slate-900 mt-1">{maleCount}</h3>
            </div>
            <div className="h-11 w-11 rounded-xl bg-indigo-50 text-indigo-500 flex items-center justify-center flex-shrink-0">
              <User size={20} />
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Perempuan</p>
              <h3 className="text-2xl font-extrabold text-slate-900 mt-1">{femaleCount}</h3>
            </div>
            <div className="h-11 w-11 rounded-xl bg-rose-50 text-rose-500 flex items-center justify-center flex-shrink-0">
              <User size={20} />
            </div>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4">
          <div className="grid gap-4 md:grid-cols-[1fr_auto_auto_auto_auto]">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Search size={18} />
              </div>
              <input
                type="text"
                placeholder="Cari nama atau NIS siswa..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-500 text-sm bg-slate-50/50 transition font-medium"
              />
            </div>
            <button
              onClick={() => setShowFilterPanel(prev => !prev)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-600 hover:bg-slate-50 transition"
            >
              <SlidersHorizontal size={16} />
              Filter Data
            </button>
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
            <button className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-brand-500 text-sm font-semibold text-white shadow-md shadow-brand-500/20 hover:bg-brand-600 transition">
              <Plus size={16} />
              Tambah Siswa
            </button>
          </div>

          {showFilterPanel && (
            <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-semibold text-slate-600">Status:</span>
                  {['Semua', 'Aktif', 'Nonaktif'].map((status) => (
                    <button
                      key={status}
                      type="button"
                      onClick={() => setSelectedStatus(status as 'Semua' | 'Aktif' | 'Nonaktif')}
                      className={`px-3 py-2 rounded-xl border text-sm font-semibold transition ${
                        selectedStatus === status
                          ? 'border-brand-500 bg-brand-50 text-brand-600'
                          : 'border-slate-200 text-slate-500 bg-white hover:bg-slate-100'
                      }`}
                    >
                      {status}
                    </button>
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-semibold text-slate-600">Gender:</span>
                  {['Semua', 'Laki-laki', 'Perempuan'].map((gender) => (
                    <button
                      key={gender}
                      type="button"
                      onClick={() => setSelectedGender(gender as 'Semua' | 'Laki-laki' | 'Perempuan')}
                      className={`px-3 py-2 rounded-xl border text-sm font-semibold transition ${
                        selectedGender === gender
                          ? 'border-brand-500 bg-brand-50 text-brand-600'
                          : 'border-slate-200 text-slate-500 bg-white hover:bg-slate-100'
                      }`}
                    >
                      {gender}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
          </div>

        <div className="rounded-xl border border-slate-200/80 bg-white shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/50 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  <th className="px-6 py-4">No</th>
                  <th className="px-6 py-4">Nama Lengkap</th>
                  <th className="px-6 py-4">NIS</th>
                  <th className="px-6 py-4">Gender</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-center">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {displayedStudents.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-6 py-12 text-center text-sm text-slate-500">
                      Tidak ada siswa yang cocok dengan filter saat ini.
                    </td>
                  </tr>
                ) : (
                  displayedStudents.map((s, i) => (
                    <tr key={s.no} className="hover:bg-slate-50/30 transition-colors text-slate-700">
                      <td className="px-6 py-4 text-sm text-slate-500 font-medium">{startItem + i}</td>
                      <td className="px-6 py-4 text-sm font-bold text-slate-800">{s.name}</td>
                      <td className="px-6 py-4">
                        <span className="px-2.5 py-1 text-xs font-semibold text-slate-500 bg-slate-100 rounded-md">
                          {s.nis}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex px-3 py-1 rounded-full text-xs font-bold ${
                          s.gender === 'Laki-laki'
                            ? 'bg-blue-50 text-blue-600 border border-blue-100'
                            : 'bg-rose-50 text-rose-600 border border-rose-100'
                        }`}>
                          {s.gender}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-500 font-medium">
                        <span className={`inline-flex items-center gap-1.5 ${s.status === 'Aktif' ? 'text-emerald-600' : 'text-rose-600'}`}>
                          <span className={`h-2 w-2 rounded-full ${s.status === 'Aktif' ? 'bg-emerald-500' : 'bg-rose-500'}`} />
                          {s.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-center gap-2.5">
                          <button className="h-8 w-8 rounded-lg border border-slate-100 flex items-center justify-center text-slate-400 hover:bg-slate-50 transition">
                            <MoreVertical size={14} />
                          </button>
                          <button
                            onClick={() => handleDelete(s.no)}
                            className="h-8 w-8 rounded-lg border border-slate-100 flex items-center justify-center text-rose-500 hover:bg-rose-50 transition"
                          >
                            <UserX size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-6 py-4 border-t border-slate-100">
            <span className="text-xs font-semibold text-slate-400">
              Menampilkan {startItem} sampai {endItem} dari {filteredStudents.length} siswa terdaftar
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setPage(prev => Math.max(prev - 1, 1))}
                className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-500 hover:bg-slate-50 transition disabled:opacity-50"
                disabled={page === 1}
              >
                Sebelumnya
              </button>
              {Array.from({ length: pageCount }, (_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setPage(index + 1)}
                  className={`h-7 w-7 rounded-lg flex items-center justify-center text-xs font-semibold transition ${
                    page === index + 1
                      ? 'bg-brand-500 text-white'
                      : 'border border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {index + 1}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setPage(prev => Math.min(prev + 1, pageCount))}
                className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-500 hover:bg-slate-50 transition disabled:opacity-50"
                disabled={page === pageCount}
              >
                Selanjutnya
              </button>
            </div>
          </div>
        </div>
      </div>

      <ImportCsvModal
        isOpen={isImportOpen}
        onClose={() => setIsImportOpen(false)}
        onImport={handleImportCsv}
      />
    </MainLayout>
  );
};

export default ClassDetailPage;
