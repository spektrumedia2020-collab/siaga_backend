import { Router } from 'express';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
import { findUserWithRole } from '../models/auth.model.js';

dotenv.config();

const router = Router();
const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret';

router.post('/login', async (req, res) => {
  const { username, password } = req.body || {};

  if (!username || !password) {
    return res.status(400).json({ success: false, message: 'Username dan password wajib diisi', code: 'BAD_REQUEST' });
  }

  const user = await findUserWithRole(username, password);
  if (!user) {
    return res.status(401).json({ success: false, message: 'Kredensial tidak valid', code: 'UNAUTHORIZED' });
  }

  const token = jwt.sign({ sub: user.id_user, role: user.kode_role || 'USER' }, JWT_SECRET, { expiresIn: '8h' });
  return res.json({ success: true, token, user: { id: user.id_user, username: user.username, nama: user.nama, role: user.kode_role } });
});

export default router;
