import type { ReactNode } from 'react';
import { Sidebar } from '../Components/Sidebar';
import { Header } from '../Components/Header';

interface MainLayoutProps {
  children: ReactNode;
  user: {
    name: string;
    role: string;
    email: string;
  };
}

export const MainLayout = ({ children, user }: MainLayoutProps) => {
  return (
    <div className="min-h-screen w-full bg-slate-50 text-slate-900 flex xl:pl-64">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header user={user} />
        <main className="flex-1 overflow-y-auto px-6 pt-20 pb-6 md:px-8 md:pt-20 md:pb-8">
          {children}
        </main>
        <footer className="border-t border-slate-200 bg-white px-6 py-4 md:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
            <p>&copy; 2024 SIPEL Admin. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <a href="#" className="hover:text-slate-600 transition">Support</a>
              <a href="#" className="hover:text-slate-600 transition">Privacy Policy</a>
              <span>Version 1.2.0</span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};
