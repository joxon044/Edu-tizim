import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Calendar, Plus, Clock, MapPin, XCircle, RefreshCw, CheckCircle2, X } from 'lucide-react';

export const SchedulePage: React.FC = () => {
  const {
    currentUser,
    schedule,
    groups,
    teachers,
    addScheduleSession,
    updateScheduleStatus
  } = useApp();

  const [filterGroup, setFilterGroup] = useState('all');
  const [filterTeacher, setFilterTeacher] = useState('all');
  const [modalOpen, setModalOpen] = useState(false);

  const [form, setForm] = useState({
    groupId: groups[0]?.id || '',
    teacherId: teachers[0]?.id || '',
    dayOfWeek: 'Dushanba',
    date: '2026-12-07',
    startTime: '14:00',
    endTime: '16:00',
    room: '301-xona',
    topic: ''
  });

  const canManage = currentUser?.role === 'super_admin' || currentUser?.role === 'admin' || currentUser?.role === 'teacher';

  const filtered = schedule.filter((s) => {
    const matchG = filterGroup === 'all' || s.groupId === filterGroup;
    const matchT = filterTeacher === 'all' || s.teacherId === filterTeacher;
    return matchG && matchT;
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addScheduleSession({ ...form, status: 'scheduled' });
    setModalOpen(false);
    setForm({ ...form, topic: '' });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight flex items-center gap-2.5">
            <Calendar className="w-7 h-7 text-blue-600" />
            Haftalik Dars Jadvali
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Guruhlar, o‘qituvchilar, dars vaqtlari, xonalar va dars holatini boshqarish.
          </p>
        </div>

        {canManage && (
          <button
            onClick={() => setModalOpen(true)}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-md"
          >
            <Plus className="w-4 h-4" /> Dars qo‘shish
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-wrap gap-3">
        <select
          value={filterGroup}
          onChange={(e) => setFilterGroup(e.target.value)}
          className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold"
        >
          <option value="all">Barcha guruhlar</option>
          {groups.map((g) => (
            <option key={g.id} value={g.id}>
              {g.name}
            </option>
          ))}
        </select>

        <select
          value={filterTeacher}
          onChange={(e) => setFilterTeacher(e.target.value)}
          className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold"
        >
          <option value="all">Barcha o‘qituvchilar</option>
          {teachers.map((t) => (
            <option key={t.id} value={t.id}>
              {t.fullName}
            </option>
          ))}
        </select>
      </div>

      {/* Schedule List */}
      <div className="space-y-3">
        {filtered.map((s) => {
          const g = groups.find((gr) => gr.id === s.groupId);
          const t = teachers.find((tc) => tc.id === s.teacherId);

          return (
            <div
              key={s.id}
              className={`bg-white dark:bg-slate-900 p-5 rounded-3xl border shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4 ${
                s.status === 'cancelled'
                  ? 'border-rose-200 dark:border-rose-900/50 opacity-75'
                  : s.status === 'rescheduled'
                  ? 'border-amber-200 dark:border-amber-900/50'
                  : 'border-slate-200 dark:border-slate-800'
              }`}
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-lg bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 text-xs font-bold">
                    {g?.name}
                  </span>
                  <span className="text-xs font-bold text-slate-500">
                    {s.dayOfWeek} ({s.date})
                  </span>
                  {s.status === 'cancelled' && (
                    <span className="px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-700 text-[10px] font-bold">
                      Bekor qilingan
                    </span>
                  )}
                  {s.status === 'rescheduled' && (
                    <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-bold">
                      Ko‘chirildi: {s.rescheduledTo}
                    </span>
                  )}
                </div>

                <h3 className="text-base font-bold">{s.topic}</h3>

                <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-violet-500" /> {s.startTime} – {s.endTime}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-emerald-500" /> {s.room}
                  </span>
                  <span>Ustoz: <strong>{t?.fullName}</strong></span>
                </div>
              </div>

              {canManage && (
                <div className="flex items-center gap-2 shrink-0">
                  {s.status !== 'scheduled' && (
                    <button
                      onClick={() => updateScheduleStatus(s.id, 'scheduled')}
                      className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-700 text-xs font-bold hover:bg-emerald-100"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" /> Tiklash
                    </button>
                  )}
                  <button
                    onClick={() => updateScheduleStatus(s.id, 'rescheduled', 'Shanba 15:00')}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-amber-50 text-amber-700 text-xs font-bold hover:bg-amber-100"
                  >
                    <RefreshCw className="w-3.5 h-3.5" /> Ko‘chirish
                  </button>
                  <button
                    onClick={() => updateScheduleStatus(s.id, 'cancelled')}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-rose-50 text-rose-700 text-xs font-bold hover:bg-rose-100"
                  >
                    <XCircle className="w-3.5 h-3.5" /> Bekor qilish
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm">
          <form
            onSubmit={handleSubmit}
            className="bg-white dark:bg-slate-900 rounded-3xl max-w-md w-full p-6 space-y-4 border border-slate-200 dark:border-slate-800 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="font-bold text-base">Yangi dars mashg‘uloti</h3>
              <button type="button" onClick={() => setModalOpen(false)}>
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold mb-1">Dars mavzusi</label>
                <input
                  type="text"
                  required
                  value={form.topic}
                  onChange={(e) => setForm({ ...form, topic: e.target.value })}
                  placeholder="Masalan: TypeScript Amaliyot"
                  className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold mb-1">Guruh</label>
                  <select
                    value={form.groupId}
                    onChange={(e) => setForm({ ...form, groupId: e.target.value })}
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
                  <label className="block text-xs font-bold mb-1">O‘qituvchi</label>
                  <select
                    value={form.teacherId}
                    onChange={(e) => setForm({ ...form, teacherId: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                  >
                    {teachers.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.fullName}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold mb-1">Sana</label>
                  <input
                    type="date"
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">Xona</label>
                  <input
                    type="text"
                    value={form.room}
                    onChange={(e) => setForm({ ...form, room: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold"
              >
                Bekor qilish
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold"
              >
                Saqlash
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
