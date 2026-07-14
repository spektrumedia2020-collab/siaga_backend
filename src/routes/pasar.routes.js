import { Router } from 'express';
import { getAllPasar, getPasarById, createPasar, updatePasar, deletePasar } from '../models/pasar.model.js';
import { requireFields } from '../utils/validators.js';
import { authenticateJWT, authorizeRoles } from '../middleware/auth.middleware.js';

const router = Router();

router.get('/', authenticateJWT, authorizeRoles('SUPER_ADMIN', 'ADMIN_PASAR', 'KEPALA_PASAR'), async (_req, res) => {
  try {
    const data = await getAllPasar();
    res.json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message, code: 'SERVER_ERROR' });
  }
});

router.get('/:id', authenticateJWT, authorizeRoles('SUPER_ADMIN', 'ADMIN_PASAR', 'KEPALA_PASAR'), async (req, res) => {
  try {
    const data = await getPasarById(req.params.id);
    if (!data) return res.status(404).json({ success: false, message: 'Pasar tidak ditemukan', code: 'NOT_FOUND' });
    res.json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message, code: 'SERVER_ERROR' });
  }
});

router.post('/', authenticateJWT, authorizeRoles('SUPER_ADMIN', 'ADMIN_PASAR'), async (req, res) => {
  const error = requireFields(req.body, ['kodePasar', 'namaPasar']);
  if (error) return res.status(400).json({ success: false, message: error, code: 'BAD_REQUEST' });

  try {
    const data = await createPasar(req.body);
    res.status(201).json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message, code: 'SERVER_ERROR' });
  }
});

router.put('/:id', authenticateJWT, authorizeRoles('SUPER_ADMIN', 'ADMIN_PASAR'), async (req, res) => {
  const error = requireFields(req.body, []);
  if (error) return res.status(400).json({ success: false, message: error, code: 'BAD_REQUEST' });

  try {
    const data = await updatePasar(req.params.id, req.body);
    if (!data) return res.status(404).json({ success: false, message: 'Pasar tidak ditemukan', code: 'NOT_FOUND' });
    res.json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message, code: 'SERVER_ERROR' });
  }
});

router.delete('/:id', authenticateJWT, authorizeRoles('SUPER_ADMIN'), async (req, res) => {
  try {
    const data = await deletePasar(req.params.id);
    if (!data) return res.status(404).json({ success: false, message: 'Pasar tidak ditemukan', code: 'NOT_FOUND' });
    res.json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message, code: 'SERVER_ERROR' });
  }
});

export default router;
