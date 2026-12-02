import React from 'react';
import { useApp, PageId } from '../context/AppContext';
import {
  LayoutDashboard,
  ClipboardCheck,
  Users,
  GraduationCap,
  Layers,
  BookOpen,
  CreditCard,
  Calendar,
  Award,
  BarChart3,
  Bell,
  LogOut,
  X,
  RotateCcw,
  ShieldCheck
} from 'lucide-react';
import { UserRole } from '../types';

interface SidebarProps {
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

interface NavItem {
  id: PageId;
  label: string;
  icon: React.ElementType;
  roles: UserRole[];
  badge?: number;
}

export const Sidebar: React.FC<SidebarProps> = ({ mobileOpen, onCloseMobile }) => {
  const { currentUser, activePage, setActivePage, logout, notifications, resetDemoData } = useApp();

  if (!currentUser) return null;

  const unreadCount = notifications.filter((n) => !n.read).length;

  const navItems: NavItem[] = [
    {
      id: 'dashboard',
      label: 'Boshqaruv paneli',
      icon: LayoutDashboard,
      roles: ['super_admin', 'admin', 'teacher', 'student']
    },
    {
      id: 'attendance',
      label: 'Davomat (Attendance)',
      icon: ClipboardCheck,
      roles: ['super_admin', 'admin', 'teacher']
    },
    {
      id: 'students',
      label: 'O‘quvchilar',
      icon: GraduationCap,
      roles: ['super_admin', 'admin', 'teacher']
    },
    {
      id: 'teachers',
      label: 'O‘qituvchilar',
      icon: Users,
      roles: ['super_admin', 'admin']
    },
    {
      id: 'groups',
      label: 'Guruhlar',
      icon: Layers,
      roles: ['super_admin', 'admin', 'teacher']
    },
    {
      id: 'courses',
      label: 'Kurslar',
      icon: BookOpen,
      roles: ['super_admin', 'admin']
    },
    {
      id: 'payments',
      label: 'To‘lovlar va Moliya',
      icon: CreditCard,
      roles: ['super_admin', 'admin']
    },
    {
      id: 'schedule',
      label: 'Dars jadvali',
      icon: Calendar,
      roles: ['super_admin', 'admin', 'teacher', 'student']
    },
    {
      id: 'grades',
      label: 'Baholash va Vazifalar',
      icon: Award,
      roles: ['super_admin', 'admin', 'teacher', 'student']
    },
    {
      id: 'reports',
      label: 'Hisobotlar (PDF/Excel)',
      icon: BarChart3,
      roles: ['super_admin', 'admin']
    },
    {
      id: 'notifications',
      label: 'Bildirishnomalar & Bot',
      icon: Bell,
      roles: ['super_admin', 'admin', 'teacher', 'student'],
      badge: unreadCount > 0 ? unreadCount : undefined
    }
  ];

  const allowedItems = navItems.filter((item) => item.roles.includes(currentUser.role));

  const roleBadgeLabel: Record<UserRole, string> = {
    super_admin: 'Super Admin',
    admin: 'Administrator',
    teacher: 'O‘qituvchi',
    student: 'O‘quvchi'
  };

  const handleNav = (id: PageId) => {
    setActivePage(id);
    onCloseMobile();
  };

  const sidebarContent = (
    <div className="flex flex-col h-full bg-slate-900 dark:bg-slate-950 text-slate-200 border-r border-slate-800">
      {/* Brand Header */}
      <div className="p-5 flex items-center justify-between border-b border-slate-800/80">
        <div
          onClick={() => handleNav('dashboard')}
          className="flex items-center gap-3 cursor-pointer"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-violet-600 flex items-center justify-center text-white shadow-lg shadow-blue-600/30">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <div className="text-lg font-extrabold text-white tracking-tight leading-none">
              EduTizim
            </div>
            <div className="text-[10px] font-bold uppercase tracking-widest text-violet-400 mt-1">
              O‘quv Markazi CRM
            </div>
          </div>
        </div>

        <button
          onClick={onCloseMobile}
          className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Role Tag */}
      <div className="px-4 pt-4 pb-2">
        <div className="px-3 py-2 rounded-xl bg-slate-800/70 border border-slate-700/60 flex items-center justify-between">
          <span className="text-[11px] text-slate-400">Joriy rol:</span>
          <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-violet-500/20 text-violet-300 border border-violet-500/30">
            {roleBadgeLabel[currentUser.role]}
          </span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-2 space-y-1">
        {allowedItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            activePage === item.id ||
            (item.id === 'students' && activePage === 'student-profile');
          return (
            <button
              key={item.id}
              onClick={() => handleNav(item.id)}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                isActive
                  ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-md shadow-blue-600/25'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/70'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                <span>{item.label}</span>
              </div>
              {item.badge !== undefined && (
                <span className="px-1.5 py-0.5 text-[10px] font-bold rounded-full bg-rose-500 text-white">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Bottom Actions */}
      <div className="p-3 border-t border-slate-800 space-y-1.5">
        <button
          onClick={resetDemoData}
          className="w-full flex items-center gap-2.5 px-3.5 py-2 rounded-xl text-xs font-medium text-slate-400 hover:text-amber-300 hover:bg-slate-800/70 transition-colors"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Demo bazani tiklash</span>
        </button>
        <button
          onClick={logout}
          className="w-full flex items-center gap-2.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-rose-400 hover:text-rose-300 hover:bg-rose-950/40 transition-colors"
        >
          <LogOut className="w-4 h-4" />
          <span>Tizimdan chiqish</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 h-screen sticky top-0 z-30">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm"
            onClick={onCloseMobile}
          />
          <aside className="relative w-72 max-w-[80vw] h-full z-10">{sidebarContent}</aside>
        </div>
      )}
    </>
  );
};
