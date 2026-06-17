import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, AlertTriangle, UserX, BarChart3, MoreHorizontal, PenLine } from 'lucide-react';
import { MainLayout } from '../../Layouts/MainLayout';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from 'chart.js';
import { Bar, Doughnut } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement);

import { DashboardService } from '../../../core/api/DashboardService';
import type { DashboardData } from '../../../core/api/DashboardService';

const avatarColors = [
  'from-violet-400 to-violet-600',
  'from-emerald-400 to-emerald-600',
  'from-amber-400 to-amber-600',
  'from-sky-400 to-sky-600',
  'from-rose-400 to-rose-600',
];

const monthlyTrendOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false },
    tooltip: {
      backgroundColor: '#1e293b',
      titleFont: { family: 'Inter', size: 12 },
      bodyFont: { family: 'Inter', size: 13, weight: 600 as const },
      padding: 10,
      cornerRadius: 8,
      displayColors: false,
    },
  },
  scales: {
    y: {
      beginAtZero: true,
      ticks: {
        font: { family: 'Inter', size: 11 },
        color: '#94a3b8',
      },
      grid: {
        color: '#f1f5f9',
      },
      border: { display: false },
    },
    x: {
      ticks: {
        font: { family: 'Inter', size: 11 },
        color: '#94a3b8',
      },
      grid: { display: false },
      border: { display: false },
    },
  },
};

const categoryDoughnutOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false },
    tooltip: {
      backgroundColor: '#1e293b',
      titleFont: { family: 'Inter', size: 12 },
      bodyFont: { family: 'Inter', size: 13, weight: 600 as const },
      padding: 10,
      cornerRadius: 8,
      callbacks: {
        label: (context: { parsed: number }) => ` ${context.parsed} kasus`,
      },
    },
  },
};

const classViolationOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false },
    tooltip: {
      backgroundColor: '#1e293b',
      titleFont: { family: 'Inter', size: 12 },
      bodyFont: { family: 'Inter', size: 13, weight: 600 as const },
      padding: 10,
      cornerRadius: 8,
      displayColors: false,
    },
  },
  scales: {
    y: {
      beginAtZero: true,
      ticks: {
        font: { family: 'Inter', size: 11 },
        color: '#94a3b8',
      },
      grid: { color: '#f1f5f9' },
      border: { display: false },
    },
    x: {
      ticks: {
        font: { family: 'Inter', size: 10 },
        color: '#94a3b8',
        maxRotation: 0,
      },
      grid: { display: false },
      border: { display: false },
    },
  },
};

export const DashboardPage = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<{ name: string; role: string; email: string } | null>(null);
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = sessionStorage.getItem('user');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch {
        setUser({ name: 'Administrator', role: 'Super Admin', email: 'admin@sekolah.sch.id' });
      }
    } else {
      navigate('/');
      return;
    }

    DashboardService.getDashboardData()
      .then((res) => {
        setData(res);
      })
      .catch((err) => {
        console.error(err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [navigate]);

  if (!user || loading || !data) {
    return (
      <div className="min-h-screen w-full flex items-center justify-center bg-slate-50">
        <div className="animate-spin h-10 w-10 rounded-full border-b-2 border-brand-500" />
      </div>
    );
  }

  const firstName = user.name.split(' ')[0] || 'Budi';

  const stats = [
    {
      title: 'TOTAL SISWA',
      value: data.total_students.toLocaleString('id-ID'),
      detail: 'Siswa terdaftar aktif',
      icon: Users,
      iconBg: 'bg-blue-50',
      iconColor: 'text-blue-500',
    },
    {
      title: 'PELANGGARAN BULAN INI',
      value: data.violations_this_month.toString(),
      detail: 'Kasus dicatat',
      icon: AlertTriangle,
      iconBg: 'bg-amber-50',
      iconColor: 'text-amber-500',
    },
    {
      title: 'BELUM PUNYA KELAS',
      value: data.students_without_class.toString(),
      detail: 'Membutuhkan penempatan segera',
      icon: UserX,
      iconBg: 'bg-violet-50',
      iconColor: 'text-violet-500',
    },
    {
      title: 'TOTAL PELANGGARAN',
      value: data.total_violations.toString(),
      detail: 'Sejak awal semester',
      icon: BarChart3,
      iconBg: 'bg-brand-50',
      iconColor: 'text-brand-500',
    },
  ];

  const monthlyTrendData = {
    labels: data.monthly_trends.labels,
    datasets: [
      {
        data: data.monthly_trends.data,
        backgroundColor: '#7c6cf0',
        borderRadius: 6,
        borderSkipped: false,
        barPercentage: 0.55,
        categoryPercentage: 0.7,
      },
    ],
  };

  const categoryDoughnutData = {
    labels: data.category_distribution.labels,
    datasets: [
      {
        data: data.category_distribution.data,
        backgroundColor: ['#6366f1', '#f59e0b', '#ef4444', '#22c55e', '#ec4899', '#3b82f6'],
        borderWidth: 0,
        cutout: '65%',
        spacing: 2,
      },
    ],
  };

  const classViolationData = {
    labels: data.class_violations.labels,
    datasets: [
      {
        data: data.class_violations.data,
        backgroundColor: '#7c6cf0',
        borderRadius: 6,
        borderSkipped: false,
        barPercentage: 0.5,
        categoryPercentage: 0.75,
      },
    ],
  };

  // Legend dinamis untuk category doughnut
  const colors = ['#6366f1', '#f59e0b', '#ef4444', '#22c55e', '#ec4899', '#3b82f6'];
  const categoryLegend = data.category_distribution.labels.map((label, idx) => ({
    label,
    color: colors[idx % colors.length] || '#cbd5e1',
  }));

  return (
    <MainLayout user={user}>
      <div className="mx-auto w-full max-w-7xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Dashboard Overview</h1>
            <p className="mt-1 text-sm text-slate-500">
              Selamat datang kembali, {firstName}. Berikut adalah ringkasan data kedisiplinan hari ini.
            </p>
          </div>
          <button
            onClick={() => navigate('/violations/new')}
            type="button"
            className="inline-flex items-center gap-2 rounded-lg bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-brand-500/25 hover:bg-brand-600 transition-colors"
          >
            <PenLine size={16} />
            Catat Pelanggaran
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-sm hover:shadow-md transition-shadow duration-200"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] uppercase tracking-widest text-slate-400 font-semibold leading-tight">
                      {item.title}
                    </p>
                    <div className="flex items-baseline gap-2 mt-2">
                      <h3 className="text-3xl font-bold text-slate-900">{item.value}</h3>
                    </div>
                  </div>
                  <div className={`flex-shrink-0 inline-flex h-10 w-10 items-center justify-center rounded-xl ${item.iconBg}`}>
                    <Icon size={20} className={item.iconColor} />
                  </div>
                </div>
                <p className="mt-2 text-xs text-slate-400">{item.detail}</p>
              </div>
            );
          })}
        </div>

        <div className="grid gap-6 xl:grid-cols-[1.4fr_0.6fr]">
          <section className="rounded-xl border border-slate-200/80 bg-white p-6 shadow-sm">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-base font-bold text-slate-900">Kenaikan Pelanggaran</h2>
                <p className="text-xs text-slate-400 mt-0.5">Data akumulasi 6 bulan terakhir</p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 bg-slate-50 px-3 py-1.5 rounded-md">
                Semester Ganjil 2026/2027
              </span>
            </div>
            <div className="mt-6 h-64">
              <Bar data={monthlyTrendData} options={monthlyTrendOptions} />
            </div>
          </section>

          <section className="rounded-xl border border-slate-200/80 bg-white p-6 shadow-sm">
            <div>
              <h2 className="text-base font-bold text-slate-900">Kategori Pelanggaran</h2>
              <p className="text-xs text-slate-400 mt-0.5">Distribusi berdasarkan jenis kasus</p>
            </div>
            <div className="mt-4 flex flex-col items-center">
              <div className="h-48 w-48">
                <Doughnut data={categoryDoughnutData} options={categoryDoughnutOptions} />
              </div>
              <div className="mt-5 grid grid-cols-2 gap-x-6 gap-y-2 w-full">
                {categoryLegend.map((item) => (
                  <div key={item.label} className="flex items-center gap-2">
                    <span
                      className="inline-block h-2.5 w-2.5 rounded-full flex-shrink-0"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="text-xs text-slate-500">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>

        <section className="rounded-xl border border-slate-200/80 bg-white p-6 shadow-sm">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-base font-bold text-slate-900">Kelas dengan Pelanggaran Tertinggi</h2>
              <p className="text-xs text-slate-400 mt-0.5">Data akumulasi pelanggaran siswa</p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 bg-slate-50 px-3 py-1.5 rounded-md">
              Semester Ganjil 2026/2027
            </span>
          </div>
          <div className="mt-6 h-64">
            {data.class_violations.labels.length === 0 ? (
              <div className="h-full flex items-center justify-center text-sm text-slate-400">
                Tidak ada data pelanggaran kelas
              </div>
            ) : (
              <Bar data={classViolationData} options={classViolationOptions} />
            )}
          </div>
        </section>

        <section className="rounded-xl border border-slate-200/80 bg-white p-6 shadow-sm">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-slate-900">Top 5 Pelanggar Terbanyak</h2>
              <p className="text-xs text-slate-400 mt-0.5">Siswa yang membutuhkan bimbingan konseling segera</p>
            </div>
            <button
              onClick={() => navigate('/students')}
              type="button"
              className="text-xs font-semibold text-brand-500 hover:text-brand-600 transition whitespace-nowrap"
            >
              Lihat Semua Siswa
            </button>
          </div>

          <div className="mt-5 hidden sm:grid grid-cols-[2fr_1fr_1.5fr_1fr_0.5fr] gap-4 px-4 py-2 text-xs font-semibold text-slate-400 uppercase tracking-wider border-b border-slate-100">
            <span>Siswa</span>
            <span>Kelas</span>
            <span>Pelanggaran Terakhir</span>
            <span className="text-center">Total Poin</span>
            <span className="text-center">Aksi</span>
          </div>

          <div className="divide-y divide-slate-100">
            {data.top_offenders.map((student, index) => (
              <div
                key={student.id}
                className="grid grid-cols-1 sm:grid-cols-[2fr_1fr_1.5fr_1fr_0.5fr] gap-4 items-center px-4 py-3.5 hover:bg-slate-50/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className={`h-9 w-9 rounded-full bg-gradient-to-br ${avatarColors[index % avatarColors.length]} text-white grid place-items-center text-xs font-semibold flex-shrink-0`}>
                    {student.name.charAt(0)}
                  </div>
                  <span className="text-sm font-semibold text-slate-800">{student.name}</span>
                </div>
                <span className="text-sm text-slate-500">{student.kelas}</span>
                <span className="text-sm text-slate-500">{student.issue}</span>
                <div className="flex justify-center">
                  <span className={`inline-flex items-center justify-center h-8 min-w-[3rem] px-3 rounded-full text-xs font-bold text-white ${
                    student.points >= 100 ? 'bg-rose-500' :
                    student.points >= 80 ? 'bg-amber-500' :
                    'bg-brand-500'
                  }`}>
                    {student.points}
                  </span>
                </div>
                <div className="flex justify-center">
                  <button
                    onClick={() => navigate(`/students/${student.id}`)}
                    type="button"
                    className="h-8 w-8 rounded-lg border border-slate-200 flex items-center justify-center text-slate-400 hover:text-slate-600 hover:border-slate-300 transition"
                  >
                    <MoreHorizontal size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </MainLayout>
  );
};

export default DashboardPage;
