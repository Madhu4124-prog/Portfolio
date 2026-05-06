from werkzeug.security import generate_password_hash

username = input('Enter admin username (default: admin): ').strip() or 'admin'
password = input('Enter admin password: ').strip()

if not password:
    print('Password cannot be empty!')
    exit(1)

hashed = generate_password_hash(password)

print('\nAdd this to your database:\n')
print(f"INSERT INTO admin_users (username, password) VALUES ('{username}', '{hashed}');")
print('\nOr update your init.sql with this hash.')
