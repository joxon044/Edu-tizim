import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Layers, Plus, Edit2, Trash2, Users, Clock, Calendar, X } from 'lucide-react';
import { Group, GroupStatus } from '../types';

export const GroupsPage: React.FC = () => {
  const { groups, courses, teachers, students, addGroup, updateGroup, deleteGroup } = useApp();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState({
    name: '',
    courseId: courses[0]?.id || '',
    teacherId: teachers[0]?.id || '',
    startDate: '2026-12-01',
    endDate: '2027-06-01',
    days: ['Du', 'Chor', 'Ju'],
    startTime: '14:00',
    endTime: '16:00',
    room: '301-xona',
    status: 'active' as GroupStatus
  });

  const openAdd = () => {
    setEditingId(null);
    setForm({
      name: '',
      courseId: courses[0]?.id || '',
      teacherId: teachers[0]?.id || '',
      startDate: '2026-12-01',
      endDate: '2027-06-01',
      days: ['Du', 'Chor', 'Ju'],
      startTime: '14:00',
      endTime: '16:00',
      room: '301-xona',
      status: 'active'
    });
    setModalOpen(true);
  };

  const openEdit = (g: Group) => {
    setEditingId(g.id);
    setForm({
      name: g.name,
      courseId: g.courseId,
      teacherId: g.teacherId,
      startDate: g.startDate,
      endDate: g.endDate,
      days: g.days,
      startTime: g.startTime,
      endTime: g.endTime,
      room: g.room,
      status: g.status
    });
    setModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) updateGroup(editingId, form);
    else addGroup(form);
    setModalOpen(false);
  };

  const statusLabels: Record<GroupStatus, { label: string; cls: string }> = {
    active: { label: 'Faol', cls: 'bg-emerald-100 text-emerald-800' },
    completed: { label: 'Tugagan', cls: 'bg-slate-200 text-slate-700' },
    paused: { label: 'To‘xtatilgan', cls: 'bg-amber-100 text-amber-800' }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight flex items-center gap-2.5">
            <Layers className="w-7 h-7 text-blue-600" />
            Guruhlar ({groups.length})
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Guruhlar, dars kunlari, vaqti, o‘qituvchi biriktirish va guruh holatlari.
          </p>
        </div>

        <button
          onClick={openAdd}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-md"
        >
          <Plus className="w-4 h-4" /> Yangi guruh yaratish
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {groups.map((g) => {
          const course = courses.find((c) => c.id === g.courseId);
          const teacher = teachers.find((t) => t.id === g.teacherId);
          const stCount = students.filter((s) => s.groupId === g.id).length;

          return (
            <div
              key={g.id}
              className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4"
            >
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg font-black">{g.name}</h3>
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${statusLabels[g.status].cls}`}>
                      {statusLabels[g.status].label}
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-blue-600 mt-0.5">{course?.name}</p>
                </div>

                <div className="flex gap-1">
                  <button
                    onClick={() => openEdit(g)}
                    className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => deleteGroup(g.id)}
                    className="p-2 rounded-lg bg-rose-50 dark:bg-rose-950/50 text-rose-600"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs bg-slate-50 dark:bg-slate-800/60 p-4 rounded-2xl">
                <div>
                  <span className="text-slate-400">O‘qituvchi:</span>
                  <div className="font-bold mt-0.5">{teacher?.fullName}</div>
                </div>
                <div>
                  <span className="text-slate-400">O‘quvchilar:</span>
                  <div className="font-bold mt-0.5 flex items-center gap-1">
                    <Users className="w-3.5 h-3.5 text-blue-600" /> {stCount} nafar
                  </div>
                </div>
                <div>
                  <span className="text-slate-400">Dars kunlari & Vaqt:</span>
                  <div className="font-bold mt-0.5 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-violet-600" /> {g.days.join(', ')} ({g.startTime}–{g.endTime})
                  </div>
                </div>
                <div>
                  <span className="text-slate-400">Muddat & Xona:</span>
                  <div className="font-bold mt-0.5 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-emerald-600" /> {g.room}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm">
          <form
            onSubmit={handleSubmit}
            className="bg-white dark:bg-slate-900 rounded-3xl max-w-lg w-full p-6 space-y-4 border border-slate-200 dark:border-slate-800 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="font-bold text-base">
                {editingId ? 'Guruhni tahrirlash' : 'Yangi guruh yaratish'}
              </h3>
              <button type="button" onClick={() => setModalOpen(false)}>
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold mb-1">Guruh nomi</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Masalan: Frontend-25"
                  className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Kurs</label>
                <select
                  value={form.courseId}
                  onChange={(e) => setForm({ ...form, courseId: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                >
                  {courses.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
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
              <div>
                <label className="block text-xs font-bold mb-1">Xona raqami</label>
                <input
                  type="text"
                  required
                  value={form.room}
                  onChange={(e) => setForm({ ...form, room: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Boshlanish vaqti</label>
                <input
                  type="time"
                  value={form.startTime}
                  onChange={(e) => setForm({ ...form, startTime: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Tugash vaqti</label>
                <input
                  type="time"
                  value={form.endTime}
                  onChange={(e) => setForm({ ...form, endTime: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Holat</label>
                <select
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value as GroupStatus })}
                  className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                >
                  <option value="active">Faol</option>
                  <option value="paused">Vaqtincha to‘xtatilgan</option>
                  <option value="completed">Tugagan</option>
                </select>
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
