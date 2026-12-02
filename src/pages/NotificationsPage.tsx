import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Bell, Send, CheckCheck, Bot } from 'lucide-react';

export const NotificationsPage: React.FC = () => {
  const {
    currentUser,
    notifications,
    telegramConfig,
    markNotificationRead,
    markAllNotificationsRead,
    addAnnouncement,
    updateTelegramConfig
  } = useApp();

  const [annTitle, setAnnTitle] = useState('');
  const [annMsg, setAnnMsg] = useState('');
  const [tgForm, setTgForm] = useState(telegramConfig);

  const isAdmin = currentUser?.role === 'super_admin' || currentUser?.role === 'admin';

  const handleSendAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!annTitle.trim() || !annMsg.trim()) return;
    addAnnouncement(annTitle, annMsg);
    setAnnTitle('');
    setAnnMsg('');
  };

  const handleSaveTelegram = (e: React.FormEvent) => {
    e.preventDefault();
    updateTelegramConfig(tgForm);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight flex items-center gap-2.5">
            <Bell className="w-7 h-7 text-blue-600" />
            Bildirishnomalar va Telegram Bot
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            To‘lov eslatmalari, davomat ogohlantirishlari va Telegram integratsiyasi.
          </p>
        </div>

        <button
          onClick={markAllNotificationsRead}
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 text-xs font-bold"
        >
          <CheckCheck className="w-4 h-4" /> Barchasini o‘qilgan qilish
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Notifications Feed */}
        <div className="lg:col-span-7 space-y-3">
          {notifications.map((n) => (
            <div
              key={n.id}
              onClick={() => markNotificationRead(n.id)}
              className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                n.read
                  ? 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 opacity-75'
                  : 'bg-blue-50/70 dark:bg-blue-950/30 border-blue-200 dark:border-blue-800 shadow-sm'
              }`}
            >
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  {!n.read && <span className="w-2 h-2 rounded-full bg-blue-600" />}
                  {n.title}
                </span>
                <span className="text-[11px] text-slate-400">{n.date}</span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-1.5">{n.message}</p>
            </div>
          ))}
        </div>

        {/* Right: Announcement + Telegram Bot Config */}
        {isAdmin && (
          <div className="lg:col-span-5 space-y-6">
            <form
              onSubmit={handleSendAnnouncement}
              className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-3"
            >
              <h3 className="font-bold text-sm flex items-center gap-2">
                <Send className="w-4 h-4 text-blue-600" /> Muhim e’lon yuborish
              </h3>
              <input
                type="text"
                required
                value={annTitle}
                onChange={(e) => setAnnTitle(e.target.value)}
                placeholder="E’lon sarlavhasi"
                className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
              />
              <textarea
                rows={3}
                required
                value={annMsg}
                onChange={(e) => setAnnMsg(e.target.value)}
                placeholder="E’lon matni..."
                className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
              />
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold"
              >
                Barcha foydalanuvchilarga yuborish
              </button>
            </form>

            <form
              onSubmit={handleSaveTelegram}
              className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-3"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-sm flex items-center gap-2">
                  <Bot className="w-4 h-4 text-sky-500" /> Telegram Bot Integratsiyasi
                </h3>
                <input
                  type="checkbox"
                  checked={tgForm.enabled}
                  onChange={(e) => setTgForm({ ...tgForm, enabled: e.target.checked })}
                  className="w-4 h-4 rounded text-blue-600"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-500 mb-1">Bot Token</label>
                <input
                  type="text"
                  value={tgForm.botToken}
                  onChange={(e) => setTgForm({ ...tgForm, botToken: e.target.value })}
                  className="w-full p-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-mono"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-500 mb-1">Admin / Guruh Chat ID</label>
                <input
                  type="text"
                  value={tgForm.chatId}
                  onChange={(e) => setTgForm({ ...tgForm, chatId: e.target.value })}
                  className="w-full p-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-mono"
                />
              </div>
              <div className="space-y-1.5 text-xs pt-1">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={tgForm.notifyOnAbsent}
                    onChange={(e) => setTgForm({ ...tgForm, notifyOnAbsent: e.target.checked })}
                  />
                  O‘quvchi darsga kelmaganda xabar berish
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={tgForm.notifyOnPayment}
                    onChange={(e) => setTgForm({ ...tgForm, notifyOnPayment: e.target.checked })}
                  />
                  To‘lov qilinganda chek yuborish
                </label>
              </div>
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold"
              >
                Bot sozlamalarini saqlash
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
