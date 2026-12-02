import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { BarChart3, Download, Printer } from 'lucide-react';

type ReportType = 'daily_attendance' | 'monthly_attendance' | 'students' | 'teachers' | 'finance' | 'groups';

export const ReportsPage: React.FC = () => {
  const { students, teachers, groups, courses, attendance, payments, showToast } = useApp();
  const [reportType, setReportType] = useState<ReportType>('finance');

  const reportTabs: { id: ReportType; label: string }[] = [
    { id: 'daily_attendance', label: 'Kunlik davomat' },
    { id: 'monthly_attendance', label: 'Oylik davomat' },
    { id: 'students', label: 'O‘quvchilar hisoboti' },
    { id: 'teachers', label: 'O‘qituvchilar hisoboti' },
    { id: 'finance', label: 'Moliyaviy hisobot' },
    { id: 'groups', label: 'Guruhlar hisoboti' }
  ];

  const exportCSV = () => {
    let headers: string[] = [];
    let rows: string[][] = [];

    if (reportType === 'students') {
      headers = ['ID', 'Ism-familiya', 'Telefon', 'Kurs', 'Guruh', 'Oylik tolov', 'Tolangan', 'Holat'];
      rows = students.map((s) => [
        s.id,
        s.fullName,
        s.phone,
        courses.find((c) => c.id === s.courseId)?.name || '',
        groups.find((g) => g.id === s.groupId)?.name || '',
        String(s.monthlyFee),
        String(s.paidAmount),
        s.status
      ]);
    } else if (reportType === 'finance') {
      headers = ['Chek', 'Oquvchi', 'Summa', 'Usul', 'Oy', 'Sana'];
      rows = payments.map((p) => [
        p.receiptNumber,
        students.find((s) => s.id === p.studentId)?.fullName || '',
        String(p.amount),
        p.method,
        p.month,
        p.date
      ]);
    } else if (reportType === 'teachers') {
      headers = ['Ism-familiya', 'Mutaxassislik', 'Telefon', 'Maosh'];
      rows = teachers.map((t) => [t.fullName, t.specialty, t.phone, String(t.monthlySalary)]);
    } else {
      headers = ['Sana', 'Guruh', 'Oquvchi', 'Holat'];
      rows = attendance.map((a) => [
        a.date,
        groups.find((g) => g.id === a.groupId)?.name || '',
        students.find((s) => s.id === a.studentId)?.fullName || '',
        a.status
      ]);
    }

    const csvContent =
      '\uFEFF' + [headers.join(','), ...rows.map((r) => r.map((v) => `"${v}"`).join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `edutizim-${reportType}-${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Excel (CSV) hisobot muvaffaqiyatli yuklab olindi!');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight flex items-center gap-2.5">
            <BarChart3 className="w-7 h-7 text-blue-600" />
            Hisobotlar (Reports)
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Markaz faoliyati bo‘yicha batafsil hisobotlarni PDF yoki Excel formatida yuklab oling.
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={exportCSV}
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm"
          >
            <Download className="w-4 h-4" /> Excel (.CSV) yuklash
          </button>
          <button
            onClick={() => window.print()}
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-sm"
          >
            <Printer className="w-4 h-4" /> PDF Chop etish
          </button>
        </div>
      </div>

      {/* Report Tabs */}
      <div className="flex flex-wrap gap-2">
        {reportTabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setReportType(t.id)}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors ${
              reportType === t.id
                ? 'bg-blue-600 text-white shadow-sm'
                : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Printable Report Table */}
      <div
        id="printable-report"
        className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm space-y-4"
      >
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
          <div>
            <h3 className="font-black text-base">
              {reportTabs.find((t) => t.id === reportType)?.label}
            </h3>
            <p className="text-[11px] text-slate-400">
              Yaratilgan sana: {new Date().toISOString().split('T')[0]} • EduTizim CRM
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          {reportType === 'finance' && (
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 dark:bg-slate-800/70 text-slate-500 uppercase font-bold">
                <tr>
                  <th className="p-3">Chek №</th>
                  <th className="p-3">O‘quvchi</th>
                  <th className="p-3">Summa</th>
                  <th className="p-3">Usul</th>
                  <th className="p-3">Sana</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {payments.map((p) => (
                  <tr key={p.id}>
                    <td className="p-3 font-mono font-bold">{p.receiptNumber}</td>
                    <td className="p-3 font-semibold">
                      {students.find((s) => s.id === p.studentId)?.fullName}
                    </td>
                    <td className="p-3 font-black text-emerald-600">
                      {p.amount.toLocaleString('uz-UZ')} so‘m
                    </td>
                    <td className="p-3 capitalize">{p.method}</td>
                    <td className="p-3">{p.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {reportType === 'students' && (
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 dark:bg-slate-800/70 text-slate-500 uppercase font-bold">
                <tr>
                  <th className="p-3">O‘quvchi</th>
                  <th className="p-3">Kurs</th>
                  <th className="p-3">Guruh</th>
                  <th className="p-3">To‘langan</th>
                  <th className="p-3">Qarz</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {students.map((s) => (
                  <tr key={s.id}>
                    <td className="p-3 font-bold">{s.fullName}</td>
                    <td className="p-3">{courses.find((c) => c.id === s.courseId)?.name}</td>
                    <td className="p-3">{groups.find((g) => g.id === s.groupId)?.name}</td>
                    <td className="p-3 text-emerald-600 font-bold">
                      {s.paidAmount.toLocaleString('uz-UZ')}
                    </td>
                    <td className="p-3 text-rose-600 font-bold">
                      {Math.max(0, s.monthlyFee - s.paidAmount).toLocaleString('uz-UZ')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {reportType === 'teachers' && (
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 dark:bg-slate-800/70 text-slate-500 uppercase font-bold">
                <tr>
                  <th className="p-3">O‘qituvchi</th>
                  <th className="p-3">Mutaxassislik</th>
                  <th className="p-3">Telefon</th>
                  <th className="p-3">Oylik maosh</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {teachers.map((t) => (
                  <tr key={t.id}>
                    <td className="p-3 font-bold">{t.fullName}</td>
                    <td className="p-3">{t.specialty}</td>
                    <td className="p-3">{t.phone}</td>
                    <td className="p-3 font-black">{t.monthlySalary.toLocaleString('uz-UZ')} so‘m</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {(reportType === 'daily_attendance' || reportType === 'monthly_attendance') && (
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 dark:bg-slate-800/70 text-slate-500 uppercase font-bold">
                <tr>
                  <th className="p-3">Sana</th>
                  <th className="p-3">Guruh</th>
                  <th className="p-3">O‘quvchi</th>
                  <th className="p-3">Holat</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {attendance
                  .filter((a) => (reportType === 'daily_attendance' ? a.date === '2026-12-02' : true))
                  .map((a) => (
                    <tr key={a.id}>
                      <td className="p-3">{a.date}</td>
                      <td className="p-3">{groups.find((g) => g.id === a.groupId)?.name}</td>
                      <td className="p-3 font-bold">
                        {students.find((s) => s.id === a.studentId)?.fullName}
                      </td>
                      <td className="p-3 capitalize font-bold">{a.status}</td>
                    </tr>
                  ))}
              </tbody>
            </table>
          )}

          {reportType === 'groups' && (
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 dark:bg-slate-800/70 text-slate-500 uppercase font-bold">
                <tr>
                  <th className="p-3">Guruh</th>
                  <th className="p-3">Kurs</th>
                  <th className="p-3">O‘qituvchi</th>
                  <th className="p-3">O‘quvchilar</th>
                  <th className="p-3">Holat</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {groups.map((g) => (
                  <tr key={g.id}>
                    <td className="p-3 font-bold">{g.name}</td>
                    <td className="p-3">{courses.find((c) => c.id === g.courseId)?.name}</td>
                    <td className="p-3">{teachers.find((t) => t.id === g.teacherId)?.fullName}</td>
                    <td className="p-3">{students.filter((s) => s.groupId === g.id).length} nafar</td>
                    <td className="p-3 capitalize">{g.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};
