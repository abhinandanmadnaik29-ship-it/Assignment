SHOW DATABASES;
CREATE DATABASE course_management;
SHOW DATABASES;
USE course_management;
CREATE TABLE users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    phone VARCHAR(15),
    designation VARCHAR(100),
    role ENUM('admin', 'coordinator', 'staff') NOT NULL,
    status ENUM('active', 'inactive') DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE courses (
    course_id INT AUTO_INCREMENT PRIMARY KEY,
    course_name VARCHAR(150) NOT NULL,
    description TEXT,
    start_date DATE,
    end_date DATE,
    total_planned_hours DECIMAL(8,2) DEFAULT 0,
    status ENUM('active', 'completed', 'inactive')
        DEFAULT 'active'
);
show tables;


CREATE TABLE modules (
    module_id INT AUTO_INCREMENT PRIMARY KEY,
    course_id INT NOT NULL,
    module_name VARCHAR(150) NOT NULL,
    description TEXT,
    planned_hours DECIMAL(8,2) DEFAULT 0,
    status ENUM('active', 'completed', 'inactive')
        DEFAULT 'active',

    FOREIGN KEY (course_id)
        REFERENCES courses(course_id)
        ON DELETE RESTRICT
);
CREATE TABLE schedules (
    schedule_id INT AUTO_INCREMENT PRIMARY KEY,
    module_id INT NOT NULL,
    staff_id INT NOT NULL,
    schedule_date DATE NOT NULL,
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,

    session_type ENUM(
        'lecture',
        'practical',
        'training'
    ) DEFAULT 'lecture',

    topic VARCHAR(255),

    status ENUM(
        'scheduled',
        'completed',
        'cancelled'
    ) DEFAULT 'scheduled',

    created_by INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (module_id)
        REFERENCES modules(module_id),

    FOREIGN KEY (staff_id)
        REFERENCES users(user_id),

    FOREIGN KEY (created_by)
        REFERENCES users(user_id)
);
CREATE TABLE teaching_logs (
    log_id INT AUTO_INCREMENT PRIMARY KEY,
    schedule_id INT NOT NULL,
    staff_id INT NOT NULL,
    topics_covered TEXT NOT NULL,
    actual_start_time TIME,
    actual_end_time TIME,
    hours_completed DECIMAL(5,2) NOT NULL DEFAULT 0,
    attendance_count INT DEFAULT 0,
    remarks TEXT,

    status ENUM(
        'pending',
        'approved',
        'rejected'
    ) DEFAULT 'pending',

    reviewed_by INT NULL,
    rejection_reason TEXT,
    reviewed_at TIMESTAMP NULL,
    submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (schedule_id)
        REFERENCES schedules(schedule_id),

    FOREIGN KEY (staff_id)
        REFERENCES users(user_id),

    FOREIGN KEY (reviewed_by)
        REFERENCES users(user_id),

    UNIQUE (schedule_id)
);

INSERT INTO users
(name, email, password_hash, phone, designation, role, status)
VALUES
('Rahul Patil', 'rahul@gmail.com', 'admin123', '9876543210', 'System Admin', 'admin', 'active'),

('Amit Sharma', 'amit@gmail.com', 'coord123', '9876543211', 'Course Coordinator', 'coordinator', 'active'),

('Sneha Desai', 'sneha@gmail.com', 'coord456', '9876543212', 'Academic Coordinator', 'coordinator', 'active'),

('Omkar Kalekar', 'omkar@gmail.com', 'staff123', '9876543213', 'Assistant Professor', 'staff', 'active'),

('Priya Patil', 'priya@gmail.com', 'staff456', '9876543214', 'Lecturer', 'staff', 'active'),

('Rohit Joshi', 'rohit@gmail.com', 'staff789', '9876543215', 'Lab Instructor', 'staff', 'active');

INSERT INTO courses
(course_name, description, start_date, end_date, total_planned_hours, status)
VALUES
('Full Stack Web Development', 'Complete frontend and backend development course', '2026-12-01', '2027-03-31', 120, 'active'),

('Python Programming', 'Python programming from basic to advanced', '2026-11-15', '2027-02-15', 90, 'active'),

('Data Science and Machine Learning', 'Introduction to data science and ML algorithms', '2026-10-01', '2027-01-31', 100, 'active'),

('Database Management System', 'SQL, MySQL and database concepts', '2026-09-01', '2026-11-30', 60, 'completed');

INSERT INTO modules
(course_id, module_name, description, planned_hours, status)
VALUES
(1, 'HTML and CSS', 'Introduction to HTML and CSS', 20, 'completed'),

(1, 'JavaScript', 'JavaScript programming and DOM manipulation', 25, 'active'),

(1, 'ReactJS', 'Frontend development using ReactJS', 30, 'active'),

(1, 'NodeJS', 'Backend development using NodeJS', 25, 'active'),

(2, 'Python Basics', 'Variables, loops, functions and OOP', 30, 'completed'),

(2, 'Advanced Python', 'Libraries and advanced programming', 30, 'active'),

(3, 'Machine Learning', 'Supervised and unsupervised learning', 40, 'active'),

(3, 'Data Analysis', 'Data analysis using Pandas and NumPy', 30, 'active'),

(4, 'MySQL Basics', 'SQL queries and database operations', 20, 'completed'),

(4, 'Advanced SQL', 'Joins, subqueries and stored procedures', 20, 'completed');

SELECT* from users;
SELECT* FROM courses;
SELECT* FROM modules;

