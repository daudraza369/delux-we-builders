import { Router } from 'express';
import bcrypt from 'bcryptjs';
import multer from 'multer';
import { writeFileSync, existsSync, mkdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { db } from '../db.js';
import { authMiddleware, createToken } from '../middleware/auth.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const router = Router();

const uploadDir = join(__dirname, '..', '..', 'public', 'images');
if (!existsSync(uploadDir)) mkdirSync(uploadDir, { recursive: true });

const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowed = ['image/png', 'image/jpeg', 'image/jpg', 'image/gif', 'image/svg+xml'];
    if (allowed.includes(file.mimetype)) cb(null, true);
    else cb(new Error('Only PNG, JPG, GIF, SVG allowed'));
  },
});

router.post('/login', (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ error: 'Email and password required' });
    const user = db.prepare('SELECT * FROM admin_users WHERE email = ?').get(email);
    if (!user || !bcrypt.compareSync(password, user.password_hash)) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    const token = createToken({ id: user.id, email: user.email });
    res.json({ token, user: { email: user.email } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Login failed' });
  }
});

router.get('/inquiries', authMiddleware, (req, res) => {
  try {
    const { status } = req.query;
    let sql = 'SELECT * FROM inquiries ORDER BY created_at DESC';
    const params = [];
    if (status && status !== 'all') {
      sql = 'SELECT * FROM inquiries WHERE status = ? ORDER BY created_at DESC';
      params.push(status);
    }
    const rows = params.length ? db.prepare(sql).all(...params) : db.prepare(sql).all();
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch inquiries' });
  }
});

router.patch('/inquiries/:id', authMiddleware, (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    if (!status) return res.status(400).json({ error: 'Status required' });
    db.prepare('UPDATE inquiries SET status = ? WHERE id = ?').run(status, id);
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update inquiry' });
  }
});

router.get('/gallery', authMiddleware, (req, res) => {
  try {
    const rows = db.prepare('SELECT * FROM gallery_projects ORDER BY display_order ASC, id ASC').all();
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch gallery' });
  }
});

router.post('/gallery', authMiddleware, upload.single('image'), (req, res) => {
  try {
    const { title, category, location, description } = req.body;
    if (!title || !category) return res.status(400).json({ error: 'Title and category required' });

    let imagePath = null;
    if (req.file) {
      const ext = req.file.originalname.split('.').pop() || 'jpg';
      const filename = `gallery-${Date.now()}.${ext}`;
      const filepath = join(uploadDir, filename);
      writeFileSync(filepath, req.file.buffer);
      imagePath = `/images/${filename}`;
    } else {
      return res.status(400).json({ error: 'Image required' });
    }

    const stmt = db.prepare(
      'INSERT INTO gallery_projects (title, category, location, description, image_path, aspect) VALUES (?, ?, ?, ?, ?, ?)'
    );
    const result = stmt.run(title, category || '', location || '', description || '', imagePath, req.body.aspect || '4/3');
    res.status(201).json({ id: result.lastInsertRowid });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to add project' });
  }
});

router.put('/gallery/:id', authMiddleware, upload.single('image'), (req, res) => {
  try {
    const { id } = req.params;
    const { title, category, location, description, aspect } = req.body;
    const existing = db.prepare('SELECT * FROM gallery_projects WHERE id = ?').get(id);
    if (!existing) return res.status(404).json({ error: 'Project not found' });

    let imagePath = existing.image_path;
    if (req.file) {
      const ext = req.file.originalname.split('.').pop() || 'jpg';
      const filename = `gallery-${Date.now()}.${ext}`;
      const filepath = join(uploadDir, filename);
      writeFileSync(filepath, req.file.buffer);
      imagePath = `/images/${filename}`;
    }

    db.prepare(
      'UPDATE gallery_projects SET title=?, category=?, location=?, description=?, image_path=?, aspect=? WHERE id=?'
    ).run(title || existing.title, category || existing.category, location ?? existing.location, description ?? existing.description, imagePath, aspect || existing.aspect, id);
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update project' });
  }
});

router.delete('/gallery/:id', authMiddleware, (req, res) => {
  try {
    const { id } = req.params;
    db.prepare('DELETE FROM gallery_projects WHERE id = ?').run(id);
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to delete project' });
  }
});

router.get('/services', authMiddleware, (req, res) => {
  try {
    const rows = db.prepare('SELECT * FROM services ORDER BY display_order ASC, id ASC').all();
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch services' });
  }
});

router.post('/services', authMiddleware, upload.single('image'), (req, res) => {
  try {
    const { title, description, icon, price, alt } = req.body;
    if (!title || !description) return res.status(400).json({ error: 'Title and description required' });
    let image = req.body.image || '/images/service-remodeling.jpg';
    if (req.file) {
      const ext = req.file.originalname.split('.').pop() || 'jpg';
      const filename = `service-${Date.now()}.${ext}`;
      const filepath = join(uploadDir, filename);
      writeFileSync(filepath, req.file.buffer);
      image = `/images/${filename}`;
    }
    const stmt = db.prepare('INSERT INTO services (title, description, image, icon, price, alt) VALUES (?, ?, ?, ?, ?, ?)');
    const result = stmt.run(title, description, image, icon || 'architecture', price || '', alt || '');
    res.status(201).json({ id: result.lastInsertRowid });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to add service' });
  }
});

router.put('/services/:id', authMiddleware, upload.single('image'), (req, res) => {
  try {
    const { id } = req.params;
    const existing = db.prepare('SELECT * FROM services WHERE id = ?').get(id);
    if (!existing) return res.status(404).json({ error: 'Service not found' });
    let image = existing.image;
    if (req.file) {
      const ext = req.file.originalname.split('.').pop() || 'jpg';
      const filename = `service-${Date.now()}.${ext}`;
      const filepath = join(uploadDir, filename);
      writeFileSync(filepath, req.file.buffer);
      image = `/images/${filename}`;
    }
    const { title, description, icon, price, alt } = req.body;
    db.prepare('UPDATE services SET title=?, description=?, image=?, icon=?, price=?, alt=? WHERE id=?').run(
      title || existing.title, description || existing.description, image, icon || existing.icon, price ?? existing.price, alt ?? existing.alt, id
    );
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update service' });
  }
});

router.delete('/services/:id', authMiddleware, (req, res) => {
  try {
    db.prepare('DELETE FROM services WHERE id = ?').run(req.params.id);
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to delete service' });
  }
});

router.get('/settings', authMiddleware, (req, res) => {
  try {
    const rows = db.prepare('SELECT key, value FROM settings').all();
    const obj = {};
    for (const { key, value } of rows) {
      try {
        obj[key] = JSON.parse(value);
      } catch {
        obj[key] = value;
      }
    }
    res.json(obj);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch settings' });
  }
});

router.put('/settings', authMiddleware, (req, res) => {
  try {
    const body = req.body;
    const stmt = db.prepare('INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)');
    for (const [key, value] of Object.entries(body)) {
      stmt.run(key, typeof value === 'string' ? value : JSON.stringify(value));
    }
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update settings' });
  }
});

router.post('/upload', authMiddleware, upload.single('file'), (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'No file uploaded' });
    const ext = req.file.originalname.split('.').pop() || 'jpg';
    const filename = `upload-${Date.now()}.${ext}`;
    const filepath = join(uploadDir, filename);
    writeFileSync(filepath, req.file.buffer);
    res.json({ url: `/images/${filename}` });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Upload failed' });
  }
});

export default router;
