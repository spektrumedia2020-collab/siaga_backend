-- Migration: 002_seed_initial_data.sql
-- Seed data awal SIAGA

INSERT INTO roles (kode_role, nama_role, level)
VALUES
  ('SUPER_ADMIN', 'Super Admin', 1),
  ('ADMIN_PASAR', 'Admin Pasar', 2),
  ('KEPALA_PASAR', 'Kepala Pasar', 3),
  ('PETUGAS_PENARIK', 'Petugas Penarik', 4),
  ('BENDAHARA', 'Bendahara', 5)
ON CONFLICT (kode_role) DO NOTHING;

INSERT INTO users (nama, username, password_hash, email, no_hp, akses_global, status)
VALUES
  ('Administrator SIAGA', 'admin', crypt('admin123', gen_salt('bf')), 'admin@siaga.local', '081234567890', true, 'AKTIF')
ON CONFLICT (username) DO NOTHING;

INSERT INTO pasar (kode_pasar, nama_pasar, alamat, kota)
VALUES
  ('PASAR001', 'Pasar Central', 'Jalan Pasar No. 1', 'Makassar')
ON CONFLICT (kode_pasar) DO NOTHING;

INSERT INTO pemilik_lapak (nama_pemilik, nik, no_hp, alamat)
VALUES
  ('Pemilik Demo', '1234567890123456', '081234567890', 'Alamat Demo')
ON CONFLICT DO NOTHING;

INSERT INTO sektor_pasar (id_pasar, kode_sektor, nama_sektor)
VALUES
  (1, 'SEK001', 'Sektor Utama')
ON CONFLICT DO NOTHING;

INSERT INTO lapak (id_pasar, id_sektor, id_pemilik, kode_lapak, nomor_lapak, qr_code)
VALUES
  (1, 1, 1, 'LPK001', 'A1', 'QR-LPK001')
ON CONFLICT (kode_lapak) DO NOTHING;
