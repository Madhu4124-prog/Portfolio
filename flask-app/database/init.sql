CREATE DATABASE IF NOT EXISTS portfolio_db;
USE portfolio_db;

CREATE TABLE IF NOT EXISTS admin_users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS projects (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    description TEXT NOT NULL,
    tech_stack VARCHAR(500),
    github_url VARCHAR(500),
    live_url VARCHAR(500),
    image_url VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS contact_messages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    message TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    is_read BOOLEAN DEFAULT FALSE
);

CREATE TABLE IF NOT EXISTS certifications (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(200) NOT NULL,
    issuer VARCHAR(100) NOT NULL,
    year VARCHAR(10),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO certifications (name, issuer, year)
SELECT * FROM (
    SELECT 'Java Bootcamp', 'Udemy', '2025'
) AS tmp
WHERE NOT EXISTS (
    SELECT 1 FROM certifications WHERE name = 'Java Bootcamp' AND issuer = 'Udemy' AND year = '2025'
)
UNION ALL
SELECT * FROM (
    SELECT 'Programming Fundamentals using Python', 'Infosys', '2025'
) AS tmp2
WHERE NOT EXISTS (
    SELECT 1 FROM certifications WHERE name = 'Programming Fundamentals using Python' AND issuer = 'Infosys' AND year = '2025'
);

INSERT INTO projects (title, description, tech_stack, github_url, created_at)
SELECT * FROM (
    SELECT
        'Online Examination System with Result Analysis' AS title,
        'A web-based platform to conduct online exams and generate results with role-based access for Admin, Teacher, and Student users. Built with Flask backend and SQLite database.' AS description,
        'Python, Flask, HTML, CSS, SQLite' AS tech_stack,
        'https://github.com/Madhu4124-prog/Online-Examination-System' AS github_url,
        '2025-01-01 00:00:00' AS created_at
) AS p1
WHERE NOT EXISTS (SELECT 1 FROM projects WHERE title = 'Online Examination System with Result Analysis')
UNION ALL
SELECT * FROM (
    SELECT
        'ThinkCraft - Design Thinking Game' AS title,
        'An interactive web application based on design thinking concepts with quiz functionality, feedback, and progress tracking. Implemented gamification features with points and levels.' AS description,
        'HTML, CSS, JavaScript' AS tech_stack,
        'https://github.com/Madhu4124-prog/ThinkCraft-' AS github_url,
        '2025-11-01 00:00:00' AS created_at
) AS p2
WHERE NOT EXISTS (SELECT 1 FROM projects WHERE title = 'ThinkCraft - Design Thinking Game')
UNION ALL
SELECT * FROM (
    SELECT
        'Maher-Joti Portfolio' AS title,
        'A responsive multi-page portfolio website focused on layout structure, styling consistency, and clean navigation.' AS description,
        'HTML, CSS' AS tech_stack,
        'https://github.com/Madhu4124-prog/Maher-Joti-Portfolio' AS github_url,
        '2025-06-01 00:00:00' AS created_at
) AS p3
WHERE NOT EXISTS (SELECT 1 FROM projects WHERE title = 'Maher-Joti Portfolio');
