import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Users, Plus, Edit2, Trash2, Phone, Mail, X } from 'lucide-react';
import { Teacher } from '../types';

export const TeachersPage: React.FC = () => {
  const { teachers, groups, students, addTeacher, updateTeacher, deleteTeacher } = useApp();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState({
    fullName: '',
    phone: '+998 90 ',
    email: '',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    specialty: '',
    monthlySalary: 10000000,
    hireDate: new Date().toISOString().split('T')[0],
    status: 'active' as 'active' | 'inactive',
    bio: ''
  });

  const openAdd = () => {
    setEditingId(null);
    setForm({
      fullName: '',
      phone: '+998 90 ',
      email: '',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
      specialty: '',
      monthlySalary: 10000000,
      hireDate: new Date().toISOString().split('T')[0],
      status: 'active',
      bio: ''
    });
    setModalOpen(true);
  };

  const openEdit = (t: Teacher) => {
    setEditingId(t.id);
    setForm({
      fullName: t.fullName,
      phone: t.phone,
      email: t.email,
      avatar: t.avatar,
      specialty: t.specialty,
      monthlySalary: t.monthlySalary,
      hireDate: t.hireDate,
      status: t.status,
      bio: t.bio || ''
    });
    setModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) updateTeacher(editingId, form);
    else addTeacher(form);
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight flex items-center gap-2.5">
            <Users className="w-7 h-7 text-violet-600" />
            O‘qituvchilar ({teachers.length})
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Mutaxassislar, biriktirilgan guruhlar, o‘quvchilar soni va oylik maoshlar.
          </p>
        </div>

        <button
          onClick={openAdd}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold shadow-md"
        >
          <Plus className="w-4 h-4" /> O‘qituvchi qo‘shish
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {teachers.map((t) => {
          const tGroups = groups.filter((g) => g.teacherId === t.id);
          const tGroupIds = tGroups.map((g) => g.id);
          const tStudentsCount = students.filter((s) => tGroupIds.includes(s.groupId)).length;

          return (
            <div
              key={t.id}
              className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  <img
                    src={t.avatar}
                    alt={t.fullName}
                    className="w-14 h-14 rounded-2xl object-cover ring-2 ring-violet-500/20"
                  />
                  <div>
                    <h3 className="font-bold text-base">{t.fullName}</h3>
                    <p className="text-xs font-semibold text-violet-600">{t.specialty}</p>
                    <div className="flex items-center gap-3 text-[11px] text-slate-400 mt-1">
                      <span className="flex items-center gap-1">
                        <Phone className="w-3 h-3" /> {t.phone}
                      </span>
                      <span className="flex items-center gap-1">
                        <Mail className="w-3 h-3" /> {t.email}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-1">
                  <button
                    onClick={() => openEdit(t)}
                    className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => deleteTeacher(t.id)}
                    className="p-2 rounded-lg bg-rose-50 dark:bg-rose-950/50 text-rose-600"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 text-xs">
                <div>
                  <div className="text-slate-400 text-[11px]">Guruhlari</div>
                  <div className="font-black text-slate-900 dark:text-white">{tGroups.length} ta</div>
                </div>
                <div>
                  <div className="text-slate-400 text-[11px]">O‘quvchilari</div>
                  <div className="font-black text-blue-600">{tStudentsCount} nafar</div>
                </div>
                <div>
                  <div className="text-slate-400 text-[11px]">Oylik maosh</div>
                  <div className="font-black text-emerald-600">
                    {(t.monthlySalary / 1000000).toFixed(1)} mln
                  </div>
                </div>
              </div>

              {tGroups.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {tGroups.map((g) => (
                    <span
                      key={g.id}
                      className="px-2.5 py-1 rounded-lg bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 text-[11px] font-bold"
                    >
                      {g.name} ({g.days.join(',')} {g.startTime})
                    </span>
                  ))}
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
              <h3 className="font-bold text-base">
                {editingId ? 'O‘qituvchini tahrirlash' : 'Yangi o‘qituvchi qo‘shish'}
              </h3>
              <button type="button" onClick={() => setModalOpen(false)}>
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold mb-1">To‘liq ism-familiya</label>
                <input
                  type="text"
                  required
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Mutaxassisligi</label>
                <input
                  type="text"
                  required
                  value={form.specialty}
                  onChange={(e) => setForm({ ...form, specialty: e.target.value })}
                  placeholder="Masalan: IELTS 8.5 / Python Senior"
                  className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold mb-1">Telefon</label>
                  <input
                    type="text"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">Oylik maosh (so‘m)</label>
                  <input
                    type="number"
                    required
                    value={form.monthlySalary}
                    onChange={(e) => setForm({ ...form, monthlySalary: Number(e.target.value) })}
                    className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Email</label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                />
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
                className="px-5 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold"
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
