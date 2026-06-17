import { useEffect, useState } from 'react';
import { useDebounce } from '../../../core/hooks/useDebounce';
import { Search, Plus, Edit, Trash2, Filter } from 'lucide-react';
import { MainLayout } from '../../Layouts/MainLayout';
import { ViolationService } from '../../../core/api/ViolationService';
import type { ViolationCategoryItem } from '../../../core/api/ViolationService';

export const ViolationCategoryPage = () => {
  const [categories, setCategories] = useState<ViolationCategoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [pointFilter, setPointFilter] = useState<'Semua' | '<=5' | '<=10' | '<=15' | '<=50'>('Semua');
  const [showFilterPanel, setShowFilterPanel] = useState(false);
  const [page, setPage] = useState(1);
  const pageSize = 5;
  const [user, setUser] = useState<{ name: string; role: string; email: string } | null>(null);

  useEffect(() => {
    const savedUser = sessionStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    } else {
      setUser({ name: 'Admin SIPEL', role: 'Super Admin', email: 'admin@sipel.com' });
    }
  }, []);

  const debouncedSearch = useDebounce(search, 500);

  useEffect(() => {
    fetchCategories(debouncedSearch);
  }, [debouncedSearch, pointFilter]);

  const fetchCategories = (searchTerm = '') => {
    setLoading(true);
    ViolationService.getCategories({
      search: searchTerm,
      point_filter: pointFilter === 'Semua' ? undefined : pointFilter
    })
      .then((res) => {
        setCategories(res);
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  };

  const handleDelete = async (id: number) => {
    if (confirm('Apakah Anda yakin ingin menghapus kategori ini?')) {
      try {
        await ViolationService.deleteCategory(id);
        fetchCategories();
      } catch (err) {
        alert('Gagal menghapus kategori pelanggaran.');
      }
    }
  };

  const filteredCategories = categories; // Di-filter di backend

  const pageCount = Math.max(1, Math.ceil(filteredCategories.length / pageSize));
  const paginatedCategories = filteredCategories.slice((page - 1) * pageSize, page * pageSize);
  const startItem = paginatedCategories.length === 0 ? 0 : (page - 1) * pageSize + 1;
  const endItem = (page - 1) * pageSize + paginatedCategories.length;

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
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Kategori Pelanggaran</h1>
          <p className="text-sm text-slate-500 mt-1">Kelola parameter skor dan jenis tindakan tidak disiplin siswa.</p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4">
          <div className="grid gap-4 md:grid-cols-[1fr_auto_auto]">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Search size={18} />
              </div>
              <input
                type="text"
                placeholder="Cari nama atau deskripsi..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-500 text-sm bg-slate-50/55 transition"
              />
            </div>
            <button
              type="button"
              onClick={() => setShowFilterPanel(prev => !prev)}
              className="inline-flex items-center justify-center h-10 w-10 rounded-xl border border-slate-200 bg-white text-slate-500 hover:bg-slate-50 transition"
            >
              <Filter size={16} />
            </button>
            <button
              onClick={() => {
                const name = prompt('Masukkan nama kategori pelanggaran baru:');
                if (!name) return;
                const pointStr = prompt('Masukkan poin pelanggaran (angka):');
                if (!pointStr) return;
                const point = parseInt(pointStr, 10);
                if (isNaN(point)) {
                  alert('Poin harus berupa angka.');
                  return;
                }
                const desc = prompt('Masukkan deskripsi kategori (opsional):') || '';
                ViolationService.createCategory({ name, point, desc })
                  .then(() => fetchCategories())
                  .catch((err) => alert(err.message || 'Gagal menambahkan kategori.'));
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-500 text-sm font-semibold text-white shadow-md shadow-brand-500/20 hover:bg-brand-600 transition"
            >
              <Plus size={16} />
              Tambah Kategori
            </button>
          </div>
        </div>

        {showFilterPanel && (
          <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-sm font-semibold text-slate-600">Filter Poin:</span>
              {['Semua', '<=5', '<=10', '<=15', '<=50'].map((filter) => (
                <button
                  key={filter}
                  onClick={() => setPointFilter(filter as 'Semua' | '<=5' | '<=10' | '<=15' | '<=50')}
                  className={`px-3 py-2 rounded-xl border text-sm font-semibold transition ${
                    pointFilter === filter
                      ? 'border-brand-500 bg-brand-50 text-brand-600'
                      : 'border-slate-200 text-slate-500 bg-white hover:bg-slate-100'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="rounded-xl border border-slate-200/80 bg-white shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/50 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  <th className="px-6 py-4">No</th>
                  <th className="px-6 py-4">Nama Kategori</th>
                  <th className="px-6 py-4">Poin</th>
                  <th className="px-6 py-4">Deskripsi</th>
                  <th className="px-6 py-4 text-center">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {paginatedCategories.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-12 text-center text-sm text-slate-500">
                      Tidak ada kategori pelanggaran yang cocok dengan filter saat ini.
                    </td>
                  </tr>
                ) : (
                  paginatedCategories.map((c, i) => (
                    <tr key={c.id} className="hover:bg-slate-50/30 transition-colors text-slate-700">
                      <td className="px-6 py-4 text-sm text-slate-500 font-medium">{startItem + i}</td>
                      <td className="px-6 py-4 text-sm font-bold text-slate-800">{c.name}</td>
                      <td className="px-6 py-4">
                        <span className="inline-flex px-2.5 py-1 rounded text-xs font-bold bg-brand-50 text-brand-600">
                          {c.point}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-500 max-w-md truncate">{c.desc}</td>
                      <td className="px-6 py-4">
                      <div className="flex items-center justify-center gap-2.5">
                        <button className="h-8 w-8 rounded-lg border border-slate-100 flex items-center justify-center text-slate-500 hover:bg-slate-50 transition">
                          <Edit size={14} />
                        </button>
                        <button
                          onClick={() => handleDelete(c.id)}
                          className="h-8 w-8 rounded-lg border border-slate-100 flex items-center justify-center text-rose-500 hover:bg-rose-50 transition"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                )))}
              </tbody>
            </table>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-6 py-4 border-t border-slate-100">
            <span className="text-xs font-semibold text-slate-400">
              Menampilkan {startItem} sampai {endItem} dari {filteredCategories.length} kategori pelanggaran
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPage(prev => Math.max(prev - 1, 1))}
                className="px-3.5 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-500 hover:bg-slate-50 transition disabled:opacity-50"
                disabled={page === 1}
              >
                Sebelumnya
              </button>
              {Array.from({ length: pageCount }, (_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setPage(index + 1)}
                  className={`h-7 w-7 rounded-lg flex items-center justify-center text-xs font-bold transition ${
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
                className="px-3.5 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-500 hover:bg-slate-50 transition disabled:opacity-50"
                disabled={page === pageCount}
              >
                Selanjutnya
              </button>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default ViolationCategoryPage;
