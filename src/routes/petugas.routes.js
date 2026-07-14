import { Router } from 'express';
import { getAllPetugas, getPetugasById, createPetugas, updatePetugas, deletePetugas } from '../models/petugas.model.js';
import { requireFields, requireNumeric } from '../utils/validators.js';
import { authenticateJWT, authorizeRoles } from '../middleware/auth.middleware.js';

const router = Router();

router.get('/', authenticateJWT, authorizeRoles('SUPER_ADMIN', 'ADMIN_PASAR', 'KEPALA_PASAR'), async (req, res) => {
  try {
    const { search, page, limit } = req.query || {};
    const result = await getAllPetugas({ search, page: Number(page) || 1, limit: Number(limit) || 20 });
    res.json({ success: true, data: result.rows, meta: result.meta });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message, code: 'SERVER_ERROR' });
  }
});

router.get('/:id', authenticateJWT, authorizeRoles('SUPER_ADMIN', 'ADMIN_PASAR', 'KEPALA_PASAR'), async (req, res) => {
  try {
    const data = await getPetugasById(req.params.id);
    if (!data) return res.status(404).json({ success: false, message: 'Petugas tidak ditemukan', code: 'NOT_FOUND' });
    res.json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message, code: 'SERVER_ERROR' });
  }
});

router.post('/', authenticateJWT, authorizeRoles('SUPER_ADMIN', 'ADMIN_PASAR'), async (req, res) => {
  const error = requireFields(req.body, ['idUser', 'kodePetugas', 'namaPetugas']);
  if (error) return res.status(400).json({ success: false, message: error, code: 'BAD_REQUEST' });

  const numericError = requireNumeric(req.body, ['idUser']);
  if (numericError) return res.status(400).json({ success: false, message: numericError, code: 'BAD_REQUEST' });

  try {
    const data = await createPetugas(req.body);
    res.status(201).json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message, code: 'SERVER_ERROR' });
  }
});

router.put('/:id', authenticateJWT, authorizeRoles('SUPER_ADMIN', 'ADMIN_PASAR'), async (req, res) => {
  const numericError = requireNumeric(req.body, ['idUser']);
  if (numericError) return res.status(400).json({ success: false, message: numericError, code: 'BAD_REQUEST' });

  try {
    const data = await updatePetugas(req.params.id, req.body);
    if (!data) return res.status(404).json({ success: false, message: 'Petugas tidak ditemukan', code: 'NOT_FOUND' });
    res.json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message, code: 'SERVER_ERROR' });
  }
});

router.delete('/:id', authenticateJWT, authorizeRoles('SUPER_ADMIN'), async (req, res) => {
  try {
    const data = await deletePetugas(req.params.id);
    if (!data) return res.status(404).json({ success: false, message: 'Petugas tidak ditemukan', code: 'NOT_FOUND' });
    res.json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message, code: 'SERVER_ERROR' });
  }
});

export default router;
