import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Plus, MoreVertical, BookOpen, Users, User, ArrowRight, Filter } from 'lucide-react';
import { MainLayout } from '../../Layouts/MainLayout';

const initialClasses = [
  { id: 'X-TKR-1', waliKelas: 'Drs. Supardi, M.P', siswa: 32, theme: 'border-t-sky-500 bg-sky-50/10' },
  { id: 'X-TSM-2', waliKelas: 'Siti Aminah, S.Pd', siswa: 30, theme: 'border-t-emerald-500 bg-emerald-50/10' },
  { id: 'X-TKR-3', waliKelas: 'Budi Hartono, S.S', siswa: 35, theme: 'border-t-violet-500 bg-violet-50/10' },
  { id: 'XI-TKR-1', waliKelas: 'Rina Wijaya, M.Si', siswa: 28, theme: 'border-t-blue-500 bg-blue-50/10' },
  { id: 'XI-RPL-2', waliKelas: 'Ahmad Fauzi, S.P', siswa: 29, theme: 'border-t-amber-500 bg-amber-50/10' },
  { id: 'XII-RPL-3', waliKelas: 'Lilik Handayani, M.Pd', siswa: 31, theme: 'border-t-rose-500 bg-rose-50/10' },
  { id: 'XII-RPL-2', waliKelas: 'Eko Prasetyo, S.H', siswa: 33, theme: 'border-t-yellow-500 bg-yellow-50/10' },
  { id: 'X-TKJ-4', waliKelas: 'Diana Putri, S.Pd', siswa: 32, theme: 'border-t-indigo-500 bg-indigo-50/10' },
];

const getThemeForId = (id: string) => {
  const key = id.toUpperCase();
  if (key.includes('RPL')) return 'bg-yellow-100';
  if (key.includes('TKR')) return 'bg-blue-100';
  if (key.includes('TEI')) return 'bg-rose-100';
  if (key.includes('TKJ')) return 'bg-orange-100';
  return 'bg-slate-100';
};

export const ClassListPage = () => {
  const navigate = useNavigate();
  const [classes, setClasses] = useState(initialClasses);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const user = { name: 'Admin SIPEL', role: 'Super Admin', email: 'admin@sipel.com' };

  const handleToggleMenu = (id: string) => {
    setOpenMenuId((current) => (current === id ? null : id));
  };

  const handleDeleteClass = (id: string) => {
    setClasses((prev) => prev.filter((c) => c.id !== id));
    setOpenMenuId(null);
  };

  const handleEditClass = (id: string) => {
    setOpenMenuId(null);
    navigate(`/classes/${id}`);
  };

  const filteredClasses = classes.filter(c =>
    c.id.toLowerCase().includes(search.toLowerCase()) ||
    c.waliKelas.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <MainLayout user={user}>
      <div className="mx-auto w-full max-w-7xl space-y-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Daftar Kelas</h1>
            <p className="text-sm text-slate-500 mt-1">Kelola data kelas, wali kelas, dan pantau statistik pelanggaran.</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-brand-500 text-sm font-semibold text-white shadow-md shadow-brand-500/20 hover:bg-brand-600 transition">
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
              <h3 className="text-xl font-extrabold text-slate-900 mt-0.5">24 Unit</h3>
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm flex items-center gap-4">
            <div className="h-11 w-11 rounded-xl bg-violet-50 text-violet-500 flex items-center justify-center flex-shrink-0">
              <Users size={20} />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total Siswa</p>
              <h3 className="text-xl font-extrabold text-slate-900 mt-0.5">768 Siswa</h3>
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
              <div className={`h-28 w-full ${getThemeForId(c.id)} rounded-t-xl`} />

              <div className="absolute top-3 right-3 bg-white/90 w-9 h-9 rounded-full flex items-center justify-center shadow-sm">
                <button
                  onClick={() => handleToggleMenu(c.id)}
                  className="text-slate-500 hover:text-slate-700"
                  aria-label={`Opsi kelas ${c.id}`}
                >
                  <MoreVertical size={16} />
                </button>
              </div>

              {openMenuId === c.id && (
                <div className="absolute top-14 right-3 z-20 w-40 rounded-2xl border border-slate-200 bg-white shadow-lg">
                  <button
                    type="button"
                    onClick={() => handleEditClass(c.id)}
                    className="w-full px-4 py-3 text-left text-sm text-slate-700 hover:bg-slate-50"
                  >
                    Edit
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
                <h3 className="text-lg font-extrabold text-slate-900">{c.id}</h3>
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2.5 text-slate-500">
                    <User size={16} className="text-slate-400 flex-shrink-0" />
                    <span className="text-sm font-medium">Wali Kelas: {c.waliKelas}</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-slate-500">
                    <Users size={16} className="text-slate-400 flex-shrink-0" />
                    <span className="text-sm font-medium">{c.siswa} Siswa Terdaftar</span>
                  </div>
                </div>
              </div>

              <div className="px-5 py-3.5 border-t border-slate-100 bg-white flex justify-between items-center">
                <button
                  onClick={() => navigate(`/classes/${c.id}`)}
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
