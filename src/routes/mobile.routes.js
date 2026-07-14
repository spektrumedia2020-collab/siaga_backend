import { Router } from 'express';
import { authenticateJWT } from '../middleware/auth.middleware.js';

const router = Router();

router.post('/scan-qr', authenticateJWT, (req, res) => {
  const { qrCode } = req.body || {};
  if (!qrCode) {
    return res.status(400).json({ success: false, message: 'QR Code wajib diisi', code: 'BAD_REQUEST' });
  }

  return res.json({ success: true, message: 'QR valid', lapak: { id: 1, kode: qrCode, status: 'AKTIF' } });
});

router.post('/transaksi', authenticateJWT, (req, res) => {
  const transaction = {
    id: 'txn-demo-001',
    status: 'SUKSES',
    sourceData: 'mobile',
    ...req.body
  };

  return res.status(201).json({ success: true, transaction });
});

router.post('/absensi/check-in', authenticateJWT, (req, res) => {
  const { idPetugas, latitude, longitude } = req.body || {};

  if (!idPetugas || !latitude || !longitude) {
    return res.status(400).json({ success: false, message: 'Data absensi tidak lengkap', code: 'BAD_REQUEST' });
  }

  return res.status(201).json({
    success: true,
    message: 'Absensi masuk berhasil',
    absensi: {
      idAbsensi: 'abs-001',
      idPetugas,
      status: 'CHECKED_IN',
      latitude,
      longitude,
      jamMasuk: new Date().toISOString()
    }
  });
});

router.post('/absensi/check-out', authenticateJWT, (req, res) => {
  const { idPetugas } = req.body || {};

  if (!idPetugas) {
    return res.status(400).json({ success: false, message: 'ID petugas wajib diisi', code: 'BAD_REQUEST' });
  }

  return res.json({
    success: true,
    message: 'Absensi pulang berhasil',
    absensi: {
      idPetugas,
      status: 'CHECKED_OUT',
      jamKeluar: new Date().toISOString()
    }
  });
});

export default router;
