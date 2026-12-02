-- ==============================================================================
-- EDU TIZIM — LMS SUPABASE DATABASE SCHEMA (PostgreSQL)
-- ==============================================================================

-- 1. ENUMS (Rollar, Statuslar, Turlar)
CREATE TYPE user_role AS ENUM ('student', 'teacher', 'admin');
CREATE TYPE course_status AS ENUM ('draft', 'pending', 'approved', 'rejected');
CREATE TYPE lesson_type AS ENUM ('video', 'article', 'quiz');
CREATE TYPE submission_status AS ENUM ('submitted', 'graded', 'rejected');

-- 2. USERS / PROFILES JADVALI (Supabase Auth bilan bog'langan)
CREATE TABLE profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT NOT NULL,
  avatar_url TEXT,
  role user_role DEFAULT 'student',
  is_blocked BOOLEAN DEFAULT false,
  bio TEXT,
  headline TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. CATEGORIES JADVALI
CREATE TABLE categories (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  icon TEXT,
  description TEXT
);

-- 4. COURSES (KURSLAR) JADVALI
CREATE TABLE courses (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  teacher_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  category_id UUID REFERENCES categories(id) ON DELETE SET NULL,
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT NOT NULL,
  thumbnail_url TEXT,
  promo_video_url TEXT,
  level TEXT CHECK (level IN ('boshlangich', 'orta', 'yuqori', 'barcha_darajalar')) DEFAULT 'barcha_darajalar',
  price NUMERIC(10, 2) DEFAULT 0, -- 0 bo'lsa tekin kurs
  is_free BOOLEAN DEFAULT false,
  status course_status DEFAULT 'pending', -- O'qituvchi yaratganda pending, admin tasdiqlaydi
  rejection_reason TEXT,
  duration_hours INT DEFAULT 0,
  language TEXT DEFAULT 'O''zbek',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 5. MODULES (MODULLAR / BO'LIMLAR)
CREATE TABLE modules (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  course_id UUID REFERENCES courses(id) ON DELETE CASCADE NOT NULL,
  title TEXT NOT NULL,
  order_index INT NOT NULL DEFAULT 1,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 6. LESSONS (DARSLAR) JADVALI
CREATE TABLE lessons (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  module_id UUID REFERENCES modules(id) ON DELETE CASCADE NOT NULL,
  title TEXT NOT NULL,
  type lesson_type DEFAULT 'video',
  video_url TEXT,
  duration_minutes INT DEFAULT 10,
  content TEXT, -- Matnli dars yoki dars tavsifi (Markdown/HTML)
  attachment_url TEXT, -- Qo'shimcha fayl / slayd / manba havolasi
  order_index INT NOT NULL DEFAULT 1,
  is_free_preview BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 7. QUIZZES (TEST SAVOLLARI)
CREATE TABLE quizzes (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  lesson_id UUID REFERENCES lessons(id) ON DELETE CASCADE NOT NULL,
  question TEXT NOT NULL,
  options JSONB NOT NULL, -- Array: ["A javob", "B javob", "C javob", "D javob"]
  correct_option_index INT NOT NULL, -- 0, 1, 2, 3
  explanation TEXT
);

-- 8. ENROLLMENTS (KURSLARGA YOZILISH)
CREATE TABLE enrollments (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  course_id UUID REFERENCES courses(id) ON DELETE CASCADE NOT NULL,
  progress_percent INT DEFAULT 0,
  is_completed BOOLEAN DEFAULT false,
  completed_at TIMESTAMP WITH TIME ZONE,
  enrolled_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  UNIQUE(user_id, course_id)
);

-- 9. LESSON_PROGRESS (DARSLARNING TUGATILGANLIGI)
CREATE TABLE lesson_progress (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  enrollment_id UUID REFERENCES enrollments(id) ON DELETE CASCADE NOT NULL,
  lesson_id UUID REFERENCES lessons(id) ON DELETE CASCADE NOT NULL,
  completed BOOLEAN DEFAULT true,
  completed_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  UNIQUE(enrollment_id, lesson_id)
);

-- 10. ASSIGNMENTS & SUBMISSIONS (UY VAZIFALARI TOPSHIRISH)
CREATE TABLE submissions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  lesson_id UUID REFERENCES lessons(id) ON DELETE CASCADE NOT NULL,
  student_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  content TEXT NOT NULL,
  file_url TEXT,
  grade INT, -- 0 dan 100 gacha
  feedback TEXT, -- O'qituvchi sharhi
  status submission_status DEFAULT 'submitted',
  submitted_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  graded_at TIMESTAMP WITH TIME ZONE
);

-- 11. LESSON_COMMENTS (DARSDAGI SAVOL-JAVOBLAR VA IZOHLAR)
CREATE TABLE lesson_comments (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  lesson_id UUID REFERENCES lessons(id) ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  comment TEXT NOT NULL,
  parent_id UUID REFERENCES lesson_comments(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 12. CERTIFICATES (AVTOMATIK SERTIFIKATLAR)
CREATE TABLE certificates (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  certificate_number TEXT UNIQUE NOT NULL, -- Masalan: EDU-2025-98432
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  course_id UUID REFERENCES courses(id) ON DELETE CASCADE NOT NULL,
  issued_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  UNIQUE(user_id, course_id)
);

-- 13. ROW LEVEL SECURITY (RLS) SIYOSATLARI
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE enrollments ENABLE ROW LEVEL SECURITY;
ALTER TABLE lesson_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE certificates ENABLE ROW LEVEL SECURITY;

-- Oddiy foydalanuvchilar faqat tasdiqlangan kurslarni ko'rishi mumkin
CREATE POLICY "Ommaviy kurslarni ko'rish" ON courses
  FOR SELECT USING (status = 'approved' OR auth.uid() = teacher_id);

-- O'quvchi o'z progressini ko'rishi va yangilashi mumkin
CREATE POLICY "O'z enrollmentlarini boshqarish" ON enrollments
  FOR ALL USING (auth.uid() = user_id);
