import { Router } from 'express';
import { authenticateJWT } from '../middleware/auth.middleware.js';

const router = Router();

router.post('/upload', authenticateJWT, (_req, res) => {
  return res.json({ success: true, message: 'Sinkronisasi diterima', queued: 1 });
});

router.get('/download', authenticateJWT, (_req, res) => {
  return res.json({
    success: true,
    masterData: {
      pasar: [{ id: 1, nama: 'Pasar Sentral' }],
      lapak: [{ id: 1, kode: 'L-001' }],
      tarif: [{ id: 1, nominal: 5000 }]
    }
  });
});

export default router;
