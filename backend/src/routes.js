import { Router } from 'express';
import { query } from './db.js';

export const router = Router();
const COLS = "id, to_char(day, 'YYYY-MM-DD') AS day, type, minutes, calories, steps";

router.param('device', (req, res, next, id) =>
  /^[a-z0-9-]{10,60}$/.test(id) ? next() : res.status(400).json({ error: 'Invalid id' }));

router.get('/activities/:device', async (req, res) => {
  const { rows } = await query(
    `SELECT ${COLS} FROM activities WHERE device_id = $1 ORDER BY day DESC, id DESC LIMIT 500`,
    [req.params.device]);
  res.json(rows);
});

router.post('/activities/:device', async (req, res) => {
  const { day, type, minutes, calories, steps } = req.body ?? {};
  const numbers = [minutes, calories, steps];
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day) || typeof type !== 'string' || !type || type.length > 30 ||
      !numbers.every((n) => Number.isInteger(n) && n >= 0 && n <= 100000)) {
    return res.status(400).json({ error: 'Invalid activity' });
  }
  const { rows } = await query(
    `INSERT INTO activities (device_id, day, type, minutes, calories, steps)
     VALUES ($1, $2, $3, $4, $5, $6) RETURNING ${COLS}`,
    [req.params.device, day, type, ...numbers]);
  res.status(201).json(rows[0]);
});

router.delete('/activities/:device/:id', async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) return res.status(400).json({ error: 'Invalid id' });
  await query('DELETE FROM activities WHERE id = $1 AND device_id = $2', [id, req.params.device]);
  res.status(204).end();
});
