import Database from 'better-sqlite3';
import path from 'path';
import fs from 'fs';

const dbPath = path.join(process.cwd(), 'loudlive.db');
const db = new Database(dbPath);

export function initDatabase() {
  // Users (Admin/Staff)
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL, -- In prod, hash this
      role TEXT NOT NULL DEFAULT 'Admin', -- Admin, A&R, Booking Manager
      name TEXT
    );
  `);

  // Artists (Roster)
  db.exec(`
    CREATE TABLE IF NOT EXISTS artists (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      genre TEXT,
      location TEXT,
      image_url TEXT,
      stage TEXT DEFAULT 'New Submission', -- Pipeline Stage
      commercial_score REAL DEFAULT 0,
      brand_summary TEXT,
      email TEXT,
      phone TEXT,
      instagram TEXT,
      spotify_id TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);

  // Artist Submissions (Raw intake)
  db.exec(`
    CREATE TABLE IF NOT EXISTS artist_submissions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      artist_name TEXT NOT NULL,
      real_name TEXT,
      email TEXT NOT NULL,
      phone TEXT,
      location TEXT,
      genre TEXT,
      links TEXT, -- JSON
      demo_url TEXT,
      career_goals TEXT,
      status TEXT DEFAULT 'Pending',
      ai_score REAL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);

  // Releases
  db.exec(`
    CREATE TABLE IF NOT EXISTS releases (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      artist_id INTEGER,
      title TEXT NOT NULL,
      type TEXT, -- Single, EP, Album
      genre TEXT,
      release_date DATE,
      distributor TEXT,
      cover_url TEXT,
      status TEXT DEFAULT 'Planned',
      marketing_budget REAL,
      campaign_readiness_score REAL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);

  // Promoters (CRM)
  db.exec(`
    CREATE TABLE IF NOT EXISTS promoters (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      company TEXT,
      email TEXT NOT NULL,
      region TEXT,
      type TEXT, -- Club, Festival, etc.
      priority TEXT DEFAULT 'Standard', -- Emergency, High, Standard, Cold
      capacity INTEGER,
      notes TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);

  // Booking Campaigns
  db.exec(`
    CREATE TABLE IF NOT EXISTS booking_campaigns (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      artist_id INTEGER,
      type TEXT, -- Standard, High Priority, Emergency
      region_target TEXT,
      status TEXT DEFAULT 'Active',
      stats_sent INTEGER DEFAULT 0,
      stats_opened INTEGER DEFAULT 0,
      stats_replied INTEGER DEFAULT 0,
      stats_booked INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);

  // Seed Data if empty
  const userCount = db.prepare('SELECT count(*) as count FROM users').get() as { count: number };
  if (userCount.count === 0) {
    console.log('Seeding database...');
    db.prepare('INSERT INTO users (email, password, name, role) VALUES (?, ?, ?, ?)').run('admin@loudlive.co.za', 'admin123', 'Manasseh', 'Admin');
    
    // Seed Artists
    const insertArtist = db.prepare('INSERT INTO artists (name, genre, location, stage, commercial_score, image_url) VALUES (?, ?, ?, ?, ?, ?)');
    insertArtist.run('Kamo Mphela', 'Amapiano', 'Soweto', 'Signed', 9.5, 'https://images.unsplash.com/photo-1516280440614-6697288d5d38?q=80&w=2070&auto=format&fit=crop');
    insertArtist.run('Deep London', 'Afro House', 'East London', 'Offer Stage', 8.2, 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?q=80&w=1780&auto=format&fit=crop');
    insertArtist.run('Uncle Waffles', 'Amapiano', 'Swaziland', 'Signed', 9.8, 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1964&auto=format&fit=crop');
    
    // Seed Promoters
    const insertPromoter = db.prepare('INSERT INTO promoters (name, company, email, region, type, priority, capacity) VALUES (?, ?, ?, ?, ?, ?, ?)');
    insertPromoter.run('Thabo Molefe', 'Konka Soweto', 'thabo@konka.co.za', 'Gauteng', 'Club', 'High', 5000);
    insertPromoter.run('Sarah Jenkins', 'Rocking the Daisies', 'sarah@rtd.co.za', 'Cape Town', 'Festival', 'Emergency', 25000);
    insertPromoter.run('Mike Smith', 'Origin', 'mike@origin.co.za', 'Durban', 'Club', 'Standard', 1500);
  }
}

export default db;
