import db from './src/db/setup';

try {
  const user = db.prepare('SELECT * FROM users WHERE email = ?').get('admin@loudlive.co.za');
  console.log('Admin user found:', user);
} catch (err) {
  console.error('Database verification failed:', err);
}
