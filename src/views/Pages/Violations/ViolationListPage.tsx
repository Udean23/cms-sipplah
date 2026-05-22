import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, PenLine, FileText, Calendar, AlertCircle, TrendingUp, ChevronLeft, ChevronRight, Eye, Trash2, Filter } from 'lucide-react';
import { MainLayout } from '../../Layouts/MainLayout';

const initialViolations = [
  { no: 1, name: 'Aditya Pratama', nis: '2122001', kelas: 'XII-IPA-1', type: 'Terlambat Masuk Sekolah', point: 5, date: '2024-05-20 07:15', author: 'Siti Aminah' },
  { no: 2, name: 'Bunga Citra', nis: '2122002', kelas: 'X-IPS-2', type: 'Atribut Seragam Tidak Lengkap', point: 10, date: '2024-05-20 08:00', author: 'Budi Santoso' },
  { no: 3, name: 'Deni Setiawan', nis: '2122003', kelas: 'XI-IPA-3', type: 'Perkelahian/Tawuran', point: 75, date: '2024-05-19 14:30', author: 'Siti Aminah' },
  { no: 4, name: 'Eka Putri', nis: '2122004', kelas: 'XII-IPA-1', type: 'Rambut Tidak Rapi/Gondrong', point: 15, date: '2024-05-18 09:00', author: 'Ahmad Fauzi' },
  { no: 5, name: 'Farhan Hakim', nis: '2122005', kelas: 'X-IPA-1', type: 'Terlambat Masuk Sekolah', point: 5, date: '2024-05-18 07:20', author: 'Budi Santoso' },
];

export const ViolationListPage = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [activeClassFilter, setActiveClassFilter] = useState('Semua Kelas');
  const [pointFilter, setPointFilter] = useState<'Semua' | '>=15' | '>=50'>('Semua');
  const [showFilterPanel, setShowFilterPanel] = useState(false);
  const [deletedIds, setDeletedIds] = useState<number[]>([]);
  const [page, setPage] = useState(1);
  const pageSize = 5;

  const user = { name: 'Admin SIPEL', role: 'Super Admin', email: 'admin@sipel.com' };

  useEffect(() => {
    setPage(1);
  }, [search, activeClassFilter, pointFilter]);

  const filteredViolations = initialViolations
    .filter(v => !deletedIds.includes(v.no))
    .filter(v => {
      const matchSearch = v.name.toLowerCase().includes(search.toLowerCase()) || v.nis.includes(search) || v.type.toLowerCase().includes(search.toLowerCase());
      const matchClass = activeClassFilter === 'Semua Kelas' || v.kelas.startsWith(activeClassFilter.split(' ')[0]);
      const matchPoint =
        pointFilter === 'Semua' ||
        (pointFilter === '>=15' && v.point >= 15) ||
        (pointFilter === '>=50' && v.point >= 50);
      return matchSearch && matchClass && matchPoint;
    });

  const pageCount = Math.max(1, Math.ceil(filteredViolations.length / pageSize));
  const displayedViolations = filteredViolations.slice((page - 1) * pageSize, page * pageSize);
  const startItem = displayedViolations.length === 0 ? 0 : (page - 1) * pageSize + 1;
  const endItem = (page - 1) * pageSize + displayedViolations.length;

  const handleDeactivate = (no: number) => {
    setDeletedIds((prev) => [...prev, no]);
  };

  return (
    <MainLayout user={user}>
      <div className="mx-auto w-full max-w-7xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Daftar Pelanggaran Siswa</h1>
            <p className="text-sm text-slate-500 mt-1">Kelola data seluruh siswa dan pantau poin pelanggaran mereka secara real-time.</p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm flex items-center justify-between">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Pelanggaran Hari Ini</p>
              <h3 className="text-2xl font-extrabold text-slate-900">12 Kasus</h3>
              <p className="text-xs text-slate-400 flex items-center gap-1">
                <span className="text-rose-500 font-semibold flex items-center">▲ 5%</span> dari kemarin
              </p>
            </div>
            <div className="h-11 w-11 rounded-xl bg-blue-50 text-blue-500 flex items-center justify-center flex-shrink-0">
              <AlertCircle size={20} />
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm flex items-center justify-between">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Poin Akumulasi</p>
              <h3 className="text-2xl font-extrabold text-slate-900">245 Pts</h3>
              <p className="text-xs text-slate-400 flex items-center gap-1">
                <span className="text-emerald-500 font-semibold flex items-center">▲ 12%</span> dari kemarin
              </p>
            </div>
            <div className="h-11 w-11 rounded-xl bg-rose-50 text-rose-500 flex items-center justify-center flex-shrink-0">
              <TrendingUp size={20} />
            </div>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4">
          <div className="grid gap-4 md:grid-cols-[1fr_auto_auto]">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Search size={18} />
              </div>
              <input
                type="text"
                placeholder="Cari nama siswa..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-brand-500 text-sm bg-slate-50/50 transition"
              />
            </div>
            <button
              onClick={() => setShowFilterPanel(prev => !prev)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-600 hover:bg-slate-50 transition"
            >
              <Filter size={16} />
              Filter
            </button>
            <button
              onClick={() => navigate('/violations/new')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-500 text-sm font-semibold text-white shadow-md shadow-brand-500/20 hover:bg-brand-600 transition"
            >
              <PenLine size={16} />
              Catat Pelanggaran
            </button>
          </div>

          {showFilterPanel && (
            <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-sm font-semibold text-slate-600">Filter Poin:</span>
                {['Semua', '>=15', '>=50'].map((filter) => (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setPointFilter(filter as 'Semua' | '>=15' | '>=50')}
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

          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-400 pt-2 border-t border-slate-100">
            <span className="uppercase tracking-wider mr-2 text-[10px]">Aktif :</span>
            {['Semua Kelas', 'X - Semua', 'XI - Semua', 'XII - Semua'].map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveClassFilter(filter)}
                className={`px-3 py-1.5 rounded-lg border transition ${
                  activeClassFilter === filter
                    ? 'border-brand-500 bg-brand-50/50 text-brand-600 font-bold'
                    : 'border-slate-200 text-slate-500 bg-white hover:bg-slate-50'
                }`}
              >
                {filter}
              </button>
            ))}
            <button
              onClick={() => {
                setActiveClassFilter('Semua Kelas');
                setPointFilter('Semua');
                setSearch('');
              }}
              className="text-brand-500 hover:underline pl-2 font-bold"
            >
              Atur Ulang
            </button>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200/80 bg-white shadow-sm overflow-hidden">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-6 py-5 border-b border-slate-100 bg-slate-50/20">
            <div>
              <h2 className="text-base font-bold text-slate-900">Registri Pelanggaran Siswa</h2>
              <p className="text-xs text-slate-400 mt-0.5">Menampilkan 5 entri terbaru dari total 1.240 data.</p>
            </div>
            <div className="flex items-center gap-3">
              <button className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-600 hover:bg-slate-50 transition">
                <FileText size={14} />
                Ekspor PDF
              </button>
              <button className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-600 hover:bg-slate-50 transition">
                <Calendar size={14} />
                Mei 2024
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/50 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  <th className="px-6 py-4">No</th>
                  <th className="px-6 py-4">Nama Siswa</th>
                  <th className="px-6 py-4">Kelas</th>
                  <th className="px-6 py-4">Jenis Pelanggaran</th>
                  <th className="px-6 py-4">Poin</th>
                  <th className="px-6 py-4">Tanggal & Waktu</th>
                  <th className="px-6 py-4">Dicatat Oleh</th>
                  <th className="px-6 py-4 text-center">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {displayedViolations.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="px-6 py-12 text-center text-sm text-slate-500">
                      Tidak ada pelanggaran yang cocok dengan filter saat ini.
                    </td>
                  </tr>
                ) : (
                  displayedViolations.map((v, i) => (
                    <tr key={v.no} className="hover:bg-slate-50/30 transition-colors text-slate-700">
                      <td className="px-6 py-4 text-sm text-slate-500 font-medium">{startItem + i}</td>
                      <td className="px-6 py-4">
                        <div>
                          <p className="font-bold text-slate-800 text-sm">{v.name}</p>
                          <p className="text-xs text-slate-400 font-medium mt-0.5">NIS: {v.nis}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-500 font-semibold">{v.kelas}</td>
                      <td className="px-6 py-4 text-sm font-bold text-slate-800">{v.type}</td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex px-2 py-0.5 rounded text-[10px] font-bold ${
                          v.point >= 50
                            ? 'bg-rose-50 text-rose-500'
                            : v.point >= 15
                            ? 'bg-orange-50 text-orange-500'
                            : 'bg-brand-50 text-brand-600'
                        }`}>
                          {v.point}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-400 font-medium">{v.date}</td>
                      <td className="px-6 py-4 text-sm text-slate-600 font-bold">{v.author}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-center gap-1.5">
                          <button
                            onClick={() => navigate(`/students`)}
                            className="h-8 w-8 rounded-lg border border-slate-100 flex items-center justify-center text-brand-500 hover:bg-brand-50 transition"
                          >
                            <Eye size={16} />
                          </button>
                          <button
                            onClick={() => handleDeactivate(v.no)}
                            className="h-8 w-8 rounded-lg border border-slate-100 flex items-center justify-center text-rose-500 hover:bg-rose-50 transition"
                          >
                            <Trash2 size={16} />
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
              Menampilkan <span className="text-slate-700">{startItem}</span> sampai <span className="text-slate-700">{endItem}</span> dari <span className="text-slate-700">{filteredViolations.length}</span> data
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setPage(prev => Math.max(prev - 1, 1))}
                className="h-8 w-8 rounded-lg border border-slate-200 flex items-center justify-center text-slate-400 hover:bg-slate-50 transition disabled:opacity-50"
                disabled={page === 1}
              >
                <ChevronLeft size={16} />
              </button>
              {Array.from({ length: pageCount }, (_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setPage(index + 1)}
                  className={`h-8 w-8 rounded-lg flex items-center justify-center text-xs font-bold transition ${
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
                className="h-8 w-8 rounded-lg border border-slate-200 flex items-center justify-center text-slate-400 hover:bg-slate-50 transition disabled:opacity-50"
                disabled={page === pageCount}
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default ViolationListPage;
