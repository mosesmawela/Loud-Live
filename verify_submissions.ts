import db from './src/db/setup';

try {
  const submissions = db.prepare('SELECT * FROM artist_submissions').all();
  console.log('Submissions found:', submissions.length);
} catch (err) {
  console.error('Database verification failed:', err);
}
