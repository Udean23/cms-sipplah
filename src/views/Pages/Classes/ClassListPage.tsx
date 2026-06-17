import { useEffect, useState } from 'react';
import { useDebounce } from '../../../core/hooks/useDebounce';
import { useNavigate } from 'react-router-dom';
import { Search, Plus, MoreVertical, BookOpen, Users, User, ArrowRight, Filter } from 'lucide-react';
import { MainLayout } from '../../Layouts/MainLayout';
import { ClassService } from '../../../core/api/ClassService';
import type { ClassItem } from '../../../core/api/ClassService';

const getThemeForId = (name: string) => {
  const key = name.toUpperCase();
  if (key.includes('RPL')) return 'bg-yellow-100';
  if (key.includes('TKR')) return 'bg-blue-100';
  if (key.includes('TEI')) return 'bg-rose-100';
  if (key.includes('TKJ')) return 'bg-orange-100';
  return 'bg-slate-100';
};

export const ClassListPage = () => {
  const navigate = useNavigate();
  const [classes, setClasses] = useState<ClassItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [openMenuId, setOpenMenuId] = useState<number | null>(null);
  const [search, setSearch] = useState('');
  const [user, setUser] = useState<{ name: string; role: string; email: string } | null>(null);

  useEffect(() => {
    const savedUser = sessionStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    } else {
      setUser({ name: 'Admin SIPEL', role: 'Super Admin', email: 'admin@sipel.com' });
    }

    fetchClasses();
  }, []);

  const fetchClasses = () => {
    setLoading(true);
    ClassService.getClasses()
      .then((res) => {
        setClasses(res);
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  };

  const handleToggleMenu = (id: number) => {
    setOpenMenuId((current) => (current === id ? null : id));
  };

  const handleDeleteClass = async (id: number) => {
    if (confirm('Apakah Anda yakin ingin menghapus kelas ini?')) {
      try {
        await ClassService.deleteClass(id);
        setClasses((prev) => prev.filter((c) => c.id !== id));
      } catch (err) {
        console.error(err);
        alert('Gagal menghapus kelas.');
      }
    }
    setOpenMenuId(null);
  };

  const handleEditClass = (name: string) => {
    setOpenMenuId(null);
    navigate(`/classes/${name}`);
  };

  const debouncedSearch = useDebounce(search, 500);

  const filteredClasses = classes.filter(
    (c) =>
      c.name.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
      c.wali_kelas.toLowerCase().includes(debouncedSearch.toLowerCase())
  );

  const totalClasses = classes.length;
  const totalStudents = classes.reduce((sum, c) => sum + c.student_count, 0);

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
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Daftar Kelas</h1>
            <p className="text-sm text-slate-500 mt-1">Kelola data kelas, wali kelas, dan pantau statistik pelanggaran.</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                const name = prompt('Masukkan nama kelas baru (contoh: XII-RPL-1):');
                if (name) {
                  ClassService.createClass({ name })
                    .then(() => fetchClasses())
                    .catch((err) => alert(err.message || 'Gagal menambahkan kelas.'));
                }
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-brand-500 text-sm font-semibold text-white shadow-md shadow-brand-500/20 hover:bg-brand-600 transition"
            >
              <Plus size={16} />
              Tambah Kelas
            </button>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm flex items-center gap-4">
            <div className="h-11 w-11 rounded-xl bg-indigo-50 text-indigo-500 flex items-center justify-center flex-shrink-0">
              <BookOpen size={20} />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total Kelas</p>
              <h3 className="text-xl font-extrabold text-slate-900 mt-0.5">{totalClasses} Unit</h3>
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm flex items-center gap-4">
            <div className="h-11 w-11 rounded-xl bg-violet-50 text-violet-500 flex items-center justify-center flex-shrink-0">
              <Users size={20} />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total Siswa</p>
              <h3 className="text-xl font-extrabold text-slate-900 mt-0.5">{totalStudents} Siswa</h3>
            </div>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm flex gap-4">
          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
              <Search size={18} />
            </div>
            <input
              type="text"
              placeholder="Cari kelas atau nama wali kelas..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-500 text-sm bg-slate-50/50 transition font-medium"
            />
          </div>
          <button className="inline-flex items-center justify-center h-10 w-10 rounded-xl border border-slate-200 bg-white text-slate-500 hover:bg-slate-50 transition">
            <Filter size={16} />
          </button>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filteredClasses.map((c) => (
            <div
              key={c.id}
              className="relative rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden flex flex-col justify-between hover:shadow-md transition duration-200"
            >
              <div className={`h-28 w-full ${getThemeForId(c.name)} rounded-t-xl`} />

              <div className="absolute top-3 right-3 bg-white/90 w-9 h-9 rounded-full flex items-center justify-center shadow-sm">
                <button
                  onClick={() => handleToggleMenu(c.id)}
                  className="text-slate-500 hover:text-slate-700"
                  aria-label={`Opsi kelas ${c.name}`}
                >
                  <MoreVertical size={16} />
                </button>
              </div>

              {openMenuId === c.id && (
                <div className="absolute top-14 right-3 z-20 w-40 rounded-2xl border border-slate-200 bg-white shadow-lg">
                  <button
                    type="button"
                    onClick={() => handleEditClass(c.name)}
                    className="w-full px-4 py-3 text-left text-sm text-slate-700 hover:bg-slate-50"
                  >
                    Edit / Lihat Detail
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteClass(c.id)}
                    className="w-full px-4 py-3 text-left text-sm text-rose-600 hover:bg-slate-50"
                  >
                    Delete
                  </button>
                </div>
              )}

              <div className="p-5 pt-6 space-y-4">
                <h3 className="text-lg font-extrabold text-slate-900">{c.name}</h3>
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2.5 text-slate-500">
                    <User size={16} className="text-slate-400 flex-shrink-0" />
                    <span className="text-sm font-medium">Wali Kelas: {c.wali_kelas}</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-slate-500">
                    <Users size={16} className="text-slate-400 flex-shrink-0" />
                    <span className="text-sm font-medium">{c.student_count} Siswa Terdaftar</span>
                  </div>
                </div>
              </div>

              <div className="px-5 py-3.5 border-t border-slate-100 bg-white flex justify-between items-center">
                <button
                  onClick={() => navigate(`/classes/${c.name}`)}
                  className="text-sm font-semibold text-brand-500 hover:text-brand-600 flex items-center gap-1.5 transition"
                >
                  Lihat Detail
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </MainLayout>
  );
};

export default ClassListPage;
