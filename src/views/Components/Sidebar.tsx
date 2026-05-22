import { LayoutDashboard, Users, BookOpen, ShieldAlert, LogOut } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

const navGroups = [
  {
    title: 'Utama',
    items: [
      { label: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
      { label: 'Daftar Kelas', icon: BookOpen, path: '/classes' },
      { label: 'Daftar Siswa', icon: Users, path: '/students' },
    ],
  },
  {
    title: 'Pelanggaran',
    items: [
      { label: 'Daftar Pelanggaran', icon: ShieldAlert, path: '/violations' },
      { label: 'Kategori Pelanggaran', icon: ShieldAlert, path: '/violations/categories' },
    ],
  },
];

export const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    sessionStorage.removeItem('user');
    navigate('/');
  };

  return (
    <aside className="hidden xl:flex flex-col w-64 bg-white border-r border-slate-200 fixed top-0 left-0 bottom-0 z-30">
      <div className="px-6 py-5 border-b border-slate-100">
        <div className="flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-lg bg-brand-500 text-white flex items-center justify-center">
            <LayoutDashboard size={18} />
          </div>
          <span className="text-base font-bold tracking-tight text-slate-800">
            SIPEL <span className="text-brand-500">Admin</span>
          </span>
        </div>
      </div>

      <nav className="flex-1 px-3 py-5 space-y-4">
        {navGroups.map((group) => (
          <div key={group.title}>
            <p className="px-3 pb-2 text-[11px] uppercase tracking-[0.18em] font-semibold text-slate-400">
              {group.title}
            </p>
            <div className="space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => navigate(item.path)}
                    className={`group w-full text-left rounded-lg px-3 py-2.5 flex items-center gap-3 text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? 'bg-brand-500 text-white shadow-md shadow-brand-500/25'
                        : 'text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <Icon size={18} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="px-3 pb-5">
        <button
          type="button"
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-rose-500 hover:bg-rose-50 transition"
          onClick={handleLogout}
        >
          <LogOut size={18} />
          <span>Keluar</span>
        </button>
      </div>
    </aside>
  );
};
