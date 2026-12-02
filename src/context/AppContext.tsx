import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  AuthUser,
  UserRole,
  Course,
  Teacher,
  Group,
  Student,
  AttendanceRecord,
  AttendanceStatus,
  Payment,
  ScheduleSession,
  ScheduleStatus,
  GradeRecord,
  HomeworkTask,
  AppNotification,
  TelegramConfig
} from '../types';
import {
  DEMO_USERS,
  INITIAL_COURSES,
  INITIAL_TEACHERS,
  INITIAL_GROUPS,
  INITIAL_STUDENTS,
  INITIAL_ATTENDANCE,
  INITIAL_PAYMENTS,
  INITIAL_SCHEDULE,
  INITIAL_GRADES,
  INITIAL_HOMEWORK,
  INITIAL_NOTIFICATIONS,
  INITIAL_TELEGRAM
} from '../data/mockData';

export type PageId =
  | 'dashboard'
  | 'attendance'
  | 'students'
  | 'student-profile'
  | 'teachers'
  | 'groups'
  | 'courses'
  | 'payments'
  | 'schedule'
  | 'grades'
  | 'reports'
  | 'notifications';

export interface ToastItem {
  id: string;
  type: 'success' | 'info' | 'warning' | 'error';
  message: string;
}

interface AppContextType {
  currentUser: AuthUser | null;
  activePage: PageId;
  selectedStudentId: string | null;
  darkMode: boolean;
  globalSearch: string;
  toasts: ToastItem[];
  activeReceipt: Payment | null;

  courses: Course[];
  teachers: Teacher[];
  groups: Group[];
  students: Student[];
  attendance: AttendanceRecord[];
  payments: Payment[];
  schedule: ScheduleSession[];
  grades: GradeRecord[];
  homeworks: HomeworkTask[];
  notifications: AppNotification[];
  telegramConfig: TelegramConfig;

  setActivePage: (page: PageId, studentId?: string) => void;
  setGlobalSearch: (q: string) => void;
  toggleDarkMode: () => void;
  loginAsRole: (role: UserRole) => void;
  loginWithCredentials: (email: string) => boolean;
  logout: () => void;

  // Students CRUD
  addStudent: (student: Omit<Student, 'id'>) => void;
  updateStudent: (id: string, data: Partial<Student>) => void;
  deleteStudent: (id: string) => void;

  // Teachers CRUD
  addTeacher: (teacher: Omit<Teacher, 'id'>) => void;
  updateTeacher: (id: string, data: Partial<Teacher>) => void;
  deleteTeacher: (id: string) => void;

  // Groups CRUD
  addGroup: (group: Omit<Group, 'id'>) => void;
  updateGroup: (id: string, data: Partial<Group>) => void;
  deleteGroup: (id: string) => void;

  // Courses CRUD
  addCourse: (course: Omit<Course, 'id'>) => void;
  updateCourse: (id: string, data: Partial<Course>) => void;
  deleteCourse: (id: string) => void;

  // Attendance
  markAttendance: (groupId: string, studentId: string, date: string, status: AttendanceStatus, note?: string) => void;

  // Payments
  addPayment: (payment: Omit<Payment, 'id' | 'receiptNumber' | 'createdBy'>) => Payment;
  setActiveReceipt: (payment: Payment | null) => void;

  // Schedule
  addScheduleSession: (session: Omit<ScheduleSession, 'id'>) => void;
  updateScheduleStatus: (id: string, status: ScheduleStatus, rescheduledTo?: string) => void;

  // Grades & Homework
  addGrade: (grade: Omit<GradeRecord, 'id'>) => void;
  addHomework: (hw: Omit<HomeworkTask, 'id' | 'createdAt'>) => void;

  // Notifications & Telegram
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  addAnnouncement: (title: string, message: string) => void;
  updateTelegramConfig: (cfg: TelegramConfig) => void;

  showToast: (message: string, type?: ToastItem['type']) => void;
  dismissToast: (id: string) => void;
  resetDemoData: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

function loadState<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<AuthUser | null>(() =>
    loadState<AuthUser | null>('edusys_user', DEMO_USERS[1]) // Default Admin for instant exploration
  );
  const [activePage, setActivePageState] = useState<PageId>('dashboard');
  const [selectedStudentId, setSelectedStudentId] = useState<string | null>(null);
  const [darkMode, setDarkMode] = useState<boolean>(() => loadState('edusys_dark', false));
  const [globalSearch, setGlobalSearch] = useState('');
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [activeReceipt, setActiveReceipt] = useState<Payment | null>(null);

  const [courses, setCourses] = useState<Course[]>(() => loadState('edusys_courses', INITIAL_COURSES));
  const [teachers, setTeachers] = useState<Teacher[]>(() => loadState('edusys_teachers', INITIAL_TEACHERS));
  const [groups, setGroups] = useState<Group[]>(() => loadState('edusys_groups', INITIAL_GROUPS));
  const [students, setStudents] = useState<Student[]>(() => loadState('edusys_students', INITIAL_STUDENTS));
  const [attendance, setAttendance] = useState<AttendanceRecord[]>(() =>
    loadState('edusys_attendance', INITIAL_ATTENDANCE)
  );
  const [payments, setPayments] = useState<Payment[]>(() => loadState('edusys_payments', INITIAL_PAYMENTS));
  const [schedule, setSchedule] = useState<ScheduleSession[]>(() =>
    loadState('edusys_schedule', INITIAL_SCHEDULE)
  );
  const [grades, setGrades] = useState<GradeRecord[]>(() => loadState('edusys_grades', INITIAL_GRADES));
  const [homeworks, setHomeworks] = useState<HomeworkTask[]>(() =>
    loadState('edusys_homeworks', INITIAL_HOMEWORK)
  );
  const [notifications, setNotifications] = useState<AppNotification[]>(() =>
    loadState('edusys_notifications', INITIAL_NOTIFICATIONS)
  );
  const [telegramConfig, setTelegramConfig] = useState<TelegramConfig>(() =>
    loadState('edusys_telegram', INITIAL_TELEGRAM)
  );

  // Persist to localStorage
  useEffect(() => {
    localStorage.setItem('edusys_user', JSON.stringify(currentUser));
  }, [currentUser]);
  useEffect(() => {
    localStorage.setItem('edusys_dark', JSON.stringify(darkMode));
    if (darkMode) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [darkMode]);
  useEffect(() => localStorage.setItem('edusys_courses', JSON.stringify(courses)), [courses]);
  useEffect(() => localStorage.setItem('edusys_teachers', JSON.stringify(teachers)), [teachers]);
  useEffect(() => localStorage.setItem('edusys_groups', JSON.stringify(groups)), [groups]);
  useEffect(() => localStorage.setItem('edusys_students', JSON.stringify(students)), [students]);
  useEffect(() => localStorage.setItem('edusys_attendance', JSON.stringify(attendance)), [attendance]);
  useEffect(() => localStorage.setItem('edusys_payments', JSON.stringify(payments)), [payments]);
  useEffect(() => localStorage.setItem('edusys_schedule', JSON.stringify(schedule)), [schedule]);
  useEffect(() => localStorage.setItem('edusys_grades', JSON.stringify(grades)), [grades]);
  useEffect(() => localStorage.setItem('edusys_homeworks', JSON.stringify(homeworks)), [homeworks]);
  useEffect(() => localStorage.setItem('edusys_notifications', JSON.stringify(notifications)), [notifications]);
  useEffect(() => localStorage.setItem('edusys_telegram', JSON.stringify(telegramConfig)), [telegramConfig]);

  const showToast = (message: string, type: ToastItem['type'] = 'success') => {
    const id = `${Date.now()}-${Math.random()}`;
    setToasts((prev) => [...prev, { id, type, message }]);
    setTimeout(() => dismissToast(id), 4000);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const setActivePage = (page: PageId, studentId?: string) => {
    setActivePageState(page);
    if (studentId) setSelectedStudentId(studentId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleDarkMode = () => setDarkMode((prev) => !prev);

  const loginAsRole = (role: UserRole) => {
    const found = DEMO_USERS.find((u) => u.role === role) || DEMO_USERS[0];
    setCurrentUser(found);
    setActivePageState('dashboard');
    showToast(`${found.name} (${role.replace('_', ' ').toUpperCase()}) sifatida kirdingiz`, 'info');
  };

  const loginWithCredentials = (email: string) => {
    const found = DEMO_USERS.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (found) {
      setCurrentUser(found);
      setActivePageState('dashboard');
      showToast(`Xush kelibsiz, ${found.name}!`, 'success');
      return true;
    }
    showToast('Email topilmadi. Demo tugmalardan birini tanlang.', 'error');
    return false;
  };

  const logout = () => {
    setCurrentUser(null);
    showToast('Tizimdan chiqdingiz', 'info');
  };

  // Students CRUD
  const addStudent = (data: Omit<Student, 'id'>) => {
    const newStudent: Student = { ...data, id: `s-${Date.now()}` };
    setStudents((prev) => [newStudent, ...prev]);
    setNotifications((prev) => [
      {
        id: `n-${Date.now()}`,
        title: 'Yangi o‘quvchi qo‘shildi',
        message: `${newStudent.fullName} tizimga muvaffaqiyatli ro‘yxatga olindi.`,
        type: 'student',
        date: new Date().toLocaleString('uz-UZ'),
        read: false,
        targetRole: 'all'
      },
      ...prev
    ]);
    showToast(`${newStudent.fullName} o‘quvchilar ro‘yxatiga qo‘shildi!`);
  };

  const updateStudent = (id: string, data: Partial<Student>) => {
    setStudents((prev) => prev.map((s) => (s.id === id ? { ...s, ...data } : s)));
    showToast('O‘quvchi ma’lumotlari yangilandi!');
  };

  const deleteStudent = (id: string) => {
    setStudents((prev) => prev.filter((s) => s.id !== id));
    showToast('O‘quvchi tizimdan o‘chirildi', 'warning');
  };

  // Teachers CRUD
  const addTeacher = (data: Omit<Teacher, 'id'>) => {
    const newTeacher: Teacher = { ...data, id: `t-${Date.now()}` };
    setTeachers((prev) => [newTeacher, ...prev]);
    showToast(`${newTeacher.fullName} o‘qituvchi sifatida qo‘shildi!`);
  };

  const updateTeacher = (id: string, data: Partial<Teacher>) => {
    setTeachers((prev) => prev.map((t) => (t.id === id ? { ...t, ...data } : t)));
    showToast('O‘qituvchi ma’lumotlari yangilandi!');
  };

  const deleteTeacher = (id: string) => {
    setTeachers((prev) => prev.filter((t) => t.id !== id));
    showToast('O‘qituvchi o‘chirildi', 'warning');
  };

  // Groups CRUD
  const addGroup = (data: Omit<Group, 'id'>) => {
    const newGroup: Group = { ...data, id: `g-${Date.now()}` };
    setGroups((prev) => [newGroup, ...prev]);
    showToast(`"${newGroup.name}" guruhi yaratildi!`);
  };

  const updateGroup = (id: string, data: Partial<Group>) => {
    setGroups((prev) => prev.map((g) => (g.id === id ? { ...g, ...data } : g)));
    showToast('Guruh ma’lumotlari yangilandi!');
  };

  const deleteGroup = (id: string) => {
    setGroups((prev) => prev.filter((g) => g.id !== id));
    showToast('Guruh o‘chirildi', 'warning');
  };

  // Courses CRUD
  const addCourse = (data: Omit<Course, 'id'>) => {
    const newCourse: Course = { ...data, id: `c-${Date.now()}` };
    setCourses((prev) => [newCourse, ...prev]);
    showToast(`"${newCourse.name}" kursi qo‘shildi!`);
  };

  const updateCourse = (id: string, data: Partial<Course>) => {
    setCourses((prev) => prev.map((c) => (c.id === id ? { ...c, ...data } : c)));
    showToast('Kurs ma’lumotlari yangilandi!');
  };

  const deleteCourse = (id: string) => {
    setCourses((prev) => prev.filter((c) => c.id !== id));
    showToast('Kurs o‘chirildi', 'warning');
  };

  // Attendance
  const markAttendance = (
    groupId: string,
    studentId: string,
    date: string,
    status: AttendanceStatus,
    note?: string
  ) => {
    setAttendance((prev) => {
      const existingIdx = prev.findIndex(
        (a) => a.groupId === groupId && a.studentId === studentId && a.date === date
      );
      if (existingIdx >= 0) {
        const copy = [...prev];
        copy[existingIdx] = { ...copy[existingIdx], status, note };
        return copy;
      }
      return [
        {
          id: `a-${Date.now()}-${Math.random()}`,
          groupId,
          studentId,
          date,
          status,
          note
        },
        ...prev
      ];
    });

    if (status === 'absent') {
      const st = students.find((s) => s.id === studentId);
      if (st) {
        setNotifications((prev) => [
          {
            id: `n-${Date.now()}-${Math.random()}`,
            title: 'O‘quvchi darsga kelmadi',
            message: `${st.fullName} ${date} kungi darsga kelmadi.${
              telegramConfig.enabled && telegramConfig.notifyOnAbsent
                ? ' (Telegram botga xabar yuborildi)'
                : ''
            }`,
            type: 'attendance',
            date: new Date().toLocaleString('uz-UZ'),
            read: false,
            targetRole: 'all'
          },
          ...prev
        ]);
      }
    }
  };

  // Payments
  const addPayment = (data: Omit<Payment, 'id' | 'receiptNumber' | 'createdBy'>): Payment => {
    const newPayment: Payment = {
      ...data,
      id: `p-${Date.now()}`,
      receiptNumber: `EDU-${new Date().getFullYear()}-${Math.floor(10000 + Math.random() * 90000)}`,
      createdBy: currentUser?.name || 'Admin'
    };
    setPayments((prev) => [newPayment, ...prev]);

    // Update student's paidAmount
    setStudents((prev) =>
      prev.map((s) =>
        s.id === data.studentId ? { ...s, paidAmount: s.paidAmount + data.amount } : s
      )
    );

    const st = students.find((s) => s.id === data.studentId);
    setNotifications((prev) => [
      {
        id: `n-${Date.now()}`,
        title: 'Yangi to‘lov qabul qilindi',
        message: `${st?.fullName || 'O‘quvchi'} — ${data.amount.toLocaleString('uz-UZ')} so‘m (${
          newPayment.receiptNumber
        })`,
        type: 'payment',
        date: new Date().toLocaleString('uz-UZ'),
        read: false,
        targetRole: 'admin'
      },
      ...prev
    ]);

    showToast(`To‘lov qabul qilindi! Chek: ${newPayment.receiptNumber}`);
    return newPayment;
  };

  // Schedule
  const addScheduleSession = (data: Omit<ScheduleSession, 'id'>) => {
    const newSession: ScheduleSession = { ...data, id: `sch-${Date.now()}` };
    setSchedule((prev) => [newSession, ...prev]);
    showToast('Dars jadvaliga yangi mashg‘ulot qo‘shildi!');
  };

  const updateScheduleStatus = (id: string, status: ScheduleStatus, rescheduledTo?: string) => {
    setSchedule((prev) =>
      prev.map((s) => (s.id === id ? { ...s, status, rescheduledTo } : s))
    );
    showToast(
      status === 'cancelled'
        ? 'Dars bekor qilindi'
        : status === 'rescheduled'
        ? `Dars ko‘chirildi: ${rescheduledTo}`
        : 'Dars tiklandi',
      'info'
    );
  };

  // Grades & Homework
  const addGrade = (data: Omit<GradeRecord, 'id'>) => {
    const newGrade: GradeRecord = { ...data, id: `gr-${Date.now()}` };
    setGrades((prev) => [newGrade, ...prev]);
    showToast(`Baho saqlandi: ${data.score}/${data.maxScore}`);
  };

  const addHomework = (data: Omit<HomeworkTask, 'id' | 'createdAt'>) => {
    const newHw: HomeworkTask = {
      ...data,
      id: `hw-${Date.now()}`,
      createdAt: new Date().toISOString().split('T')[0]
    };
    setHomeworks((prev) => [newHw, ...prev]);
    showToast('Uy vazifasi guruhga yuborildi!');
  };

  // Notifications
  const markNotificationRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    showToast('Barcha bildirishnomalar o‘qilgan deb belgilandi', 'info');
  };

  const addAnnouncement = (title: string, message: string) => {
    setNotifications((prev) => [
      {
        id: `n-${Date.now()}`,
        title,
        message,
        type: 'announcement',
        date: new Date().toLocaleString('uz-UZ'),
        read: false,
        targetRole: 'all'
      },
      ...prev
    ]);
    showToast('Muhim e’lon barcha foydalanuvchilarga yuborildi!');
  };

  const updateTelegramConfig = (cfg: TelegramConfig) => {
    setTelegramConfig(cfg);
    showToast('Telegram bot sozlamalari saqlandi!');
  };

  const resetDemoData = () => {
    localStorage.clear();
    window.location.reload();
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        activePage,
        selectedStudentId,
        darkMode,
        globalSearch,
        toasts,
        activeReceipt,
        courses,
        teachers,
        groups,
        students,
        attendance,
        payments,
        schedule,
        grades,
        homeworks,
        notifications,
        telegramConfig,
        setActivePage,
        setGlobalSearch,
        toggleDarkMode,
        loginAsRole,
        loginWithCredentials,
        logout,
        addStudent,
        updateStudent,
        deleteStudent,
        addTeacher,
        updateTeacher,
        deleteTeacher,
        addGroup,
        updateGroup,
        deleteGroup,
        addCourse,
        updateCourse,
        deleteCourse,
        markAttendance,
        addPayment,
        setActiveReceipt,
        addScheduleSession,
        updateScheduleStatus,
        addGrade,
        addHomework,
        markNotificationRead,
        markAllNotificationsRead,
        addAnnouncement,
        updateTelegramConfig,
        showToast,
        dismissToast,
        resetDemoData
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
};
