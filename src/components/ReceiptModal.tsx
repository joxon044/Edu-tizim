import React from 'react';
import { useApp } from '../context/AppContext';
import { Printer, X, CheckCircle2, ShieldCheck } from 'lucide-react';

export const ReceiptModal: React.FC = () => {
  const { activeReceipt, setActiveReceipt, students, groups, courses } = useApp();

  if (!activeReceipt) return null;

  const student = students.find((s) => s.id === activeReceipt.studentId);
  const group = groups.find((g) => g.id === activeReceipt.groupId);
  const course = courses.find((c) => c.id === group?.courseId);

  const methodLabels = {
    cash: 'Naqd pul',
    card: 'Plastik karta (Uzcard/Humo)',
    transfer: 'Bank / Click / Payme'
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm">
      <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-md w-full shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
        {/* Action bar */}
        <div className="flex items-center justify-between px-5 py-3.5 bg-slate-50 dark:bg-slate-800/70 border-b border-slate-200 dark:border-slate-800">
          <span className="text-xs font-bold text-slate-700 dark:text-slate-200">
            To‘lov Kvitansiyasi (Chek)
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => window.print()}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-colors"
            >
              <Printer className="w-3.5 h-3.5" /> Chop etish
            </button>
            <button
              onClick={() => setActiveReceipt(null)}
              className="p-1.5 rounded-xl text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Printable Receipt Body */}
        <div id="printable-receipt" className="p-6 space-y-5 text-slate-900 dark:text-slate-100">
          <div className="text-center space-y-1.5 border-b border-dashed border-slate-300 dark:border-slate-700 pb-4">
            <div className="w-11 h-11 rounded-2xl bg-blue-600 text-white flex items-center justify-center mx-auto">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-black tracking-tight">EDUTIZIM O‘QUV MARKAZI</h3>
            <p className="text-[11px] text-slate-500">Toshkent sh., Chilonzor tumani • +998 (71) 200-00-00</p>
            <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold mt-1">
              <CheckCircle2 className="w-3 h-3" /> TO‘LOV TASDIQLANDI
            </div>
          </div>

          <div className="space-y-2.5 text-xs">
            <div className="flex justify-between">
              <span className="text-slate-500">Chek raqami:</span>
              <span className="font-mono font-bold">{activeReceipt.receiptNumber}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Sana:</span>
              <span className="font-semibold">{activeReceipt.date}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">O‘quvchi:</span>
              <span className="font-bold">{student?.fullName || 'Noma’lum'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Kurs / Guruh:</span>
              <span className="font-semibold">
                {course?.name} ({group?.name})
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">To‘lov oyi:</span>
              <span className="font-semibold">{activeReceipt.month}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">To‘lov turi:</span>
              <span className="font-semibold">{methodLabels[activeReceipt.method]}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Qabul qildi:</span>
              <span className="font-semibold">{activeReceipt.createdBy}</span>
            </div>
          </div>

          <div className="pt-4 border-t border-dashed border-slate-300 dark:border-slate-700 flex items-center justify-between">
            <span className="text-xs font-bold uppercase text-slate-500">Jami summa:</span>
            <span className="text-2xl font-black text-blue-700 dark:text-blue-400">
              {activeReceipt.amount.toLocaleString('uz-UZ')} so‘m
            </span>
          </div>

          {activeReceipt.note && (
            <p className="text-[11px] text-slate-500 bg-slate-50 dark:bg-slate-800 p-2.5 rounded-xl">
              Izoh: {activeReceipt.note}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
