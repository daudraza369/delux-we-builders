import { Router } from 'express';
import { db } from '../db.js';

const router = Router();

router.get('/', (req, res) => {
  try {
    const rows = db.prepare(
      "SELECT id, title, category, location, COALESCE(description, '') as description, image_path as image, aspect, created_at FROM gallery_projects ORDER BY display_order ASC, id ASC"
    ).all();
    const items = rows.map((r) => ({
      ...r,
      alt: r.description || `${r.title} - ${r.category}`,
    }));
    res.json(items);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch gallery' });
  }
});

export default router;
