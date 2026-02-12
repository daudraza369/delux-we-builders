import { Router } from 'express';
import { db } from '../db.js';

const router = Router();

router.get('/', (req, res) => {
  try {
    const rows = db.prepare(
      "SELECT id, title, description, image, icon, price, COALESCE(alt, '') as alt FROM services ORDER BY display_order ASC, id ASC"
    ).all();
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch services' });
  }
});

export default router;
