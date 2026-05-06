from flask import Flask, render_template, request, redirect, url_for, session, jsonify, flash
from werkzeug.security import generate_password_hash, check_password_hash
import os
from db import fetch_all, fetch_one, execute
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
app.secret_key = os.environ.get('SECRET_KEY', 'your-secret-key-change-in-production')

# Portfolio Data
PORTFOLIO_DATA = {
    'name': 'Pendam Madhu',
    'first_name': 'Madhu',
    'email': 'madhupendam79@gmail.com',
    'phone': '+91-7207099579',
    'location': 'Hyderabad, India',
    'availability': 'Open to internships, learning opportunities, and real-world projects',
    'profile_image': '/static/images/MADHU.png',
    'education': {
        'institution': 'Aurora Deemed to be University, Hyderabad',
        'degree': 'B.Tech in Computer Science (Artificial Intelligence & Machine Learning)',
        'year_range': '2024 - 2028',
        'cgpa': '8.3',
    },
    'summary': 'Second-year Computer Science (AI & ML) student with a growing interest in web development and software engineering. Familiar with building basic full-stack applications and working with databases. Actively learning programming concepts and seeking opportunities to improve technical and problem-solving skills through practical projects.',
    'socials': [
        {'label': 'GitHub', 'url': 'https://github.com/Madhu4124-prog'},
        {'label': 'LinkedIn', 'url': 'https://www.linkedin.com/in/madhu-pendam-749239317/'},
        {'label': 'Email', 'url': 'mailto:madhupendam79@gmail.com'},
    ],
    'hero_stats': [
        {'value': '2024', 'label': 'Started B.Tech Journey'},
        {'value': '8.3', 'label': 'Current CGPA'},
        {'value': '3+', 'label': 'Major Projects'},
        {'value': '2', 'label': 'Certifications'},
    ],
    'skill_levels': [
        {'name': 'Python', 'level': 75},
        {'name': 'Java', 'level': 65},
        {'name': 'JavaScript', 'level': 70},
        {'name': 'React.js', 'level': 65},
        {'name': 'Node.js', 'level': 55},
        {'name': 'HTML/CSS', 'level': 80},
        {'name': 'SQL', 'level': 60},
        {'name': 'C', 'level': 60},
    ],
    'skills': ['Python', 'Java', 'JavaScript', 'C', 'SQL', 'HTML5', 'CSS3', 'React', 'Node.js', 'Express.js', 'Flask', 'MySQL', 'SQLite', 'Git', 'Linux', 'Postman'],
    'typing_texts': ['Full-Stack Learner', 'AI & ML Enthusiast', 'Web Developer', 'Problem Solver'],
}

@app.route('/')
def home():
    featured_projects = fetch_all('SELECT * FROM projects ORDER BY created_at DESC LIMIT 3')
    return render_template('index.html', data=PORTFOLIO_DATA, featured_projects=featured_projects)

@app.route('/about')
def about():
    certifications = fetch_all('SELECT * FROM certifications ORDER BY year DESC')
    all_projects = fetch_all('SELECT * FROM projects ORDER BY created_at DESC')
    return render_template('about.html', data=PORTFOLIO_DATA, certifications=certifications, projects=all_projects)

@app.route('/projects')
def projects():
    all_projects = fetch_all('SELECT * FROM projects ORDER BY created_at DESC')
    all_tech = set()
    for p in all_projects:
        if p.get('tech_stack'):
            for tech in p['tech_stack'].split(','):
                all_tech.add(tech.strip())
    return render_template('projects.html', data=PORTFOLIO_DATA, projects=all_projects, all_tech=sorted(all_tech))

@app.route('/projects/<int:project_id>')
def project_detail(project_id):
    project = fetch_one('SELECT * FROM projects WHERE id = %s', (project_id,))
    if not project:
        return render_template('404.html', data=PORTFOLIO_DATA), 404
    return render_template('project_detail.html', data=PORTFOLIO_DATA, project=project)

@app.route('/contact', methods=['GET', 'POST'])
def contact():
    if request.method == 'POST':
        name = request.form.get('name')
        email = request.form.get('email')
        message = request.form.get('message')

        execute(
            'INSERT INTO contact_messages (name, email, message, created_at) VALUES (%s, %s, %s, NOW())',
            (name, email, message),
        )

        flash('Message sent successfully! I will get back to you soon.', 'success')
        return redirect(url_for('contact'))
    
    return render_template('contact.html', data=PORTFOLIO_DATA)

@app.route('/admin/login', methods=['GET', 'POST'])
def admin_login():
    if request.method == 'POST':
        username = request.form.get('username')
        password = request.form.get('password')

        user = fetch_one('SELECT * FROM admin_users WHERE username = %s', (username,))

        if user and check_password_hash(user['password'], password):
            session['admin_id'] = user['id']
            session['admin_username'] = user['username']
            return redirect(url_for('admin_dashboard'))
        else:
            flash('Invalid credentials. Please try again.', 'error')
    
    return render_template('admin/login.html', data=PORTFOLIO_DATA)

@app.route('/admin/logout')
def admin_logout():
    session.clear()
    return redirect(url_for('home'))

@app.route('/admin')
def admin_dashboard():
    if 'admin_id' not in session:
        return redirect(url_for('admin_login'))

    projects = fetch_all('SELECT * FROM projects ORDER BY created_at DESC')
    message_count_row = fetch_one('SELECT COUNT(*) as count FROM contact_messages')
    message_count = (message_count_row or {}).get('count', 0)
    messages = fetch_all('SELECT * FROM contact_messages ORDER BY created_at DESC LIMIT 10')

    return render_template('admin/dashboard.html', data=PORTFOLIO_DATA, projects=projects, message_count=message_count, messages=messages)

@app.route('/admin/projects/add', methods=['POST'])
def add_project():
    if 'admin_id' not in session:
        return redirect(url_for('admin_login'))
    
    title = request.form.get('title')
    description = request.form.get('description')
    tech_stack = request.form.get('tech_stack')
    github_url = request.form.get('github_url')
    live_url = request.form.get('live_url')
    image_url = request.form.get('image_url')
    
    execute(
        'INSERT INTO projects (title, description, tech_stack, github_url, live_url, image_url, created_at) VALUES (%s, %s, %s, %s, %s, %s, NOW())',
        (title, description, tech_stack, github_url, live_url, image_url),
    )

    flash('Project added successfully!', 'success')
    return redirect(url_for('admin_dashboard'))

@app.route('/admin/projects/delete/<int:project_id>', methods=['POST'])
def delete_project(project_id):
    if 'admin_id' not in session:
        return redirect(url_for('admin_login'))

    execute('DELETE FROM projects WHERE id = %s', (project_id,))

    flash('Project deleted successfully!', 'success')
    return redirect(url_for('admin_dashboard'))

@app.route('/api/projects', methods=['GET'])
def api_projects():
    projects = fetch_all('SELECT * FROM projects ORDER BY created_at DESC')
    return jsonify(projects)

@app.errorhandler(404)
def not_found(e):
    return render_template('404.html', data=PORTFOLIO_DATA), 404

if __name__ == '__main__':
    app.run(debug=True, port=5000)
