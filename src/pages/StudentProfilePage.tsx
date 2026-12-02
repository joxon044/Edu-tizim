import React from 'react';
import { useApp } from '../context/AppContext';
import { ArrowLeft, Phone, Calendar, Award, CreditCard, ClipboardCheck, Printer } from 'lucide-react';

export const StudentProfilePage: React.FC = () => {
  const {
    selectedStudentId,
    students,
    groups,
    courses,
    teachers,
    attendance,
    payments,
    grades,
    setActivePage,
    setActiveReceipt
  } = useApp();

  const student = students.find((s) => s.id === selectedStudentId) || students[0];
  if (!student) return null;

  const group = groups.find((g) => g.id === student.groupId);
  const course = courses.find((c) => c.id === student.courseId);
  const teacher = teachers.find((t) => t.id === group?.teacherId);

  const stAttendance = attendance.filter((a) => a.studentId === student.id);
  const stPayments = payments.filter((p) => p.studentId === student.id);
  const stGrades = grades.filter((g) => g.studentId === student.id);
  const debt = Math.max(0, student.monthlyFee - student.paidAmount);

  const presentCount = stAttendance.filter((a) => a.status === 'present' || a.status === 'late').length;
  const attRate = stAttendance.length > 0 ? Math.round((presentCount / stAttendance.length) * 100) : 100;

  return (
    <div className="space-y-6">
      <button
        onClick={() => setActivePage('students')}
        className="inline-flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-slate-800 dark:hover:text-white"
      >
        <ArrowLeft className="w-4 h-4" /> O‘quvchilar ro‘yxatiga qaytish
      </button>

      {/* Profile Header Card */}
      <div className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-5">
          <img
            src={student.avatar}
            alt={student.fullName}
            className="w-20 h-20 rounded-2xl object-cover ring-4 ring-blue-500/20"
          />
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-black">{student.fullName}</h1>
              <span
                className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                  student.status === 'active'
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-slate-200 text-slate-700'
                }`}
              >
                {student.status === 'active' ? 'Faol' : 'Faol emas'}
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Kurs: <strong>{course?.name}</strong> • Guruh: <strong>{group?.name}</strong> • Ustoz:{' '}
              <strong>{teacher?.fullName}</strong>
            </p>
            <div className="flex flex-wrap gap-4 text-xs text-slate-500 pt-1">
              <span className="flex items-center gap-1">
                <Phone className="w-3.5 h-3.5 text-blue-600" /> {student.phone}
              </span>
              <span>Ota-ona: {student.parentPhone}</span>
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-violet-600" /> Tug‘ilgan: {student.birthDate}
              </span>
            </div>
          </div>
        </div>

        <div className="bg-slate-50 dark:bg-slate-800/70 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 text-xs space-y-1 min-w-[210px]">
          <div className="text-slate-500">Joriy oy to‘lov balansi:</div>
          <div className="font-bold">
            To‘langan: {student.paidAmount.toLocaleString('uz-UZ')} so‘m
          </div>
          <div className={`font-black text-sm ${debt > 0 ? 'text-rose-600' : 'text-emerald-600'}`}>
            {debt > 0 ? `Qarz: ${debt.toLocaleString('uz-UZ')} so‘m` : 'Qarzdorlik yo‘q ✓'}
          </div>
        </div>
      </div>

      {/* 3 Columns: Attendance, Grades, Payments */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Attendance */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-sm flex items-center gap-2">
              <ClipboardCheck className="w-4 h-4 text-emerald-600" /> Davomat ({attRate}%)
            </h3>
          </div>
          <div className="space-y-2">
            {stAttendance.length === 0 ? (
              <p className="text-xs text-slate-400">Hali davomat yozuvlari yo‘q</p>
            ) : (
              stAttendance.map((a) => (
                <div
                  key={a.id}
                  className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 flex items-center justify-between text-xs"
                >
                  <span>{a.date}</span>
                  <span className="font-bold capitalize">{a.status}</span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Grades */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4">
          <h3 className="font-bold text-sm flex items-center gap-2">
            <Award className="w-4 h-4 text-violet-600" /> Baholar tarixi ({stGrades.length})
          </h3>
          <div className="space-y-2">
            {stGrades.length === 0 ? (
              <p className="text-xs text-slate-400">Hali baholar qo‘yilmagan</p>
            ) : (
              stGrades.map((g) => (
                <div
                  key={g.id}
                  className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 flex items-center justify-between text-xs"
                >
                  <div>
                    <div className="font-bold">{g.title}</div>
                    <div className="text-[11px] text-slate-400">{g.date}</div>
                  </div>
                  <span className="font-black text-emerald-600">
                    {g.score}/{g.maxScore}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Payments */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4">
          <h3 className="font-bold text-sm flex items-center gap-2">
            <CreditCard className="w-4 h-4 text-blue-600" /> To‘lovlar ({stPayments.length})
          </h3>
          <div className="space-y-2">
            {stPayments.length === 0 ? (
              <p className="text-xs text-slate-400">To‘lovlar tarixi bo‘sh</p>
            ) : (
              stPayments.map((p) => (
                <div
                  key={p.id}
                  className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 flex items-center justify-between text-xs"
                >
                  <div>
                    <div className="font-bold">{p.amount.toLocaleString('uz-UZ')} so‘m</div>
                    <div className="text-[11px] text-slate-400">
                      {p.date} • {p.receiptNumber}
                    </div>
                  </div>
                  <button
                    onClick={() => setActiveReceipt(p)}
                    className="p-1.5 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100"
                    title="Chekni ko‘rish"
                  >
                    <Printer className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
