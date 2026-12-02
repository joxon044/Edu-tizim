import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  CreditCard,
  Plus,
  Printer,
  AlertCircle,
  Wallet,
  CheckCircle2,
  X
} from 'lucide-react';
import { PaymentMethod } from '../types';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip
} from 'recharts';
import { MONTHLY_FINANCE_DATA } from '../data/mockData';

export const PaymentsPage: React.FC = () => {
  const { students, groups, payments, addPayment, setActiveReceipt } = useApp();

  const [tab, setTab] = useState<'history' | 'debtors'>('history');
  const [modalOpen, setModalOpen] = useState(false);

  const [studentId, setStudentId] = useState(students[0]?.id || '');
  const [amount, setAmount] = useState(850000);
  const [method, setMethod] = useState<PaymentMethod>('card');
  const [month, setMonth] = useState('2026-12');
  const [note, setNote] = useState('');

  const totalCollected = payments.reduce((acc, p) => acc + p.amount, 0);
  const debtors = students.filter((s) => s.status === 'active' && s.monthlyFee > s.paidAmount);
  const totalDebt = debtors.reduce((acc, s) => acc + (s.monthlyFee - s.paidAmount), 0);

  const handleOpenForStudent = (stId: string, remainingDebt: number) => {
    setStudentId(stId);
    setAmount(remainingDebt);
    setModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const st = students.find((s) => s.id === studentId);
    if (!st) return;

    const created = addPayment({
      studentId: st.id,
      groupId: st.groupId,
      amount: Number(amount),
      month,
      date: new Date().toISOString().split('T')[0],
      method,
      note
    });

    setModalOpen(false);
    setNote('');
    setActiveReceipt(created);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight flex items-center gap-2.5">
            <CreditCard className="w-7 h-7 text-violet-600" />
            To‘lovlar va Moliya
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Oylik tushumlar, qarzdor o‘quvchilar nazorati va to‘lov cheklarini chop etish.
          </p>
        </div>

        <button
          onClick={() => setModalOpen(true)}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 text-white text-xs font-bold shadow-lg shadow-blue-600/20"
        >
          <Plus className="w-4 h-4" /> Yangi to‘lov qabul qilish
        </button>
      </div>

      {/* Finance Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 flex items-center justify-center">
            <Wallet className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs text-slate-500">Jami tushum (Dekabr)</div>
            <div className="text-xl font-black text-emerald-600">
              {totalCollected.toLocaleString('uz-UZ')} so‘m
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-rose-50 dark:bg-rose-950/60 text-rose-600 flex items-center justify-center">
            <AlertCircle className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs text-slate-500">Umumiy qarzdorlik</div>
            <div className="text-xl font-black text-rose-600">
              {totalDebt.toLocaleString('uz-UZ')} so‘m
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 flex items-center justify-center">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs text-slate-500">Qarzdorlar soni</div>
            <div className="text-xl font-black text-slate-900 dark:text-white">
              {debtors.length} nafar
            </div>
          </div>
        </div>
      </div>

      {/* Monthly BarChart */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800">
        <h3 className="font-bold text-sm mb-4">Oylik moliyaviy statistika</h3>
        <div className="h-56 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={MONTHLY_FINANCE_DATA}>
              <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => `${(v / 1000000).toFixed(0)}M`} />
              <Tooltip formatter={(val) => `${Number(val || 0).toLocaleString('uz-UZ')} so‘m`} />
              <Bar dataKey="tushum" name="Tushum" fill="#2563eb" radius={[8, 8, 0, 0]} />
              <Bar dataKey="xarajat" name="Xarajat" fill="#7c3aed" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2">
        <button
          onClick={() => setTab('history')}
          className={`px-4 py-2 rounded-xl text-xs font-bold ${
            tab === 'history'
              ? 'bg-blue-600 text-white'
              : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
          }`}
        >
          To‘lovlar tarixi ({payments.length})
        </button>
        <button
          onClick={() => setTab('debtors')}
          className={`px-4 py-2 rounded-xl text-xs font-bold ${
            tab === 'debtors'
              ? 'bg-rose-600 text-white'
              : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
          }`}
        >
          Qarzdor o‘quvchilar ({debtors.length})
        </button>
      </div>

      {tab === 'history' ? (
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 dark:bg-slate-800/70 border-b border-slate-200 dark:border-slate-800 text-slate-500 uppercase font-bold">
                <tr>
                  <th className="p-4">Chek №</th>
                  <th className="p-4">O‘quvchi</th>
                  <th className="p-4">Guruh</th>
                  <th className="p-4">Summa</th>
                  <th className="p-4">Usul</th>
                  <th className="p-4">Sana</th>
                  <th className="p-4 text-right">Chek</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {payments.map((p) => {
                  const st = students.find((s) => s.id === p.studentId);
                  const gr = groups.find((g) => g.id === p.groupId);
                  return (
                    <tr key={p.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                      <td className="p-4 font-mono font-bold text-blue-600">{p.receiptNumber}</td>
                      <td className="p-4 font-bold">{st?.fullName}</td>
                      <td className="p-4 text-slate-500">{gr?.name}</td>
                      <td className="p-4 font-black text-emerald-600">
                        {p.amount.toLocaleString('uz-UZ')} so‘m
                      </td>
                      <td className="p-4 capitalize">{p.method}</td>
                      <td className="p-4 text-slate-500">{p.date}</td>
                      <td className="p-4 text-right">
                        <button
                          onClick={() => setActiveReceipt(p)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-blue-600 hover:text-white text-xs font-bold transition-colors"
                        >
                          <Printer className="w-3.5 h-3.5" /> Chek
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 overflow-hidden">
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {debtors.map((st) => {
              const debt = st.monthlyFee - st.paidAmount;
              const gr = groups.find((g) => g.id === st.groupId);
              return (
                <div key={st.id} className="p-4 sm:p-5 flex items-center justify-between gap-4 text-xs">
                  <div className="flex items-center gap-3">
                    <img src={st.avatar} alt={st.fullName} className="w-10 h-10 rounded-full object-cover" />
                    <div>
                      <div className="font-bold text-sm">{st.fullName}</div>
                      <div className="text-slate-500">
                        {gr?.name} • Tel: {st.phone} • Ota-ona: {st.parentPhone}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <div className="text-[11px] text-slate-400">
                        To‘langan: {st.paidAmount.toLocaleString('uz-UZ')} / {st.monthlyFee.toLocaleString('uz-UZ')}
                      </div>
                      <div className="font-black text-rose-600 text-sm">
                        Qarz: {debt.toLocaleString('uz-UZ')} so‘m
                      </div>
                    </div>
                    <button
                      onClick={() => handleOpenForStudent(st.id, debt)}
                      className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold"
                    >
                      To‘lov qilish
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* New Payment Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm">
          <form
            onSubmit={handleSubmit}
            className="bg-white dark:bg-slate-900 rounded-3xl max-w-md w-full p-6 space-y-4 border border-slate-200 dark:border-slate-800 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="font-bold text-base">To‘lov qabul qilish</h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div>
              <label className="block text-xs font-bold mb-1">O‘quvchi</label>
              <select
                value={studentId}
                onChange={(e) => setStudentId(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
              >
                {students.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.fullName} (Qarz: {Math.max(0, s.monthlyFee - s.paidAmount).toLocaleString('uz-UZ')})
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold mb-1">Summa (so‘m)</label>
                <input
                  type="number"
                  required
                  min={1000}
                  value={amount}
                  onChange={(e) => setAmount(Number(e.target.value))}
                  className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-bold"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">To‘lov usuli</label>
                <select
                  value={method}
                  onChange={(e) => setMethod(e.target.value as PaymentMethod)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
                >
                  <option value="card">Plastik karta</option>
                  <option value="cash">Naqd pul</option>
                  <option value="transfer">Click / Payme / Bank</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold mb-1">To‘lov oyi</label>
              <input
                type="month"
                value={month}
                onChange={(e) => setMonth(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-bold mb-1">Izoh</label>
              <input
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Masalan: Dekabr oyi uchun to‘liq to‘lov"
                className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
              />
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
                className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-md"
              >
                Saqlash va Chek chiqarish
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
