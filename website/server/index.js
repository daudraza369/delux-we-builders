import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { initDb, db, getDbPath } from './db.js';
import inquiriesRouter from './routes/inquiries.js';
import galleryRouter from './routes/gallery.js';
import servicesRouter from './routes/services.js';
import settingsRouter from './routes/settings.js';
import adminRouter from './routes/admin.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
initDb();

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/inquiries', inquiriesRouter);
app.use('/api/gallery', galleryRouter);
app.use('/api/services', servicesRouter);
app.use('/api/settings', settingsRouter);
app.use('/api/admin', adminRouter);

const distPath = join(__dirname, '..', 'dist');
const publicPath = join(__dirname, '..', 'public');
// Serve built assets and static files (dist has everything from build)
app.use(express.static(distPath));
app.use(express.static(publicPath));

app.get('/api/health', (req, res) => {
  try {
    const gallery = db.prepare('SELECT COUNT(*) as c FROM gallery_projects').get();
    const services = db.prepare('SELECT COUNT(*) as c FROM services').get();
    res.json({ ok: true, galleryCount: gallery.c, servicesCount: services.c });
  } catch (e) {
    res.json({ ok: true, error: String(e) });
  }
});

// SPA fallback: serve index.html for any non-API route that didn't match a static file
app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api')) return next();
  res.sendFile('index.html', { root: distPath }, (err) => {
    if (err) {
      res.status(500).send('App failed to load. Run: npm run build');
    }
  });
});

const PORT = process.env.PORT || 5174;
app.listen(PORT, () => {
  const gallery = db.prepare('SELECT COUNT(*) as c FROM gallery_projects').get();
  const services = db.prepare('SELECT COUNT(*) as c FROM services').get();
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`Database: ${getDbPath()} (${gallery.c} gallery, ${services.c} services)`);
});
