export type UserRole = 'super_admin' | 'admin' | 'teacher' | 'student';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  avatar: string;
  teacherId?: string;
  studentId?: string;
}

export interface Course {
  id: string;
  name: string;
  code: string;
  price: number; // oylik narxi (so'm)
  durationMonths: number;
  description: string;
  color: string;
}

export interface Teacher {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  avatar: string;
  specialty: string;
  monthlySalary: number;
  hireDate: string;
  status: 'active' | 'inactive';
  bio?: string;
}

export type GroupStatus = 'active' | 'completed' | 'paused';

export interface Group {
  id: string;
  name: string;
  courseId: string;
  teacherId: string;
  startDate: string;
  endDate: string;
  days: string[]; // ['Du', 'Chor', 'Ju']
  startTime: string; // '14:00'
  endTime: string; // '16:00'
  room: string;
  status: GroupStatus;
}

export interface Student {
  id: string;
  fullName: string;
  phone: string;
  parentPhone: string;
  birthDate: string;
  avatar: string;
  courseId: string;
  groupId: string;
  enrolledDate: string;
  status: 'active' | 'inactive';
  monthlyFee: number;
  paidAmount: number; // joriy oy uchun to'langan summa
}

export type AttendanceStatus = 'present' | 'late' | 'absent' | 'excused';

export interface AttendanceRecord {
  id: string;
  groupId: string;
  studentId: string;
  date: string; // YYYY-MM-DD
  status: AttendanceStatus;
  note?: string;
}

export type PaymentMethod = 'cash' | 'card' | 'transfer';

export interface Payment {
  id: string;
  receiptNumber: string;
  studentId: string;
  groupId: string;
  amount: number;
  month: string; // '2026-12'
  date: string; // YYYY-MM-DD
  method: PaymentMethod;
  note?: string;
  createdBy: string;
}

export type ScheduleStatus = 'scheduled' | 'cancelled' | 'rescheduled';

export interface ScheduleSession {
  id: string;
  groupId: string;
  teacherId: string;
  dayOfWeek: string; // 'Dushanba', 'Seshanba', ...
  date: string;
  startTime: string;
  endTime: string;
  room: string;
  topic: string;
  status: ScheduleStatus;
  rescheduledTo?: string;
}

export type GradeType = 'exam' | 'homework' | 'quiz' | 'activity';

export interface GradeRecord {
  id: string;
  studentId: string;
  groupId: string;
  teacherId: string;
  title: string;
  type: GradeType;
  score: number; // 0-100
  maxScore: number;
  date: string;
  comment?: string;
}

export interface HomeworkTask {
  id: string;
  groupId: string;
  teacherId: string;
  title: string;
  description: string;
  dueDate: string;
  createdAt: string;
}

export type NotificationType = 'payment' | 'attendance' | 'student' | 'announcement';

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  type: NotificationType;
  date: string;
  read: boolean;
  targetRole?: UserRole | 'all';
}

export interface TelegramConfig {
  enabled: boolean;
  botToken: string;
  chatId: string;
  notifyOnAbsent: boolean;
  notifyOnPayment: boolean;
  notifyOnNewStudent: boolean;
}
