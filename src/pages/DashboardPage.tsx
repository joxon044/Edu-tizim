import React from 'react';
import { useApp } from '../context/AppContext';
import {
  Users,
  GraduationCap,
  Layers,
  Calendar,
  CheckCircle2,
  XCircle,
  Wallet,
  AlertCircle,
  BookOpen,
  ClipboardCheck,
  Award,
  Bell,
  Clock,
  TrendingUp
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { MONTHLY_FINANCE_DATA } from '../data/mockData';

const TODAY = '2026-12-02';

export const DashboardPage: React.FC = () => {
  const {
    currentUser,
    students,
    teachers,
    groups,
    courses,
    attendance,
    payments,
    schedule,
    grades,
    homeworks,
    notifications,
    setActivePage
  } = useApp();

  if (!currentUser) return null;

  // =========================================================================
  // 1. STUDENT DASHBOARD
  // =========================================================================
  if (currentUser.role === 'student') {
    const student = students.find((s) => s.id === currentUser.studentId) || students[0];
    const group = groups.find((g) => g.id === student?.groupId);
    const course = courses.find((c) => c.id === student?.courseId);
    const teacher = teachers.find((t) => t.id === group?.teacherId);

    const myAttendance = attendance.filter((a) => a.studentId === student?.id);
    const presentCount = myAttendance.filter((a) => a.status === 'present' || a.status === 'late').length;
    const absentCount = myAttendance.filter((a) => a.status === 'absent').length;
    const attendanceRate =
      myAttendance.length > 0 ? Math.round((presentCount / myAttendance.length) * 100) : 100;

    const myGrades = grades.filter((g) => g.studentId === student?.id);
    const mySchedule = schedule.filter((s) => s.groupId === student?.groupId);
    const myHomeworks = homeworks.filter((h) => h.groupId === student?.groupId);
    const debt = Math.max(0, (student?.monthlyFee || 0) - (student?.paidAmount || 0));

    return (
      <div className="space-y-6">
        {/* Welcome Banner */}
        <div className="rounded-3xl bg-gradient-to-r from-blue-800 via-blue-700 to-violet-700 p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <img
              src={student?.avatar || currentUser.avatar}
              alt={student?.fullName}
              className="w-16 h-16 rounded-2xl object-cover ring-4 ring-white/20"
            />
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white/15">
                O‘quvchi Kabineti
              </span>
              <h1 className="text-2xl sm:text-3xl font-black mt-1">{student?.fullName}</h1>
              <p className="text-xs text-blue-100 mt-0.5">
                Guruh: <strong>{group?.name}</strong> • Kurs: <strong>{course?.name}</strong> • Ustoz:{' '}
                <strong>{teacher?.fullName}</strong>
              </p>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/15 text-xs space-y-1 min-w-[200px]">
            <div className="text-blue-200">Joriy oy to‘lov holati:</div>
            {debt === 0 ? (
              <div className="text-lg font-black text-emerald-300 flex items-center gap-1.5">
                <CheckCircle2 className="w-5 h-5" /> To‘liq to‘langan
              </div>
            ) : (
              <div className="text-lg font-black text-amber-300">
                Qarz: {debt.toLocaleString('uz-UZ')} so‘m
              </div>
            )}
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
            <div className="text-xs text-slate-500 font-medium">Davomat foizi</div>
            <div className="text-2xl font-black text-emerald-600 mt-1">{attendanceRate}%</div>
            <div className="text-[11px] text-slate-400 mt-1">
              Kelgan: {presentCount} | Kelmagan: {absentCount}
            </div>
          </div>
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
            <div className="text-xs text-slate-500 font-medium">Dars kunlari</div>
            <div className="text-lg font-extrabold text-slate-900 dark:text-white mt-1">
              {group?.days.join(', ')}
            </div>
            <div className="text-[11px] text-blue-600 font-semibold mt-1">
              {group?.startTime} – {group?.endTime} ({group?.room})
            </div>
          </div>
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
            <div className="text-xs text-slate-500 font-medium">O‘rtacha baho</div>
            <div className="text-2xl font-black text-violet-600 mt-1">
              {myGrades.length > 0
                ? Math.round(myGrades.reduce((a, b) => a + b.score, 0) / myGrades.length)
                : 0}{' '}
              ball
            </div>
            <div className="text-[11px] text-slate-400 mt-1">{myGrades.length} ta baho mavjud</div>
          </div>
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
            <div className="text-xs text-slate-500 font-medium">Faol uy vazifalari</div>
            <div className="text-2xl font-black text-blue-600 mt-1">{myHomeworks.length} ta</div>
            <button
              onClick={() => setActivePage('grades')}
              className="text-[11px] font-bold text-blue-600 hover:underline mt-1"
            >
              Vazifalarni ko‘rish →
            </button>
          </div>
        </div>

        {/* Bottom 2 columns: Schedule + Grades & Announcements */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4">
            <h3 className="font-bold text-base flex items-center gap-2">
              <Calendar className="w-5 h-5 text-blue-600" /> Mening dars jadvalim
            </h3>
            <div className="space-y-3">
              {mySchedule.map((s) => (
                <div
                  key={s.id}
                  className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs"
                >
                  <div>
                    <div className="font-bold text-slate-900 dark:text-white">{s.topic}</div>
                    <div className="text-slate-500 mt-0.5">
                      {s.dayOfWeek} ({s.date}) • {s.startTime}–{s.endTime} • {s.room}
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-lg bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 font-bold text-[10px]">
                    Rejada
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4">
            <h3 className="font-bold text-base flex items-center gap-2">
              <Bell className="w-5 h-5 text-violet-600" /> So‘nggi baholar va e’lonlar
            </h3>
            <div className="space-y-3">
              {myGrades.map((g) => (
                <div
                  key={g.id}
                  className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/70 flex items-center justify-between text-xs"
                >
                  <div>
                    <div className="font-bold">{g.title}</div>
                    <div className="text-slate-400 text-[11px]">{g.comment}</div>
                  </div>
                  <span className="px-3 py-1 rounded-xl bg-emerald-100 text-emerald-800 font-black">
                    {g.score} / {g.maxScore}
                  </span>
                </div>
              ))}
              {notifications.slice(0, 2).map((n) => (
                <div
                  key={n.id}
                  className="p-3.5 rounded-2xl bg-violet-50/70 dark:bg-violet-950/30 border border-violet-100 dark:border-violet-900 text-xs"
                >
                  <div className="font-bold text-violet-900 dark:text-violet-300">{n.title}</div>
                  <div className="text-slate-600 dark:text-slate-400 mt-0.5">{n.message}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // 2. TEACHER DASHBOARD
  // =========================================================================
  if (currentUser.role === 'teacher') {
    const teacher = teachers.find((t) => t.id === currentUser.teacherId) || teachers[0];
    const myGroups = groups.filter((g) => g.teacherId === teacher?.id);
    const myGroupIds = myGroups.map((g) => g.id);
    const myStudents = students.filter((s) => myGroupIds.includes(s.groupId));
    const myTodaySessions = schedule.filter(
      (s) => s.teacherId === teacher?.id && s.status === 'scheduled'
    );

    return (
      <div className="space-y-6">
        <div className="rounded-3xl bg-gradient-to-r from-slate-900 via-blue-900 to-violet-900 p-6 sm:p-8 text-white shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white/15">
              O‘qituvchi Kabineti
            </span>
            <h1 className="text-2xl sm:text-3xl font-black mt-1">Salom, {teacher?.fullName}!</h1>
            <p className="text-xs text-blue-100 mt-1">
              Mutaxassislik: {teacher?.specialty} • Biriktirilgan guruhlar: {myGroups.length} ta
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setActivePage('attendance')}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold shadow-md transition-colors"
            >
              <ClipboardCheck className="w-4 h-4" /> Davomat belgilash
            </button>
            <button
              onClick={() => setActivePage('grades')}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-blue-900 hover:bg-blue-50 text-xs font-bold shadow-md transition-colors"
            >
              <Award className="w-4 h-4" /> Baho / Vazifa
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800">
            <div className="text-xs text-slate-500">Mening guruhlarim</div>
            <div className="text-2xl font-black text-blue-600 mt-1">{myGroups.length} ta</div>
          </div>
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800">
            <div className="text-xs text-slate-500">O‘quvchilarim soni</div>
            <div className="text-2xl font-black text-violet-600 mt-1">{myStudents.length} nafar</div>
          </div>
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800">
            <div className="text-xs text-slate-500">Rejadagi darslar</div>
            <div className="text-2xl font-black text-emerald-600 mt-1">{myTodaySessions.length} ta</div>
          </div>
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800">
            <div className="text-xs text-slate-500">Oylik maosh</div>
            <div className="text-xl font-black text-slate-900 dark:text-white mt-1">
              {teacher?.monthlySalary.toLocaleString('uz-UZ')} so‘m
            </div>
          </div>
        </div>

        {/* My Groups & Students */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4">
            <h3 className="font-bold text-base">Mening guruhlarim</h3>
            <div className="space-y-3">
              {myGroups.map((g) => {
                const c = courses.find((cr) => cr.id === g.courseId);
                const count = students.filter((s) => s.groupId === g.id).length;
                return (
                  <div
                    key={g.id}
                    className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 flex items-center justify-between"
                  >
                    <div>
                      <div className="font-bold text-sm">{g.name}</div>
                      <div className="text-xs text-slate-500">
                        {c?.name} • {g.days.join(', ')} ({g.startTime}–{g.endTime}) • {g.room}
                      </div>
                    </div>
                    <span className="px-3 py-1 rounded-xl bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 text-xs font-bold">
                      {count} o‘quvchi
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4">
            <h3 className="font-bold text-base">Guruh o‘quvchilari</h3>
            <div className="space-y-2.5">
              {myStudents.map((st) => (
                <div
                  key={st.id}
                  onClick={() => setActivePage('student-profile', st.id)}
                  className="p-3 rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-800/70 flex items-center justify-between cursor-pointer transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <img src={st.avatar} alt={st.fullName} className="w-9 h-9 rounded-full object-cover" />
                    <div>
                      <div className="text-xs font-bold">{st.fullName}</div>
                      <div className="text-[11px] text-slate-400">{st.phone}</div>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-blue-600">Profil →</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // 3. SUPER ADMIN & ADMIN DASHBOARD (All 9 KPIs + Recharts + Debtors)
  // =========================================================================
  const totalStudents = students.length;
  const activeStudents = students.filter((s) => s.status === 'active').length;
  const totalTeachers = teachers.length;
  const totalGroups = groups.length;
  const todayLessonsCount = schedule.filter((s) => s.date === TODAY && s.status !== 'cancelled').length;

  const todayAttendance = attendance.filter((a) => a.date === TODAY);
  const todayPresent = todayAttendance.filter((a) => a.status === 'present' || a.status === 'late').length;
  const todayAbsent = todayAttendance.filter((a) => a.status === 'absent').length;
  const todayExcused = todayAttendance.filter((a) => a.status === 'excused').length;

  const monthlyRevenue = payments.reduce((acc, p) => acc + p.amount, 0);
  const totalDebt = students
    .filter((s) => s.status === 'active')
    .reduce((acc, s) => acc + Math.max(0, s.monthlyFee - s.paidAmount), 0);

  const attendancePieData = [
    { name: 'Keldi / Kechikdi', value: todayPresent || 4, color: '#10b981' },
    { name: 'Kelmagan', value: todayAbsent || 1, color: '#ef4444' },
    { name: 'Sababli', value: todayExcused || 1, color: '#3b82f6' }
  ];

  const kpis = [
    { label: 'Jami o‘quvchilar', value: totalStudents, icon: GraduationCap, color: 'text-blue-600 bg-blue-50 dark:bg-blue-950/60' },
    { label: 'Faol o‘quvchilar', value: activeStudents, icon: Users, color: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/60' },
    { label: 'Jami o‘qituvchilar', value: totalTeachers, icon: BookOpen, color: 'text-violet-600 bg-violet-50 dark:bg-violet-950/60' },
    { label: 'Jami guruhlar', value: totalGroups, icon: Layers, color: 'text-indigo-600 bg-indigo-50 dark:bg-indigo-950/60' },
    { label: 'Bugungi darslar', value: todayLessonsCount, icon: Calendar, color: 'text-sky-600 bg-sky-50 dark:bg-sky-950/60' },
    { label: 'Bugun kelganlar', value: todayPresent, icon: CheckCircle2, color: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/60' },
    { label: 'Bugun kelmaganlar', value: todayAbsent, icon: XCircle, color: 'text-rose-600 bg-rose-50 dark:bg-rose-950/60' },
    {
      label: 'Oylik tushum',
      value: `${(monthlyRevenue / 1000000).toFixed(2)} mln`,
      sub: `${monthlyRevenue.toLocaleString('uz-UZ')} so‘m`,
      icon: Wallet,
      color: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/60'
    },
    {
      label: 'To‘lanmagan qarz',
      value: `${(totalDebt / 1000000).toFixed(2)} mln`,
      sub: `${totalDebt.toLocaleString('uz-UZ')} so‘m`,
      icon: AlertCircle,
      color: 'text-rose-600 bg-rose-50 dark:bg-rose-950/60'
    }
  ];

  const debtors = students.filter((s) => s.status === 'active' && s.monthlyFee > s.paidAmount);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900 dark:text-white">
            {currentUser.role === 'super_admin' ? 'Super Admin' : 'Admin'} Boshqaruv Paneli
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Bugun: {TODAY} • O‘quv markazining real vaqtdagi ko‘rsatkichlari
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setActivePage('attendance')}
            className="px-4 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold shadow-sm transition-colors"
          >
            + Davomat belgilash
          </button>
          <button
            onClick={() => setActivePage('payments')}
            className="px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold shadow-sm transition-colors"
          >
            + To‘lov qabul qilish
          </button>
        </div>
      </div>

      {/* 9 KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-4">
        {kpis.map((k, idx) => {
          const Icon = k.icon;
          return (
            <div
              key={idx}
              className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow flex items-center gap-3.5"
            >
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${k.color}`}>
                <Icon className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400 truncate">
                  {k.label}
                </div>
                <div className="text-xl font-black text-slate-900 dark:text-white leading-tight mt-0.5">
                  {k.value}
                </div>
                {k.sub && <div className="text-[10px] text-slate-400 truncate">{k.sub}</div>}
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Finance AreaChart */}
        <div className="lg:col-span-8 bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-bold text-base flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-blue-600" /> Oylik Moliyaviy Dinamika
              </h3>
              <p className="text-xs text-slate-400">Tushum va xarajatlar taqqoslanishi (so‘mda)</p>
            </div>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MONTHLY_FINANCE_DATA}>
                <defs>
                  <linearGradient id="colorTushum" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorXarajat" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#7c3aed" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" opacity={0.4} />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                <YAxis
                  tick={{ fontSize: 11 }}
                  tickFormatter={(v) => `${(v / 1000000).toFixed(0)}M`}
                />
                <Tooltip
                  formatter={(value) => `${Number(value || 0).toLocaleString('uz-UZ')} so‘m`}
                />
                <Area
                  type="monotone"
                  dataKey="tushum"
                  name="Tushum"
                  stroke="#2563eb"
                  strokeWidth={2.5}
                  fillOpacity={1}
                  fill="url(#colorTushum)"
                />
                <Area
                  type="monotone"
                  dataKey="xarajat"
                  name="Xarajat"
                  stroke="#7c3aed"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorXarajat)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Attendance PieChart */}
        <div className="lg:col-span-4 bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-base">Bugungi Davomat</h3>
            <p className="text-xs text-slate-400">O‘quvchilar qatnovi nisbati</p>
          </div>
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={attendancePieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={52}
                  outerRadius={80}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {attendancePieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-1.5 text-xs">
            {attendancePieData.map((d, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: d.color }} />
                  <span className="text-slate-600 dark:text-slate-300">{d.name}</span>
                </div>
                <span className="font-bold">{d.value} nafar</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Row: Today Schedule + Debtors */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-base flex items-center gap-2">
              <Clock className="w-5 h-5 text-blue-600" /> Bugungi darslar
            </h3>
            <button
              onClick={() => setActivePage('schedule')}
              className="text-xs font-bold text-blue-600 hover:underline"
            >
              Barchasi →
            </button>
          </div>
          <div className="space-y-2.5">
            {schedule.slice(0, 4).map((s) => {
              const g = groups.find((gr) => gr.id === s.groupId);
              const t = teachers.find((tc) => tc.id === s.teacherId);
              return (
                <div
                  key={s.id}
                  className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 flex items-center justify-between text-xs"
                >
                  <div>
                    <div className="font-bold">
                      {g?.name} — {s.topic}
                    </div>
                    <div className="text-slate-500 mt-0.5">
                      {t?.fullName} • {s.startTime}–{s.endTime} • {s.room}
                    </div>
                  </div>
                  <span
                    className={`px-2.5 py-1 rounded-lg font-bold text-[10px] ${
                      s.status === 'cancelled'
                        ? 'bg-rose-100 text-rose-700'
                        : 'bg-emerald-100 text-emerald-700'
                    }`}
                  >
                    {s.status === 'cancelled' ? 'Bekor' : 'Faol'}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-base flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-rose-500" /> Qarzdor o‘quvchilar ({debtors.length})
            </h3>
            <button
              onClick={() => setActivePage('payments')}
              className="text-xs font-bold text-rose-600 hover:underline"
            >
              To‘lovlar →
            </button>
          </div>
          <div className="space-y-2.5">
            {debtors.map((st) => {
              const debt = st.monthlyFee - st.paidAmount;
              const g = groups.find((gr) => gr.id === st.groupId);
              return (
                <div
                  key={st.id}
                  className="p-3.5 rounded-2xl bg-rose-50/60 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900/40 flex items-center justify-between text-xs"
                >
                  <div className="flex items-center gap-3">
                    <img src={st.avatar} alt={st.fullName} className="w-8 h-8 rounded-full object-cover" />
                    <div>
                      <div className="font-bold">{st.fullName}</div>
                      <div className="text-[11px] text-slate-500">
                        {g?.name} • {st.phone}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-black text-rose-600">
                      -{debt.toLocaleString('uz-UZ')} so‘m
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
