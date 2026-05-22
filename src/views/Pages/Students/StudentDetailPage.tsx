import { useNavigate } from 'react-router-dom';
import { GraduationCap, ShieldAlert, Search, PenLine, Shield, Calendar, User, Smartphone, MapPin, ArrowLeft } from 'lucide-react';
import { MainLayout } from '../../Layouts/MainLayout';

const studentData = {
  id: '123',
  nama: 'Ahmad Rizky Pratama',
  status: 'Siswa Aktif • TA 2023/2024',
  nis: '1209384756',
  dob: 'Jakarta, 12 Juli 2007',
  gender: 'Laki-laki',
  phone: '+62 812-3456-7890',
  address: 'Jl. Melati No. 45, Kebayoran Lama, Jakarta Selatan',
  kelas: 'Kelas XII - MIPA 4',
  waliKelas: 'Wali Kelas: Ibu Sulastri',
  totalPoin: 70,
  statusPoin: 'Status: Dalam Pemantauan (Kuning)',
  history: [
    { no: 1, type: 'Terlambat Masuk Sekolah', point: '+5', date: '2024-05-15 07:15', author: 'Budi Santoso, S.Pd.' },
    { no: 2, type: 'Tidak Memakai Atribut Lengkap', point: '+10', date: '2024-05-10 07:30', author: 'Ani Wijaya, M.Pd.' },
    { no: 3, type: 'Rambut Tidak Rapi', point: '+15', date: '2024-04-28 08:00', author: 'Budi Santoso, S.Pd.' },
    { no: 4, type: 'Membawa HP saat Pelajaran', point: '+20', date: '2024-04-12 10:45', author: 'Siti Aminah, S.Kom.' },
    { no: 5, type: 'Membolos Jam Pelajaran', point: '+25', date: '2024-03-20 13:00', author: 'Ani Wijaya, M.Pd.' },
    { no: 6, type: 'Keluar Kelas Tanpa Izin', point: '+5', date: '2024-03-05 09:20', author: 'Siti Aminah, S.Kom.' },
  ]
};

export const StudentDetailPage = () => {
  const navigate = useNavigate();
  const user = { name: 'Admin SIPEL', role: 'Super Admin', email: 'admin@sipel.com' };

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

            <h2 className="text-lg font-bold text-slate-900 text-center">{studentData.nama}</h2>
            <p className="text-xs text-brand-500 font-semibold mt-1">{studentData.status}</p>

            <div className="w-full mt-6 space-y-4">
              <div className="flex items-start gap-3 py-2 border-b border-slate-100/50">
                <div className="text-brand-500 mt-0.5">
                  <Shield size={16} />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Nomor Induk Siswa (NIS)</p>
                  <p className="text-sm font-semibold text-slate-800 mt-0.5">{studentData.nis}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 py-2 border-b border-slate-100/50">
                <div className="text-brand-500 mt-0.5">
                  <Calendar size={16} />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Tanggal Lahir</p>
                  <p className="text-sm font-semibold text-slate-800 mt-0.5">{studentData.dob}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 py-2 border-b border-slate-100/50">
                <div className="text-brand-500 mt-0.5">
                  <User size={16} />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Jenis Kelamin</p>
                  <p className="text-sm font-semibold text-slate-800 mt-0.5">{studentData.gender}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 py-2 border-b border-slate-100/50">
                <div className="text-brand-500 mt-0.5">
                  <Smartphone size={16} />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Kontak / Whatsapp</p>
                  <p className="text-sm font-semibold text-slate-800 mt-0.5">{studentData.phone}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 py-2">
                <div className="text-brand-500 mt-0.5">
                  <MapPin size={16} />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Alamat Domisili</p>
                  <p className="text-xs font-semibold text-slate-800 leading-relaxed mt-0.5">{studentData.address}</p>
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
                  <h3 className="text-lg font-bold text-slate-800 mt-0.5">{studentData.kelas}</h3>
                  <p className="text-xs text-slate-400 mt-0.5">{studentData.waliKelas}</p>
                </div>
              </div>

              <div className="relative rounded-xl border border-rose-200 bg-white p-5 shadow-sm overflow-hidden flex items-center gap-4">
                <div className="absolute top-0 left-0 w-1.5 h-full bg-rose-500" />
                <div className="h-11 w-11 rounded-xl bg-rose-50 text-rose-500 flex items-center justify-center flex-shrink-0">
                  <ShieldAlert size={20} />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total Poin Pelanggaran</p>
                  <h3 className="text-lg font-bold text-slate-800 mt-0.5">{studentData.totalPoin} Poin</h3>
                  <p className="text-xs text-rose-500 font-semibold mt-0.5">{studentData.statusPoin}</p>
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
                    {studentData.history.map((item) => (
                      <tr key={item.no} className="text-slate-700 hover:bg-slate-50/30 transition-colors">
                        <td className="py-3.5 px-2 text-xs font-semibold text-slate-400">{item.no}</td>
                        <td className="py-3.5 px-2 text-xs font-bold text-slate-800">{item.type}</td>
                        <td className="py-3.5 px-2">
                          <span className={`inline-flex px-2 py-0.5 rounded text-[10px] font-bold ${
                            Number(item.point) >= 20
                              ? 'bg-rose-50 text-rose-500'
                              : Number(item.point) >= 10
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
                  Menampilkan <span className="text-slate-700">1-6</span> dari <span className="text-slate-700">12</span> data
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
