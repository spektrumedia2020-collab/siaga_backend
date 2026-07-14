import { Router } from 'express';
import { authenticateJWT } from '../middleware/auth.middleware.js';

const router = Router();

router.post('/setoran', authenticateJWT, (req, res) => {
  const { idPetugas, jumlah } = req.body || {};

  if (!idPetugas || !jumlah) {
    return res.status(400).json({ success: false, message: 'Data setoran tidak lengkap', code: 'BAD_REQUEST' });
  }

  return res.status(201).json({
    success: true,
    message: 'Setoran berhasil dibuat',
    setoran: {
      idSetoran: 'setoran-001',
      idPetugas,
      jumlah,
      status: 'TERKIRIM'
    }
  });
});

export default router;
