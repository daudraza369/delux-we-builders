import Database from 'better-sqlite3';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { mkdirSync, existsSync } from 'fs';
import bcrypt from 'bcryptjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const dataDir = join(__dirname, '..', 'data');
if (!existsSync(dataDir)) mkdirSync(dataDir, { recursive: true });
const dbPath = join(dataDir, 'delux.db');
const db = new Database(dbPath);

export function getDbPath() {
  return dbPath;
}

export function initDb() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS admin_users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      created_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS inquiries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT,
      service TEXT,
      message TEXT NOT NULL,
      status TEXT DEFAULT 'new',
      created_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS gallery_projects (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      category TEXT NOT NULL,
      location TEXT,
      description TEXT,
      image_path TEXT NOT NULL,
      aspect TEXT DEFAULT '4/3',
      display_order INTEGER DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS services (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT NOT NULL,
      image TEXT NOT NULL,
      icon TEXT,
      alt TEXT,
      display_order INTEGER DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );
  `);

  try {
    const cols = db.prepare("PRAGMA table_info(services)").all();
    if (cols.some((c) => c.name === 'price')) {
      db.exec('ALTER TABLE services DROP COLUMN price');
    }
  } catch (_) {}

  seedIfEmpty();
}

function seedIfEmpty() {
  // Seed settings when empty
  const settingsCount = db.prepare('SELECT COUNT(*) as c FROM settings').get();
  if (settingsCount.c === 0) {
    const defaultSettings = [
      ['logo_url', '/fullfinalllogo.svg'],
      ['site_name', 'D-Lux We Builders'],
      ['contact_phone', '516-790-2544'],
      ['contact_email', 'dluxwebuilder786@gmail.com'],
      ['address', '1503 Bellmore Ave, North Bellmore, NY 11710'],
      ['footer_text', 'Transforming houses into dream homes with precision, quality, and a deluxe touch. Serving North Bellmore and the greater Long Island area.'],
    ];
    const insertSetting = db.prepare('INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)');
    for (const [k, v] of defaultSettings) {
      insertSetting.run(k, v);
    }
  }

  // Seed gallery when empty
  const galleryCount = db.prepare('SELECT COUNT(*) as c FROM gallery_projects').get();
  if (galleryCount.c === 0) {
    const galleryItems = [
      ['Marble Island Renovation', 'Kitchens', 'North Bellmore, NY', 'Modern spacious kitchen with marble island', '/images/gallery-kitchen-1.jpg', '4/3'],
      ['Contemporary Facade', 'Exteriors', 'Merrick, NY', 'Modern house facade', '/images/gallery-exterior-1.jpg', '3/4'],
      ['Gold & Marble Suite', 'Bathrooms', 'Garden City, NY', 'Luxury bathroom', '/images/gallery-bath-1.jpg', 'square'],
      ['Custom Built-Ins', 'Carpentry', 'Wantagh, NY', 'Custom cabinetry', '/images/gallery-carpentry-1.jpg', '16/10'],
      ['Dark Wood Modernism', 'Kitchens', 'Syosset, NY', 'Minimalist kitchen', '/images/gallery-kitchen-2.jpg', '3/4'],
      ['Oasis Pool & Patio', 'Exteriors', 'Massapequa, NY', 'Backyard renovation', '/images/gallery-exterior-2.jpg', '16/9'],
      ['Spa Retreat', 'Bathrooms', 'Huntington, NY', 'Master bathroom', '/images/gallery-bath-2.jpg', '4/5'],
      ['Floating Staircase', 'Carpentry', 'Plainview, NY', 'Modern staircase', '/images/gallery-carpentry-2.jpg', 'square'],
      ['Open Concept Living', 'Kitchens', 'North Bellmore, NY', 'Living and kitchen', '/images/hero.jpg', '4/3'],
      ['Modern Residence', 'Exteriors', 'Long Island, NY', 'House exterior', '/images/about-exterior.jpg', '3/4'],
      ['Fine Woodwork', 'Carpentry', 'Bellmore, NY', 'Custom carpentry', '/images/service-carpentry.jpg', '4/3'],
      ['Elegant Vanity', 'Bathrooms', 'North Bellmore, NY', 'Bathroom renovation', '/images/service-kitchen-bath.jpg', '16/9'],
    ];
    const insertGallery = db.prepare(
      'INSERT INTO gallery_projects (title, category, location, description, image_path, aspect, display_order) VALUES (?, ?, ?, ?, ?, ?, ?)'
    );
    galleryItems.forEach((row, i) => insertGallery.run(...row, i));
    console.log('Seeded 12 default gallery projects.');
  }

  // Seed services when empty
  const servicesCount = db.prepare('SELECT COUNT(*) as c FROM services').get();
  if (servicesCount.c === 0) {
    const servicesItems = [
      ['Remodeling', 'Full-scale renovations transforming existing spaces into modern masterpieces.', '/images/service-remodeling.jpg', 'architecture', 'Modern living room renovation'],
      ['Carpentry', 'Custom woodwork, cabinetry, and structural framing with artisanal detail.', '/images/service-carpentry.jpg', 'carpenter', 'Custom wooden shelving'],
      ['Flooring', 'Luxury hardwood, tile, and stone installation for durable elegance.', '/images/service-flooring.jpg', 'grid_view', 'Luxury marble flooring'],
      ['MEP Engineering', 'Seamless integration of mechanical, electrical, and plumbing systems.', '/images/service-mep.jpg', 'electrical_services', 'MEP installation'],
      ['Painting', 'Flawless interior and exterior finishes.', '/images/service-painting.jpg', 'format_paint', 'Interior painting'],
    ];
    const insertService = db.prepare(
      'INSERT INTO services (title, description, image, icon, alt, display_order) VALUES (?, ?, ?, ?, ?, ?)'
    );
    servicesItems.forEach((row, i) => insertService.run(...row, i));
    console.log('Seeded 5 default services.');
  }

  // Seed admin user when empty
  const adminCount = db.prepare('SELECT COUNT(*) as c FROM admin_users').get();
  if (adminCount.c === 0) {
    const email = process.env.ADMIN_EMAIL || 'admin@deluxwe.com';
    const password = process.env.ADMIN_PASSWORD || 'admin123';
    const hash = bcrypt.hashSync(password, 10);
    db.prepare('INSERT INTO admin_users (email, password_hash) VALUES (?, ?)').run(email, hash);
    console.log('Created default admin:', email);
  }
}

export { db };
