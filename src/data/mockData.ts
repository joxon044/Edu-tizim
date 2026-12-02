import {
  AuthUser,
  Course,
  Teacher,
  Group,
  Student,
  AttendanceRecord,
  Payment,
  ScheduleSession,
  GradeRecord,
  HomeworkTask,
  AppNotification,
  TelegramConfig
} from '../types';

export const DEMO_USERS: AuthUser[] = [
  {
    id: 'u-super',
    name: 'Jahongir Karimov',
    email: 'superadmin@edutizim.uz',
    phone: '+998 90 100 00 01',
    role: 'super_admin',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80'
  },
  {
    id: 'u-admin',
    name: 'Madina Alimova',
    email: 'admin@edutizim.uz',
    phone: '+998 90 200 00 02',
    role: 'admin',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80'
  },
  {
    id: 'u-teacher-1',
    name: 'Dilshod Normatov',
    email: 'dilshod@edutizim.uz',
    phone: '+998 90 300 00 03',
    role: 'teacher',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    teacherId: 't-1'
  },
  {
    id: 'u-student-1',
    name: 'Sardorbek Rahimov',
    email: 'sardor@edutizim.uz',
    phone: '+998 90 400 00 04',
    role: 'student',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
    studentId: 's-1'
  }
];

export const INITIAL_COURSES: Course[] = [
  {
    id: 'c-1',
    name: 'Frontend Development',
    code: 'FE-101',
    price: 850000,
    durationMonths: 6,
    description: 'HTML, CSS, Tailwind, JavaScript, TypeScript va React yordamida zamonaviy veb-ilovalar yaratish.',
    color: '#2563eb'
  },
  {
    id: 'c-2',
    name: 'Backend (Python & FastAPI)',
    code: 'BE-201',
    price: 900000,
    durationMonths: 6,
    description: 'Python, FastAPI, PostgreSQL, REST API, Docker va tizim arxitekturasi.',
    color: '#7c3aed'
  },
  {
    id: 'c-3',
    name: 'IELTS Intensive',
    code: 'IELTS-7+',
    price: 750000,
    durationMonths: 4,
    description: 'Listening, Reading, Writing va Speaking bo‘limlaridan 7.0+ ball olishga tayyorgarlik.',
    color: '#059669'
  },
  {
    id: 'c-4',
    name: 'General English',
    code: 'ENG-GEN',
    price: 550000,
    durationMonths: 6,
    description: 'Beginner dan Advanced darajagacha og‘zaki nutq va grammatika kursi.',
    color: '#0284c7'
  },
  {
    id: 'c-5',
    name: 'Mathematics',
    code: 'MATH-PRO',
    price: 600000,
    durationMonths: 8,
    description: 'DTM, Prezident maktablari va xalqaro universitetlarga tayyorlov matematika kursi.',
    color: '#d97706'
  },
  {
    id: 'c-6',
    name: 'Programming Foundation',
    code: 'PRG-01',
    price: 650000,
    durationMonths: 3,
    description: 'Algoritmlar, C++ va Python asoslari bilan dasturlash olamiga ilk qadam.',
    color: '#4f46e5'
  },
  {
    id: 'c-7',
    name: 'Computer Literacy',
    code: 'CMP-100',
    price: 400000,
    durationMonths: 2,
    description: 'MS Word, Excel, PowerPoint, Google Workspace va tezkor kompyuter savodxonligi.',
    color: '#0d9488'
  },
  {
    id: 'c-8',
    name: 'Russian Language',
    code: 'RUS-SPK',
    price: 500000,
    durationMonths: 5,
    description: 'Rus tilida erkin muloqot qilish va grammatika amaliyoti.',
    color: '#e11d48'
  }
];

export const INITIAL_TEACHERS: Teacher[] = [
  {
    id: 't-1',
    fullName: 'Dilshod Normatov',
    phone: '+998 90 300 00 03',
    email: 'dilshod@edutizim.uz',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    specialty: 'Frontend & React',
    monthlySalary: 12000000,
    hireDate: '2024-02-10',
    status: 'active',
    bio: '6 yillik tajribaga ega Senior Frontend muhandisi.'
  },
  {
    id: 't-2',
    fullName: 'Anvar Narzullayev',
    phone: '+998 90 555 12 34',
    email: 'anvar@edutizim.uz',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    specialty: 'Python & FastAPI',
    monthlySalary: 13500000,
    hireDate: '2023-09-01',
    status: 'active',
    bio: 'Backend arxitektura va ma’lumotlar bazasi bo‘yicha mentor.'
  },
  {
    id: 't-3',
    fullName: 'Malika Usmonova',
    phone: '+998 91 777 45 67',
    email: 'malika@edutizim.uz',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80',
    specialty: 'IELTS & English (8.5)',
    monthlySalary: 9500000,
    hireDate: '2024-01-15',
    status: 'active',
    bio: 'IELTS 8.5 sohibasi, CELTA sertifikatli ingliz tili o‘qituvchisi.'
  },
  {
    id: 't-4',
    fullName: 'Bobur Mirzayev',
    phone: '+998 93 888 90 12',
    email: 'bobur@edutizim.uz',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80',
    specialty: 'Mathematics & Algorithms',
    monthlySalary: 8500000,
    hireDate: '2024-04-05',
    status: 'active',
    bio: 'Olimpiada g‘oliblari murabbiyi.'
  }
];

export const INITIAL_GROUPS: Group[] = [
  {
    id: 'g-1',
    name: 'Frontend-24',
    courseId: 'c-1',
    teacherId: 't-1',
    startDate: '2026-09-01',
    endDate: '2027-03-01',
    days: ['Du', 'Chor', 'Ju'],
    startTime: '14:00',
    endTime: '16:00',
    room: '301-xona (IT Lab)',
    status: 'active'
  },
  {
    id: 'g-2',
    name: 'Backend-18',
    courseId: 'c-2',
    teacherId: 't-2',
    startDate: '2026-10-01',
    endDate: '2027-04-01',
    days: ['Se', 'Pay', 'Sha'],
    startTime: '16:30',
    endTime: '18:30',
    room: '302-xona',
    status: 'active'
  },
  {
    id: 'g-3',
    name: 'IELTS-Pro-12',
    courseId: 'c-3',
    teacherId: 't-3',
    startDate: '2026-10-15',
    endDate: '2027-02-15',
    days: ['Du', 'Chor', 'Ju'],
    startTime: '09:00',
    endTime: '11:00',
    room: '204-xona',
    status: 'active'
  },
  {
    id: 'g-4',
    name: 'Math-DTM-07',
    courseId: 'c-5',
    teacherId: 't-4',
    startDate: '2026-09-10',
    endDate: '2027-05-10',
    days: ['Se', 'Pay', 'Sha'],
    startTime: '10:00',
    endTime: '12:00',
    room: '105-xona',
    status: 'active'
  }
];

export const INITIAL_STUDENTS: Student[] = [
  {
    id: 's-1',
    fullName: 'Sardorbek Rahimov',
    phone: '+998 90 400 00 04',
    parentPhone: '+998 90 400 99 00',
    birthDate: '2006-05-14',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
    courseId: 'c-1',
    groupId: 'g-1',
    enrolledDate: '2026-09-01',
    status: 'active',
    monthlyFee: 850000,
    paidAmount: 850000
  },
  {
    id: 's-2',
    fullName: 'Aziza Toshmatova',
    phone: '+998 91 234 56 78',
    parentPhone: '+998 91 234 00 11',
    birthDate: '2005-11-22',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
    courseId: 'c-1',
    groupId: 'g-1',
    enrolledDate: '2026-09-01',
    status: 'active',
    monthlyFee: 850000,
    paidAmount: 450000
  },
  {
    id: 's-3',
    fullName: 'Javohirbek Sobirov',
    phone: '+998 93 512 34 56',
    parentPhone: '+998 93 512 00 00',
    birthDate: '2007-02-08',
    avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=200&q=80',
    courseId: 'c-1',
    groupId: 'g-1',
    enrolledDate: '2026-09-03',
    status: 'active',
    monthlyFee: 850000,
    paidAmount: 0
  },
  {
    id: 's-4',
    fullName: 'Mohira Qodirova',
    phone: '+998 94 678 90 12',
    parentPhone: '+998 94 678 11 22',
    birthDate: '2006-08-19',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    courseId: 'c-3',
    groupId: 'g-3',
    enrolledDate: '2026-10-15',
    status: 'active',
    monthlyFee: 750000,
    paidAmount: 750000
  },
  {
    id: 's-5',
    fullName: 'Umidjon Xolmatov',
    phone: '+998 99 811 22 33',
    parentPhone: '+998 99 811 44 55',
    birthDate: '2004-03-30',
    avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=200&q=80',
    courseId: 'c-2',
    groupId: 'g-2',
    enrolledDate: '2026-10-01',
    status: 'active',
    monthlyFee: 900000,
    paidAmount: 900000
  },
  {
    id: 's-6',
    fullName: 'Sevinch Abdullayeva',
    phone: '+998 97 345 67 89',
    parentPhone: '+998 97 345 00 99',
    birthDate: '2007-07-11',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
    courseId: 'c-5',
    groupId: 'g-4',
    enrolledDate: '2026-09-10',
    status: 'active',
    monthlyFee: 600000,
    paidAmount: 300000
  },
  {
    id: 's-7',
    fullName: 'Bekzod Tursunov',
    phone: '+998 90 987 65 43',
    parentPhone: '+998 90 987 11 11',
    birthDate: '2005-12-01',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80',
    courseId: 'c-1',
    groupId: 'g-1',
    enrolledDate: '2026-09-05',
    status: 'inactive',
    monthlyFee: 850000,
    paidAmount: 0
  }
];

const TODAY = '2026-12-02';

export const INITIAL_ATTENDANCE: AttendanceRecord[] = [
  { id: 'a-1', groupId: 'g-1', studentId: 's-1', date: TODAY, status: 'present' },
  { id: 'a-2', groupId: 'g-1', studentId: 's-2', date: TODAY, status: 'late', note: '10 daqiqa kechikdi' },
  { id: 'a-3', groupId: 'g-1', studentId: 's-3', date: TODAY, status: 'absent', note: 'Sababsiz kelmadi' },
  { id: 'a-4', groupId: 'g-3', studentId: 's-4', date: TODAY, status: 'present' },
  { id: 'a-5', groupId: 'g-2', studentId: 's-5', date: TODAY, status: 'present' },
  { id: 'a-6', groupId: 'g-4', studentId: 's-6', date: TODAY, status: 'excused', note: 'Shifokor ko‘rigida' },
  // Avvalgi kunlar tarixi
  { id: 'a-7', groupId: 'g-1', studentId: 's-1', date: '2026-11-30', status: 'present' },
  { id: 'a-8', groupId: 'g-1', studentId: 's-2', date: '2026-11-30', status: 'present' },
  { id: 'a-9', groupId: 'g-1', studentId: 's-3', date: '2026-11-30', status: 'present' },
  { id: 'a-10', groupId: 'g-1', studentId: 's-1', date: '2026-11-27', status: 'present' },
  { id: 'a-11', groupId: 'g-1', studentId: 's-2', date: '2026-11-27', status: 'excused' },
  { id: 'a-12', groupId: 'g-1', studentId: 's-3', date: '2026-11-27', status: 'absent' }
];

export const INITIAL_PAYMENTS: Payment[] = [
  {
    id: 'p-1',
    receiptNumber: 'EDU-2026-00142',
    studentId: 's-1',
    groupId: 'g-1',
    amount: 850000,
    month: '2026-12',
    date: '2026-12-01',
    method: 'card',
    note: 'Dekabr oyi uchun to‘liq to‘lov',
    createdBy: 'Madina Alimova'
  },
  {
    id: 'p-2',
    receiptNumber: 'EDU-2026-00143',
    studentId: 's-2',
    groupId: 'g-1',
    amount: 450000,
    month: '2026-12',
    date: '2026-12-01',
    method: 'cash',
    note: 'Qisman to‘lov (qolgani 10-sanada)',
    createdBy: 'Madina Alimova'
  },
  {
    id: 'p-3',
    receiptNumber: 'EDU-2026-00144',
    studentId: 's-4',
    groupId: 'g-3',
    amount: 750000,
    month: '2026-12',
    date: '2026-12-02',
    method: 'card',
    note: 'IELTS dekabr oyi',
    createdBy: 'Madina Alimova'
  },
  {
    id: 'p-4',
    receiptNumber: 'EDU-2026-00145',
    studentId: 's-5',
    groupId: 'g-2',
    amount: 900000,
    month: '2026-12',
    date: '2026-12-02',
    method: 'transfer',
    note: 'Click orqali',
    createdBy: 'Jahongir Karimov'
  },
  {
    id: 'p-5',
    receiptNumber: 'EDU-2026-00146',
    studentId: 's-6',
    groupId: 'g-4',
    amount: 300000,
    month: '2026-12',
    date: '2026-12-02',
    method: 'cash',
    note: 'Avans to‘lov',
    createdBy: 'Madina Alimova'
  }
];

export const INITIAL_SCHEDULE: ScheduleSession[] = [
  {
    id: 'sch-1',
    groupId: 'g-1',
    teacherId: 't-1',
    dayOfWeek: 'Dushanba',
    date: '2026-11-30',
    startTime: '14:00',
    endTime: '16:00',
    room: '301-xona',
    topic: 'React Hooks & Context API',
    status: 'scheduled'
  },
  {
    id: 'sch-2',
    groupId: 'g-1',
    teacherId: 't-1',
    dayOfWeek: 'Chorshanba',
    date: TODAY,
    startTime: '14:00',
    endTime: '16:00',
    room: '301-xona',
    topic: 'TypeScript Generics va Custom Hooks',
    status: 'scheduled'
  },
  {
    id: 'sch-3',
    groupId: 'g-3',
    teacherId: 't-3',
    dayOfWeek: 'Chorshanba',
    date: TODAY,
    startTime: '09:00',
    endTime: '11:00',
    room: '204-xona',
    topic: 'IELTS Writing Task 2 — Essay Structure',
    status: 'scheduled'
  },
  {
    id: 'sch-4',
    groupId: 'g-2',
    teacherId: 't-2',
    dayOfWeek: 'Payshanba',
    date: '2026-12-03',
    startTime: '16:30',
    endTime: '18:30',
    room: '302-xona',
    topic: 'FastAPI Dependency Injection & JWT',
    status: 'scheduled'
  },
  {
    id: 'sch-5',
    groupId: 'g-4',
    teacherId: 't-4',
    dayOfWeek: 'Shanba',
    date: '2026-12-05',
    startTime: '10:00',
    endTime: '12:00',
    room: '105-xona',
    topic: 'Logarifmlar va ko‘rsatkichli tenglamalar',
    status: 'scheduled'
  }
];

export const INITIAL_GRADES: GradeRecord[] = [
  {
    id: 'gr-1',
    studentId: 's-1',
    groupId: 'g-1',
    teacherId: 't-1',
    title: 'React State & Props Test',
    type: 'quiz',
    score: 94,
    maxScore: 100,
    date: '2026-11-28',
    comment: 'A’lo darajada yechilgan!'
  },
  {
    id: 'gr-2',
    studentId: 's-1',
    groupId: 'g-1',
    teacherId: 't-1',
    title: 'Todo App Uy vazifasi',
    type: 'homework',
    score: 98,
    maxScore: 100,
    date: '2026-11-30',
    comment: 'UI juda toza va TypeScript xatosiz.'
  },
  {
    id: 'gr-3',
    studentId: 's-2',
    groupId: 'g-1',
    teacherId: 't-1',
    title: 'React State & Props Test',
    type: 'quiz',
    score: 86,
    maxScore: 100,
    date: '2026-11-28',
    comment: 'Yaxshi natija.'
  },
  {
    id: 'gr-4',
    studentId: 's-4',
    groupId: 'g-3',
    teacherId: 't-3',
    title: 'Mock IELTS Speaking',
    type: 'exam',
    score: 75,
    maxScore: 100,
    date: '2026-12-01',
    comment: '7.0 band darajasida, fluency yaxshi.'
  }
];

export const INITIAL_HOMEWORK: HomeworkTask[] = [
  {
    id: 'hw-1',
    groupId: 'g-1',
    teacherId: 't-1',
    title: 'E-commerce Savatcha (Cart) komponenti',
    description: 'Context API yordamida mahsulot qo‘shish, o‘chirish va umumiy summani hisoblash.',
    dueDate: '2026-12-05',
    createdAt: '2026-12-01'
  },
  {
    id: 'hw-2',
    groupId: 'g-3',
    teacherId: 't-3',
    title: '250 so‘zli Opinion Essay',
    description: 'Mavzu: Technology makes people more isolated or connected?',
    dueDate: '2026-12-04',
    createdAt: '2026-12-02'
  }
];

export const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'n-1',
    title: 'To‘lov muddati eslatmasi',
    message: 'Javohirbek Sobirov (Frontend-24) dekabr oyi uchun 850,000 so‘m to‘lovni hali amalga oshirmadi.',
    type: 'payment',
    date: '2026-12-02 09:30',
    read: false,
    targetRole: 'admin'
  },
  {
    id: 'n-2',
    title: 'O‘quvchi darsga kelmadi',
    message: 'Javohirbek Sobirov bugungi 14:00 dagi darsga sababsiz kelmadi. Ota-onaga xabar yuborish tavsiya etiladi.',
    type: 'attendance',
    date: '2026-12-02 14:15',
    read: false,
    targetRole: 'all'
  },
  {
    id: 'n-3',
    title: 'Yangi uy vazifasi berildi',
    message: 'Dilshod Normatov Frontend-24 guruhiga yangi uy vazifasi yukladi.',
    type: 'announcement',
    date: '2026-12-01 18:00',
    read: true,
    targetRole: 'student'
  }
];

export const INITIAL_TELEGRAM: TelegramConfig = {
  enabled: true,
  botToken: '7412890123:AAF9xK_demo_edu_bot_token',
  chatId: '-100198273645',
  notifyOnAbsent: true,
  notifyOnPayment: true,
  notifyOnNewStudent: true
};

export const MONTHLY_FINANCE_DATA = [
  { month: 'Iyul', tushum: 28500000, xarajat: 18000000 },
  { month: 'Avgust', tushum: 34200000, xarajat: 19500000 },
  { month: 'Sentyabr', tushum: 46800000, xarajat: 24000000 },
  { month: 'Oktyabr', tushum: 52400000, xarajat: 26500000 },
  { month: 'Noyabr', tushum: 58900000, xarajat: 28000000 },
  { month: 'Dekabr', tushum: 64500000, xarajat: 29500000 }
];
