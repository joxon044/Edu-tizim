import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  GraduationCap,
  Plus,
  Search,
  Edit2,
  Trash2,
  Eye,
  X,
  Phone
} from 'lucide-react';
import { Student } from '../types';

export const StudentsPage: React.FC = () => {
  const {
    students,
    courses,
    groups,
    globalSearch,
    addStudent,
    updateStudent,
    deleteStudent,
    setActivePage
  } = useApp();

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive'>('all');
  const [groupFilter, setGroupFilter] = useState('all');

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [form, setForm] = useState({
    fullName: '',
    phone: '+998 90 ',
    parentPhone: '+998 90 ',
    birthDate: '2006-01-01',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
    courseId: courses[0]?.id || '',
    groupId: groups[0]?.id || '',
    enrolledDate: new Date().toISOString().split('T')[0],
    status: 'active' as 'active' | 'inactive',
    monthlyFee: courses[0]?.price || 850000,
    paidAmount: 0
  });

  const combinedSearch = (search || globalSearch).toLowerCase();

  const filtered = students.filter((s) => {
    const matchSearch =
      s.fullName.toLowerCase().includes(combinedSearch) ||
      s.phone.toLowerCase().includes(combinedSearch);
    const matchStatus = statusFilter === 'all' || s.status === statusFilter;
    const matchGroup = groupFilter === 'all' || s.groupId === groupFilter;
    return matchSearch && matchStatus && matchGroup;
  });

  const openAdd = () => {
    setEditingId(null);
    setForm({
      fullName: '',
      phone: '+998 90 ',
      parentPhone: '+998 90 ',
      birthDate: '2006-01-01',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
      courseId: courses[0]?.id || '',
      groupId: groups[0]?.id || '',
      enrolledDate: new Date().toISOString().split('T')[0],
      status: 'active',
      monthlyFee: courses[0]?.price || 850000,
      paidAmount: 0
    });
    setModalOpen(true);
  };

  const openEdit = (st: Student) => {
    setEditingId(st.id);
    setForm({
      fullName: st.fullName,
      phone: st.phone,
      parentPhone: st.parentPhone,
      birthDate: st.birthDate,
      avatar: st.avatar,
      courseId: st.courseId,
      groupId: st.groupId,
      enrolledDate: st.enrolledDate,
      status: st.status,
      monthlyFee: st.monthlyFee,
      paidAmount: st.paidAmount
    });
    setModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      updateStudent(editingId, form);
    } else {
      addStudent(form);
    }
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight flex items-center gap-2.5">
            <GraduationCap className="w-7 h-7 text-blue-600" />
            O‘quvchilar ({filtered.length})
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Barcha o‘quvchilar bazasi, guruh biriktirish va shaxsiy profillar.
          </p>
        </div>

        <button
          onClick={openAdd}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-md shadow-blue-600/20"
        >
          <Plus className="w-4 h-4" /> Yangi o‘quvchi qo‘shish
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Ism yoki telefon raqami..."
            className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <select
          value={groupFilter}
          onChange={(e) => setGroupFilter(e.target.value)}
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
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as 'all' | 'active' | 'inactive')}
          className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold"
        >
          <option value="all">Barcha holatlar</option>
          <option value="active">Faol</option>
          <option value="inactive">Faol emas</option>
        </select>
      </div>

      {/* Table */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-slate-800/70 border-b border-slate-200 dark:border-slate-800 text-slate-500 uppercase font-bold">
              <tr>
                <th className="p-4">O‘quvchi</th>
                <th className="p-4">Telefon / Ota-ona</th>
                <th className="p-4">Kurs / Guruh</th>
                <th className="p-4">To‘lov holati</th>
                <th className="p-4">Holat</th>
                <th className="p-4 text-right">Amallar</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filtered.map((st) => {
                const course = courses.find((c) => c.id === st.courseId);
                const group = groups.find((g) => g.id === st.groupId);
                const debt = Math.max(0, st.monthlyFee - st.paidAmount);

                return (
                  <tr key={st.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                    <td className="p-4">
                      <div
                        onClick={() => setActivePage('student-profile', st.id)}
                        className="flex items-center gap-3 cursor-pointer group"
                      >
                        <img
                          src={st.avatar}
                          alt={st.fullName}
                          className="w-10 h-10 rounded-full object-cover"
                        />
                        <div>
                          <div className="font-bold text-slate-900 dark:text-white text-sm group-hover:text-blue-600">
                            {st.fullName}
                          </div>
                          <div className="text-[11px] text-slate-400">
                            Kirgan: {st.enrolledDate}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="font-semibold flex items-center gap-1">
                        <Phone className="w-3 h-3 text-slate-400" /> {st.phone}
                      </div>
                      <div className="text-[11px] text-slate-400">Ota-ona: {st.parentPhone}</div>
                    </td>
                    <td className="p-4">
                      <div className="font-bold">{course?.name}</div>
                      <div className="text-[11px] text-blue-600 font-semibold">{group?.name}</div>
                    </td>
                    <td className="p-4">
                      {debt === 0 ? (
                        <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[10px]">
                          To‘langan
                        </span>
                      ) : (
                        <span className="px-2.5 py-1 rounded-full bg-rose-100 text-rose-800 font-bold text-[10px]">
                          Qarz: {debt.toLocaleString('uz-UZ')}
                        </span>
                      )}
                    </td>
                    <td className="p-4">
                      <span
                        className={`px-2.5 py-1 rounded-full font-bold text-[10px] ${
                          st.status === 'active'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-slate-200 text-slate-700'
                        }`}
                      >
                        {st.status === 'active' ? 'Faol' : 'Faol emas'}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => setActivePage('student-profile', st.id)}
                          className="p-2 rounded-lg bg-blue-50 dark:bg-blue-950/50 text-blue-600 hover:bg-blue-100"
                          title="Profilni ko‘rish"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => openEdit(st)}
                          className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200"
                          title="Tahrirlash"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => deleteStudent(st.id)}
                          className="p-2 rounded-lg bg-rose-50 dark:bg-rose-950/50 text-rose-600 hover:bg-rose-100"
                          title="O‘chirish"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add/Edit Student Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm">
          <form
            onSubmit={handleSubmit}
            className="bg-white dark:bg-slate-900 rounded-3xl max-w-lg w-full p-6 space-y-4 border border-slate-200 dark:border-slate-800 shadow-2xl max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="font-bold text-base">
                {editingId ? 'O‘quvchini tahrirlash' : 'Yangi o‘quvchi qo‘shish'}
              </h3>
              <button type="button" onClick={() => setModalOpen(false)}>
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold mb-1">Ism va familiya</label>
                <input
                  type="text"
                  required
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  placeholder="Alisher Valiyev"
                  className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">Telefon raqami</label>
                <input
                  type="text"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">Ota-ona telefoni</label>
                <input
                  type="text"
                  required
                  value={form.parentPhone}
                  onChange={(e) => setForm({ ...form, parentPhone: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">Tug‘ilgan sana</label>
                <input
                  type="date"
                  value={form.birthDate}
                  onChange={(e) => setForm({ ...form, birthDate: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">O‘qishga kirgan sana</label>
                <input
                  type="date"
                  value={form.enrolledDate}
                  onChange={(e) => setForm({ ...form, enrolledDate: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">Kurs</label>
                <select
                  value={form.courseId}
                  onChange={(e) => {
                    const c = courses.find((cr) => cr.id === e.target.value);
                    setForm({
                      ...form,
                      courseId: e.target.value,
                      monthlyFee: c?.price || form.monthlyFee
                    });
                  }}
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
                <label className="block text-xs font-bold mb-1">Oylik to‘lov (so‘m)</label>
                <input
                  type="number"
                  value={form.monthlyFee}
                  onChange={(e) => setForm({ ...form, monthlyFee: Number(e.target.value) })}
                  className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold mb-1">Holati</label>
                <select
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value as 'active' | 'inactive' })}
                  className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                >
                  <option value="active">Faol</option>
                  <option value="inactive">Faol emas</option>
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
