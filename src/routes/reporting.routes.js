import { Router } from 'express';
import { getTodaySummary, getPadReport } from '../models/dashboard.model.js';
import { authenticateJWT, authorizeRoles } from '../middleware/auth.middleware.js';

const router = Router();

router.get('/dashboard/today', authenticateJWT, authorizeRoles('SUPER_ADMIN', 'ADMIN_PASAR', 'KEPALA_PASAR'), async (_req, res) => {
  try {
    const summary = await getTodaySummary();
    return res.json({ success: true, summary });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message, code: 'SERVER_ERROR' });
  }
});

router.get('/laporan/pad', authenticateJWT, authorizeRoles('SUPER_ADMIN', 'ADMIN_PASAR', 'KEPALA_PASAR'), async (_req, res) => {
  try {
    const laporan = await getPadReport();
    return res.json({ success: true, laporan });
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message, code: 'SERVER_ERROR' });
  }
});

export default router;
