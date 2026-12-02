import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Award, Plus, BookOpen, X } from 'lucide-react';
import { GradeType } from '../types';

export const GradesPage: React.FC = () => {
  const {
    currentUser,
    students,
    groups,
    grades,
    homeworks,
    addGrade,
    addHomework
  } = useApp();

  const [gradeModal, setGradeModal] = useState(false);
  const [hwModal, setHwModal] = useState(false);

  const [gradeForm, setGradeForm] = useState({
    studentId: students[0]?.id || '',
    title: '',
    type: 'exam' as GradeType,
    score: 90,
    maxScore: 100,
    comment: ''
  });

  const [hwForm, setHwForm] = useState({
    groupId: groups[0]?.id || '',
    title: '',
    description: '',
    dueDate: '2026-12-08'
  });

  const canGrade = currentUser?.role !== 'student';

  const visibleGrades =
    currentUser?.role === 'student'
      ? grades.filter((g) => g.studentId === (currentUser.studentId || 's-1'))
      : grades;

  const handleAddGrade = (e: React.FormEvent) => {
    e.preventDefault();
    const st = students.find((s) => s.id === gradeForm.studentId);
    if (!st) return;
    addGrade({
      ...gradeForm,
      groupId: st.groupId,
      teacherId: currentUser?.teacherId || 't-1',
      date: new Date().toISOString().split('T')[0]
    });
    setGradeModal(false);
    setGradeForm({ ...gradeForm, title: '', comment: '' });
  };

  const handleAddHw = (e: React.FormEvent) => {
    e.preventDefault();
    addHomework({
      ...hwForm,
      teacherId: currentUser?.teacherId || 't-1'
    });
    setHwModal(false);
    setHwForm({ ...hwForm, title: '', description: '' });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight flex items-center gap-2.5">
            <Award className="w-7 h-7 text-violet-600" />
            Baholash va Uy Vazifalari
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Test natijalari, imtihon ballari, uy vazifalari va o‘quvchilar o‘zlashtirishi.
          </p>
        </div>

        {canGrade && (
          <div className="flex gap-2">
            <button
              onClick={() => setHwModal(true)}
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold"
            >
              <BookOpen className="w-4 h-4" /> Uy vazifasi berish
            </button>
            <button
              onClick={() => setGradeModal(true)}
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold"
            >
              <Plus className="w-4 h-4" /> Baho qo‘yish
            </button>
          </div>
        )}
      </div>

      {/* Homework Tasks */}
      <div className="space-y-3">
        <h3 className="font-bold text-sm text-slate-600 dark:text-slate-300 uppercase tracking-wider">
          Faol uy vazifalari ({homeworks.length})
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {homeworks.map((hw) => {
            const g = groups.find((gr) => gr.id === hw.groupId);
            return (
              <div
                key={hw.id}
                className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-2"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="px-2.5 py-0.5 rounded-lg bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 font-bold">
                    {g?.name}
                  </span>
                  <span className="text-rose-500 font-bold">Muddat: {hw.dueDate}</span>
                </div>
                <h4 className="font-bold text-sm">{hw.title}</h4>
                <p className="text-xs text-slate-500">{hw.description}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Grades Table */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-slate-800 font-bold text-sm">
          Baholar va Test Natijalari ({visibleGrades.length})
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-slate-800/70 text-slate-500 uppercase font-bold">
              <tr>
                <th className="p-4">O‘quvchi</th>
                <th className="p-4">Topshiriq / Imtihon</th>
                <th className="p-4">Turi</th>
                <th className="p-4">Ball</th>
                <th className="p-4">Sana</th>
                <th className="p-4">Izoh</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {visibleGrades.map((gr) => {
                const st = students.find((s) => s.id === gr.studentId);
                return (
                  <tr key={gr.id}>
                    <td className="p-4 font-bold">{st?.fullName}</td>
                    <td className="p-4 font-semibold">{gr.title}</td>
                    <td className="p-4 capitalize">{gr.type}</td>
                    <td className="p-4">
                      <span className="px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-800 font-black">
                        {gr.score} / {gr.maxScore}
                      </span>
                    </td>
                    <td className="p-4 text-slate-500">{gr.date}</td>
                    <td className="p-4 text-slate-500">{gr.comment}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Grade Modal */}
      {gradeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm">
          <form
            onSubmit={handleAddGrade}
            className="bg-white dark:bg-slate-900 rounded-3xl max-w-md w-full p-6 space-y-4 border border-slate-200 dark:border-slate-800"
          >
            <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="font-bold text-base">Baho qo‘yish</h3>
              <button type="button" onClick={() => setGradeModal(false)}>
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold mb-1">O‘quvchi</label>
                <select
                  value={gradeForm.studentId}
                  onChange={(e) => setGradeForm({ ...gradeForm, studentId: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                >
                  {students.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.fullName}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Topshiriq / Imtihon nomi</label>
                <input
                  type="text"
                  required
                  value={gradeForm.title}
                  onChange={(e) => setGradeForm({ ...gradeForm, title: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold mb-1">Turi</label>
                  <select
                    value={gradeForm.type}
                    onChange={(e) => setGradeForm({ ...gradeForm, type: e.target.value as GradeType })}
                    className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                  >
                    <option value="exam">Imtihon</option>
                    <option value="quiz">Test</option>
                    <option value="homework">Uy vazifasi</option>
                    <option value="activity">Faollik</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">Ball (0-100)</label>
                  <input
                    type="number"
                    min={0}
                    max={100}
                    value={gradeForm.score}
                    onChange={(e) => setGradeForm({ ...gradeForm, score: Number(e.target.value) })}
                    className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-bold"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Izoh</label>
                <input
                  type="text"
                  value={gradeForm.comment}
                  onChange={(e) => setGradeForm({ ...gradeForm, comment: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setGradeModal(false)}
                className="px-4 py-2 rounded-xl border text-xs font-bold"
              >
                Bekor
              </button>
              <button type="submit" className="px-5 py-2 rounded-xl bg-violet-600 text-white text-xs font-bold">
                Saqlash
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Add Homework Modal */}
      {hwModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm">
          <form
            onSubmit={handleAddHw}
            className="bg-white dark:bg-slate-900 rounded-3xl max-w-md w-full p-6 space-y-4 border border-slate-200 dark:border-slate-800"
          >
            <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="font-bold text-base">Yangi uy vazifasi berish</h3>
              <button type="button" onClick={() => setHwModal(false)}>
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold mb-1">Guruh</label>
                <select
                  value={hwForm.groupId}
                  onChange={(e) => setHwForm({ ...hwForm, groupId: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                >
                  {groups.map((g) => (
                    <option key={g.id} value={g.id}>
                      {g.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Vazifa sarlavhasi</label>
                <input
                  type="text"
                  required
                  value={hwForm.title}
                  onChange={(e) => setHwForm({ ...hwForm, title: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Tavsif</label>
                <textarea
                  rows={3}
                  required
                  value={hwForm.description}
                  onChange={(e) => setHwForm({ ...hwForm, description: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Topshirish muddati</label>
                <input
                  type="date"
                  value={hwForm.dueDate}
                  onChange={(e) => setHwForm({ ...hwForm, dueDate: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setHwModal(false)}
                className="px-4 py-2 rounded-xl border text-xs font-bold"
              >
                Bekor
              </button>
              <button type="submit" className="px-5 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold">
                Yuborish
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
