import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  ClipboardCheck,
  CheckCircle2,
  Clock,
  XCircle,
  AlertCircle,
  Calendar,
  History,
  Users
} from 'lucide-react';
import { AttendanceStatus } from '../types';

export const AttendancePage: React.FC = () => {
  const {
    currentUser,
    groups,
    students,
    courses,
    teachers,
    attendance,
    markAttendance,
    showToast
  } = useApp();

  // O'qituvchi faqat o'z guruhlarini ko'radi; Admin barcha guruhlarni ko'radi
  const visibleGroups =
    currentUser?.role === 'teacher'
      ? groups.filter((g) => g.teacherId === (currentUser.teacherId || 't-1'))
      : groups;

  const [selectedGroupId, setSelectedGroupId] = useState<string>(visibleGroups[0]?.id || '');
  const [selectedDate, setSelectedDate] = useState<string>('2026-12-02');
  const [tab, setTab] = useState<'mark' | 'history'>('mark');

  const activeGroup = visibleGroups.find((g) => g.id === selectedGroupId) || visibleGroups[0];
  const groupStudents = students.filter(
    (s) => s.groupId === activeGroup?.id && s.status === 'active'
  );

  const getStatusForStudent = (studentId: string): AttendanceStatus | null => {
    const rec = attendance.find(
      (a) => a.groupId === activeGroup?.id && a.studentId === studentId && a.date === selectedDate
    );
    return rec ? rec.status : null;
  };

  const getStudentStats = (studentId: string) => {
    const recs = attendance.filter((a) => a.studentId === studentId);
    const present = recs.filter((r) => r.status === 'present').length;
    const late = recs.filter((r) => r.status === 'late').length;
    const absent = recs.filter((r) => r.status === 'absent').length;
    const excused = recs.filter((r) => r.status === 'excused').length;
    const total = recs.length;
    const rate = total > 0 ? Math.round(((present + late) / total) * 100) : 100;
    return { present, late, absent, excused, total, rate };
  };

  const handleMark = (studentId: string, status: AttendanceStatus) => {
    if (!activeGroup) return;
    markAttendance(activeGroup.id, studentId, selectedDate, status);
    const labels: Record<AttendanceStatus, string> = {
      present: 'Keldi',
      late: 'Kechikdi',
      absent: 'Kelmagan',
      excused: 'Sababli'
    };
    showToast(`Davomat saqlandi: ${labels[status]}`, 'success');
  };

  // Monthly group summary
  const groupRecords = attendance.filter((a) => a.groupId === activeGroup?.id);
  const groupHistoryDates = Array.from(new Set(groupRecords.map((r) => r.date))).sort().reverse();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight flex items-center gap-2.5">
            <ClipboardCheck className="w-7 h-7 text-blue-600" />
            Davomat Tizimi (Attendance)
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Har bir bosishda davomat avtomatik saqlanadi va oylik statistika yangilanadi.
          </p>
        </div>

        <div className="flex bg-slate-200/70 dark:bg-slate-800 p-1 rounded-xl">
          <button
            onClick={() => setTab('mark')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
              tab === 'mark'
                ? 'bg-white dark:bg-slate-900 text-blue-700 dark:text-blue-400 shadow-sm'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            Davomat belgilash
          </button>
          <button
            onClick={() => setTab('history')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
              tab === 'history'
                ? 'bg-white dark:bg-slate-900 text-blue-700 dark:text-blue-400 shadow-sm'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            <History className="w-3.5 h-3.5" /> Davomat tarixi
          </button>
        </div>
      </div>

      {/* Filters: Group & Date */}
      <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
        <div>
          <label className="block text-xs font-bold text-slate-500 mb-1.5">Guruhni tanlang</label>
          <select
            value={activeGroup?.id || ''}
            onChange={(e) => setSelectedGroupId(e.target.value)}
            className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-bold focus:ring-2 focus:ring-blue-500"
          >
            {visibleGroups.map((g) => {
              const c = courses.find((cr) => cr.id === g.courseId);
              return (
                <option key={g.id} value={g.id}>
                  {g.name} ({c?.name})
                </option>
              );
            })}
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-500 mb-1.5">Dars sanasi</label>
          <div className="relative">
            <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-bold focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div className="flex items-center justify-between p-3 rounded-xl bg-blue-50 dark:bg-blue-950/40 text-xs">
          <div>
            <div className="text-slate-500 dark:text-slate-400 text-[11px]">O‘qituvchi:</div>
            <div className="font-bold text-blue-900 dark:text-blue-200">
              {teachers.find((t) => t.id === activeGroup?.teacherId)?.fullName}
            </div>
          </div>
          <div className="text-right">
            <div className="text-slate-500 dark:text-slate-400 text-[11px]">O‘quvchilar:</div>
            <div className="font-black text-blue-700 dark:text-blue-300">
              {groupStudents.length} nafar
            </div>
          </div>
        </div>
      </div>

      {tab === 'mark' ? (
        /* Students Attendance Table */
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 dark:bg-slate-800/70 border-b border-slate-200 dark:border-slate-800 text-slate-500 uppercase font-bold">
                <tr>
                  <th className="p-4">O‘quvchi</th>
                  <th className="p-4">Oylik statistika</th>
                  <th className="p-4">Joriy holat ({selectedDate})</th>
                  <th className="p-4 text-right">Davomat belgilash</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {groupStudents.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="p-8 text-center text-slate-400">
                      Ushbu guruhda faol o‘quvchilar topilmadi.
                    </td>
                  </tr>
                ) : (
                  groupStudents.map((st) => {
                    const currentStatus = getStatusForStudent(st.id);
                    const stats = getStudentStats(st.id);

                    return (
                      <tr key={st.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <img
                              src={st.avatar}
                              alt={st.fullName}
                              className="w-10 h-10 rounded-full object-cover"
                            />
                            <div>
                              <div className="font-bold text-slate-900 dark:text-white text-sm">
                                {st.fullName}
                              </div>
                              <div className="text-[11px] text-slate-400">{st.phone}</div>
                            </div>
                          </div>
                        </td>

                        <td className="p-4">
                          <div className="flex items-center gap-2">
                            <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold">
                              Keldi: {stats.present}
                            </span>
                            <span className="px-2 py-0.5 rounded bg-rose-100 text-rose-800 font-bold">
                              Yo‘q: {stats.absent}
                            </span>
                            <span className="text-slate-500 font-bold">({stats.rate}%)</span>
                          </div>
                        </td>

                        <td className="p-4">
                          {currentStatus === 'present' && (
                            <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 font-bold">
                              ● Keldi
                            </span>
                          )}
                          {currentStatus === 'late' && (
                            <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 font-bold">
                              ● Kechikdi
                            </span>
                          )}
                          {currentStatus === 'absent' && (
                            <span className="px-3 py-1 rounded-full bg-rose-100 text-rose-800 font-bold">
                              ● Kelmagan
                            </span>
                          )}
                          {currentStatus === 'excused' && (
                            <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-800 font-bold">
                              ● Sababli
                            </span>
                          )}
                          {!currentStatus && (
                            <span className="text-slate-400 italic">Belgilanmagan</span>
                          )}
                        </td>

                        <td className="p-4">
                          <div className="flex items-center justify-end gap-1.5 flex-wrap">
                            <button
                              onClick={() => handleMark(st.id, 'present')}
                              className={`flex items-center gap-1 px-3 py-1.5 rounded-xl font-bold transition-all ${
                                currentStatus === 'present'
                                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/25'
                                  : 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100'
                              }`}
                            >
                              <CheckCircle2 className="w-3.5 h-3.5" /> Keldi
                            </button>
                            <button
                              onClick={() => handleMark(st.id, 'late')}
                              className={`flex items-center gap-1 px-3 py-1.5 rounded-xl font-bold transition-all ${
                                currentStatus === 'late'
                                  ? 'bg-amber-500 text-white shadow-md shadow-amber-500/25'
                                  : 'bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 hover:bg-amber-100'
                              }`}
                            >
                              <Clock className="w-3.5 h-3.5" /> Kechikdi
                            </button>
                            <button
                              onClick={() => handleMark(st.id, 'absent')}
                              className={`flex items-center gap-1 px-3 py-1.5 rounded-xl font-bold transition-all ${
                                currentStatus === 'absent'
                                  ? 'bg-rose-600 text-white shadow-md shadow-rose-600/25'
                                  : 'bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 hover:bg-rose-100'
                              }`}
                            >
                              <XCircle className="w-3.5 h-3.5" /> Kelmagan
                            </button>
                            <button
                              onClick={() => handleMark(st.id, 'excused')}
                              className={`flex items-center gap-1 px-3 py-1.5 rounded-xl font-bold transition-all ${
                                currentStatus === 'excused'
                                  ? 'bg-blue-600 text-white shadow-md shadow-blue-600/25'
                                  : 'bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 hover:bg-blue-100'
                              }`}
                            >
                              <AlertCircle className="w-3.5 h-3.5" /> Sababli
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* Attendance History View */
        <div className="space-y-4">
          {groupHistoryDates.length === 0 ? (
            <div className="bg-white dark:bg-slate-900 p-10 rounded-3xl border border-slate-200 dark:border-slate-800 text-center text-xs text-slate-400">
              Ushbu guruh bo‘yicha davomat tarixi hali mavjud emas.
            </div>
          ) : (
            groupHistoryDates.map((d) => {
              const recs = groupRecords.filter((r) => r.date === d);
              return (
                <div
                  key={d}
                  className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-3"
                >
                  <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2.5">
                    <span className="font-bold text-sm flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-blue-600" /> {d}
                    </span>
                    <span className="text-xs text-slate-400">{recs.length} ta yozuv</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                    {recs.map((r) => {
                      const st = students.find((s) => s.id === r.studentId);
                      const badgeMap: Record<AttendanceStatus, string> = {
                        present: 'bg-emerald-100 text-emerald-800',
                        late: 'bg-amber-100 text-amber-800',
                        absent: 'bg-rose-100 text-rose-800',
                        excused: 'bg-blue-100 text-blue-800'
                      };
                      const labelMap: Record<AttendanceStatus, string> = {
                        present: 'Keldi',
                        late: 'Kechikdi',
                        absent: 'Kelmagan',
                        excused: 'Sababli'
                      };
                      return (
                        <div
                          key={r.id}
                          className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 flex items-center justify-between text-xs"
                        >
                          <span className="font-semibold">{st?.fullName}</span>
                          <span className={`px-2.5 py-0.5 rounded-full font-bold text-[10px] ${badgeMap[r.status]}`}>
                            {labelMap[r.status]}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}
    </div>
  );
};
