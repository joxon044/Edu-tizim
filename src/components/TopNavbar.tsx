import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Menu,
  Search,
  Sun,
  Moon,
  Bell,
  ChevronDown,
  Shield,
  UserCheck,
  GraduationCap,
  Briefcase
} from 'lucide-react';
import { UserRole } from '../types';

interface TopNavbarProps {
  onOpenMobileSidebar: () => void;
}

export const TopNavbar: React.FC<TopNavbarProps> = ({ onOpenMobileSidebar }) => {
  const {
    currentUser,
    darkMode,
    toggleDarkMode,
    globalSearch,
    setGlobalSearch,
    notifications,
    setActivePage,
    loginAsRole
  } = useApp();

  const [roleMenuOpen, setRoleMenuOpen] = useState(false);

  if (!currentUser) return null;

  const unreadCount = notifications.filter((n) => !n.read).length;

  const roles: { id: UserRole; label: string; desc: string; icon: React.ElementType; color: string }[] = [
    {
      id: 'super_admin',
      label: 'Super Admin',
      desc: 'To‘liq tizim nazorati',
      icon: Shield,
      color: 'text-violet-600 bg-violet-50 dark:bg-violet-950/60 dark:text-violet-300'
    },
    {
      id: 'admin',
      label: 'Admin',
      desc: 'Markaz boshqaruvi',
      icon: Briefcase,
      color: 'text-blue-600 bg-blue-50 dark:bg-blue-950/60 dark:text-blue-300'
    },
    {
      id: 'teacher',
      label: 'Teacher (Ustoz)',
      desc: 'Guruhlar, davomat, baho',
      icon: UserCheck,
      color: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/60 dark:text-emerald-300'
    },
    {
      id: 'student',
      label: 'Student (O‘quvchi)',
      desc: 'Kabinet, to‘lov, jadval',
      icon: GraduationCap,
      color: 'text-amber-600 bg-amber-50 dark:bg-amber-950/60 dark:text-amber-300'
    }
  ];

  return (
    <header className="sticky top-0 z-20 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-4 sm:px-6 py-3">
      <div className="flex items-center justify-between gap-4">
        {/* Left: Mobile menu + Global Search */}
        <div className="flex items-center gap-3 flex-1 max-w-md">
          <button
            onClick={onOpenMobileSidebar}
            className="lg:hidden p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={globalSearch}
              onChange={(e) => setGlobalSearch(e.target.value)}
              placeholder="O‘quvchi, guruh, telefon bo‘yicha qidirish..."
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-transparent focus:border-blue-500 focus:bg-white dark:focus:bg-slate-900 text-xs text-slate-800 dark:text-slate-100 focus:outline-none transition-all"
            />
          </div>
        </div>

        {/* Right: Role switcher, Dark mode, Notifications, User */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Quick Role Switcher */}
          <div className="relative">
            <button
              onClick={() => setRoleMenuOpen(!roleMenuOpen)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 transition-colors"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span className="hidden sm:inline">Rolni almashtirish:</span>
              <span className="font-bold text-blue-700 dark:text-blue-400">
                {roles.find((r) => r.id === currentUser.role)?.label}
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>

            {roleMenuOpen && (
              <div className="absolute right-0 mt-2 w-64 bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 p-2 z-50">
                <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Demo rollar (1 bosishda kirish)
                </div>
                {roles.map((r) => {
                  const Icon = r.icon;
                  const active = currentUser.role === r.id;
                  return (
                    <button
                      key={r.id}
                      onClick={() => {
                        loginAsRole(r.id);
                        setRoleMenuOpen(false);
                      }}
                      className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-left transition-colors ${
                        active
                          ? 'bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300'
                          : 'hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200'
                      }`}
                    >
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${r.color}`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold">{r.label}</div>
                        <div className="text-[10px] text-slate-400">{r.desc}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Dark / Light Mode Toggle */}
          <button
            onClick={toggleDarkMode}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
            title={darkMode ? 'Yorug‘ rejim' : 'Tungi rejim'}
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Notifications Bell */}
          <button
            onClick={() => setActivePage('notifications')}
            className="relative p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
            title="Bildirishnomalar"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Profile */}
          <div className="flex items-center gap-2.5 pl-2 border-l border-slate-200 dark:border-slate-800">
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="w-8 h-8 rounded-full object-cover ring-2 ring-blue-500/30"
            />
            <div className="hidden md:block">
              <div className="text-xs font-bold text-slate-800 dark:text-slate-100 leading-tight">
                {currentUser.name}
              </div>
              <div className="text-[10px] text-slate-400">{currentUser.email}</div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
