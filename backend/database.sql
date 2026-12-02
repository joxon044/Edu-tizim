-- EDU MANAGEMENT SYSTEM — POSTGRESQL DATABASE SCHEMA

CREATE TYPE user_role AS ENUM ('super_admin', 'admin', 'teacher', 'student');
CREATE TYPE group_status AS ENUM ('active', 'completed', 'paused');
CREATE TYPE attendance_status AS ENUM ('present', 'late', 'absent', 'excused');
CREATE TYPE payment_method AS ENUM ('cash', 'card', 'transfer');

CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    full_name VARCHAR(150) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    phone VARCHAR(30),
    password_hash TEXT NOT NULL,
    role user_role NOT NULL DEFAULT 'student',
    avatar_url TEXT,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE courses (
    id SERIAL PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    code VARCHAR(30) UNIQUE NOT NULL,
    price NUMERIC(12, 2) NOT NULL,
    duration_months INT NOT NULL,
    description TEXT
);

CREATE TABLE teachers (
    id SERIAL PRIMARY KEY,
    user_id INT REFERENCES users(id) ON DELETE CASCADE,
    specialty VARCHAR(150) NOT NULL,
    monthly_salary NUMERIC(12, 2) DEFAULT 0,
    hire_date DATE DEFAULT CURRENT_DATE
);

CREATE TABLE groups (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    course_id INT REFERENCES courses(id) ON DELETE RESTRICT,
    teacher_id INT REFERENCES teachers(id) ON DELETE SET NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    days VARCHAR(50) NOT NULL,
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    room VARCHAR(50),
    status group_status DEFAULT 'active'
);

CREATE TABLE students (
    id SERIAL PRIMARY KEY,
    user_id INT REFERENCES users(id) ON DELETE CASCADE,
    parent_phone VARCHAR(30) NOT NULL,
    birth_date DATE,
    course_id INT REFERENCES courses(id),
    group_id INT REFERENCES groups(id),
    enrolled_date DATE DEFAULT CURRENT_DATE,
    status VARCHAR(20) DEFAULT 'active',
    monthly_fee NUMERIC(12, 2) NOT NULL
);

CREATE TABLE attendance (
    id SERIAL PRIMARY KEY,
    group_id INT REFERENCES groups(id) ON DELETE CASCADE,
    student_id INT REFERENCES students(id) ON DELETE CASCADE,
    lesson_date DATE NOT NULL,
    status attendance_status NOT NULL,
    note TEXT,
    UNIQUE (group_id, student_id, lesson_date)
);

CREATE TABLE payments (
    id SERIAL PRIMARY KEY,
    receipt_number VARCHAR(50) UNIQUE NOT NULL,
    student_id INT REFERENCES students(id) ON DELETE CASCADE,
    group_id INT REFERENCES groups(id),
    amount NUMERIC(12, 2) NOT NULL,
    payment_month VARCHAR(10) NOT NULL,
    payment_date DATE DEFAULT CURRENT_DATE,
    method payment_method NOT NULL,
    note TEXT,
    created_by INT REFERENCES users(id)
);

CREATE TABLE grades (
    id SERIAL PRIMARY KEY,
    student_id INT REFERENCES students(id) ON DELETE CASCADE,
    group_id INT REFERENCES groups(id),
    teacher_id INT REFERENCES teachers(id),
    title VARCHAR(150) NOT NULL,
    grade_type VARCHAR(30) NOT NULL,
    score INT NOT NULL,
    max_score INT DEFAULT 100,
    graded_at DATE DEFAULT CURRENT_DATE,
    comment TEXT
);
