import { useEffect, useState } from 'react';
import { useDebounce } from '../../../core/hooks/useDebounce';
import { useParams, useNavigate } from 'react-router-dom';
import { GraduationCap, ShieldAlert, Search, PenLine, Shield, Calendar, User, Smartphone, MapPin, ArrowLeft } from 'lucide-react';
import { MainLayout } from '../../Layouts/MainLayout';
import { StudentService } from '../../../core/api/StudentService';
import type { StudentDetail } from '../../../core/api/StudentService';

export const StudentDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [student, setStudent] = useState<StudentDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [user, setUser] = useState<{ name: string; role: string; email: string } | null>(null);

  useEffect(() => {
    const savedUser = sessionStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    } else {
      setUser({ name: 'Admin SIPEL', role: 'Super Admin', email: 'admin@sipel.com' });
    }

    if (id) {
      StudentService.getStudentDetail(id)
        .then((res) => {
          setStudent(res);
        })
        .catch((err) => console.error(err))
        .finally(() => setLoading(false));
    }
  }, [id]);

  if (loading || !user || !student) {
    return (
      <div className="min-h-screen w-full flex items-center justify-center bg-slate-50">
        <div className="animate-spin h-10 w-10 rounded-full border-b-2 border-brand-500" />
      </div>
    );
  }

  const debouncedSearch = useDebounce(search, 500);

  const filteredHistory = student.history.filter((item) =>
    item.type.toLowerCase().includes(debouncedSearch.toLowerCase())
  );

  return (
    <MainLayout user={user}>
      <div className="mx-auto w-full max-w-7xl space-y-6">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/students')}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 transition"
          >
            <ArrowLeft size={16} />
          </button>
          <div>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">Detail Profil Siswa</h1>
            <p className="text-xs text-slate-500">Lihat informasi detail dan riwayat akumulasi poin pelanggaran siswa.</p>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_2fr]">
          <div className="rounded-xl border border-slate-200/80 bg-white p-6 shadow-sm flex flex-col items-center">
            <div className="h-28 w-28 rounded-2xl border border-slate-100 flex items-center justify-center bg-slate-50 mb-4 text-slate-800">
              <GraduationCap size={48} />
            </div>

            <h2 className="text-lg font-bold text-slate-900 text-center">{student.nama}</h2>
            <p className="text-xs text-brand-500 font-semibold mt-1">{student.status}</p>

            <div className="w-full mt-6 space-y-4">
              <div className="flex items-start gap-3 py-2 border-b border-slate-100/50">
                <div className="text-brand-500 mt-0.5">
                  <Shield size={16} />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Nomor Induk Siswa (NIS)</p>
                  <p className="text-sm font-semibold text-slate-800 mt-0.5">{student.nis}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 py-2 border-b border-slate-100/50">
                <div className="text-brand-500 mt-0.5">
                  <Calendar size={16} />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Tanggal Lahir</p>
                  <p className="text-sm font-semibold text-slate-800 mt-0.5">{student.dob}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 py-2 border-b border-slate-100/50">
                <div className="text-brand-500 mt-0.5">
                  <User size={16} />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Jenis Kelamin</p>
                  <p className="text-sm font-semibold text-slate-800 mt-0.5">{student.gender}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 py-2 border-b border-slate-100/50">
                <div className="text-brand-500 mt-0.5">
                  <Smartphone size={16} />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Kontak / Whatsapp</p>
                  <p className="text-sm font-semibold text-slate-800 mt-0.5">{student.phone}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 py-2">
                <div className="text-brand-500 mt-0.5">
                  <MapPin size={16} />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Alamat Domisili</p>
                  <p className="text-xs font-semibold text-slate-800 leading-relaxed mt-0.5">{student.address}</p>
                </div>
              </div>
            </div>

            <button className="w-full mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-brand-500 py-3 text-sm font-semibold text-white shadow-md shadow-brand-500/20 hover:bg-brand-600 transition">
              <PenLine size={16} />
              Ubah Data Profil
            </button>
          </div>

          <div className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="relative rounded-xl border border-brand-200 bg-white p-5 shadow-sm overflow-hidden flex items-center gap-4">
                <div className="absolute top-0 left-0 w-1.5 h-full bg-brand-500" />
                <div className="h-11 w-11 rounded-xl bg-brand-50 text-brand-500 flex items-center justify-center flex-shrink-0">
                  <GraduationCap size={20} />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Nama Kelas</p>
                  <h3 className="text-lg font-bold text-slate-800 mt-0.5">{student.kelas}</h3>
                  <p className="text-xs text-slate-400 mt-0.5">{student.waliKelas}</p>
                </div>
              </div>

              <div className="relative rounded-xl border border-rose-200 bg-white p-5 shadow-sm overflow-hidden flex items-center gap-4">
                <div className="absolute top-0 left-0 w-1.5 h-full bg-rose-500" />
                <div className="h-11 w-11 rounded-xl bg-rose-50 text-rose-500 flex items-center justify-center flex-shrink-0">
                  <ShieldAlert size={20} />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total Poin Pelanggaran</p>
                  <h3 className="text-lg font-bold text-slate-800 mt-0.5">{student.totalPoin} Poin</h3>
                  <p className="text-xs text-rose-500 font-semibold mt-0.5">{student.statusPoin}</p>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200/80 bg-white p-6 shadow-sm space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h2 className="text-base font-bold text-slate-900">Riwayat Pelanggaran</h2>
                  <p className="text-xs text-slate-400 mt-0.5">Menampilkan catatan perilaku siswa terbaru</p>
                </div>
                <div className="relative max-w-xs w-full">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <Search size={16} />
                  </div>
                  <input
                    type="text"
                    placeholder="Cari jenis pelanggaran..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:border-brand-500 text-xs placeholder:text-slate-400 transition"
                  />
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-100 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                      <th className="py-3 px-2">No</th>
                      <th className="py-3 px-2">Jenis Pelanggaran</th>
                      <th className="py-3 px-2">Poin</th>
                      <th className="py-3 px-2">Tanggal & Waktu</th>
                      <th className="py-3 px-2">Dicatat Oleh</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredHistory.map((item) => (
                      <tr key={item.id} className="text-slate-700 hover:bg-slate-50/30 transition-colors">
                        <td className="py-3.5 px-2 text-xs font-semibold text-slate-400">{item.no}</td>
                        <td className="py-3.5 px-2 text-xs font-bold text-slate-800">{item.type}</td>
                        <td className="py-3.5 px-2">
                          <span className={`inline-flex px-2 py-0.5 rounded text-[10px] font-bold ${
                            Number(item.point.replace('+', '')) >= 20
                              ? 'bg-rose-50 text-rose-500'
                              : Number(item.point.replace('+', '')) >= 10
                              ? 'bg-orange-50 text-orange-500'
                              : 'bg-brand-50/50 text-brand-600'
                          }`}>
                            {item.point}
                          </span>
                        </td>
                        <td className="py-3.5 px-2 text-xs font-medium text-slate-400 italic">{item.date}</td>
                        <td className="py-3.5 px-2 text-xs font-semibold text-slate-700">{item.author}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-slate-100">
                <span className="text-xs font-semibold text-slate-400">
                  Menampilkan <span className="text-slate-700">{filteredHistory.length}</span> data pelanggaran
                </span>
                <div className="flex items-center gap-2">
                  <button className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-500 hover:bg-slate-50 transition">
                    Sebelumnya
                  </button>
                  <button className="h-7 w-7 rounded-lg bg-brand-500 text-white flex items-center justify-center text-xs font-bold">
                    1
                  </button>
                  <button className="h-7 w-7 rounded-lg border border-slate-200 flex items-center justify-center text-xs font-semibold text-slate-600 hover:bg-slate-50 transition">
                    2
                  </button>
                  <button className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 transition">
                    Selanjutnya &gt;
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default StudentDetailPage;
