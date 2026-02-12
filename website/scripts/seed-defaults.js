/**
 * Reset and re-seed the database with default gallery and services.
 * Run from project root: node website/scripts/seed-defaults.js
 * Or from website/: node scripts/seed-defaults.js
 */
import Database from 'better-sqlite3';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { existsSync, mkdirSync } from 'fs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const dataDir = join(__dirname, '..', 'data');
const dbPath = join(dataDir, 'delux.db');

if (!existsSync(dbPath)) {
  console.error('Database not found. Start the server first to create it, then run this script.');
  process.exit(1);
}

const db = new Database(dbPath);

// Clear and re-seed gallery
db.prepare('DELETE FROM gallery_projects').run();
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
console.log('✓ Seeded 12 gallery projects');

// Clear and re-seed services
db.prepare('DELETE FROM services').run();
const servicesItems = [
  ['Remodeling', 'Full-scale renovations transforming existing spaces into modern masterpieces.', '/images/service-remodeling.jpg', 'architecture', 'From $15,000', 'Modern living room renovation'],
  ['Carpentry', 'Custom woodwork, cabinetry, and structural framing with artisanal detail.', '/images/service-carpentry.jpg', 'carpenter', 'From $2,500', 'Custom wooden shelving'],
  ['Flooring', 'Luxury hardwood, tile, and stone installation for durable elegance.', '/images/service-flooring.jpg', 'grid_view', 'From $3/sq ft', 'Luxury marble flooring'],
  ['MEP Engineering', 'Seamless integration of mechanical, electrical, and plumbing systems.', '/images/service-mep.jpg', 'electrical_services', 'From $5,000', 'MEP installation'],
  ['Painting', 'Flawless interior and exterior finishes.', '/images/service-painting.jpg', 'format_paint', 'From $2,000', 'Interior painting'],
];
const insertService = db.prepare(
  'INSERT INTO services (title, description, image, icon, price, alt, display_order) VALUES (?, ?, ?, ?, ?, ?, ?)'
);
servicesItems.forEach((row, i) => insertService.run(...row, i));
console.log('✓ Seeded 5 services');

db.close();
console.log('Done! Restart the server if it is running.');
