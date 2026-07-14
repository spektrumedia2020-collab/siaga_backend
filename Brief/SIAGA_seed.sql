-- SIAGA Seed Data
-- Initial Data for Development / Production Setup

BEGIN;

-- Roles
INSERT INTO roles (kode_role, nama_role, level)
VALUES
('SUPER_ADMIN','Admin Sistem',1),
('ADMIN_PASAR','Admin Pasar',2),
('KEPALA_PASAR','Kepala Pasar',3),
('PETUGAS_PENARIK','Petugas Penarik Retribusi',4),
('BENDAHARA','Bendahara',5)
ON CONFLICT (kode_role) DO NOTHING;


-- Default System User
-- Password hash harus diganti menggunakan hasil bcrypt production
INSERT INTO users
(nama, username, password_hash, akses_global, status)
VALUES
(
'Administrator SIAGA',
'admin',
'$2b$12$CHANGE_THIS_PASSWORD_HASH',
TRUE,
'AKTIF'
)
ON CONFLICT (username) DO NOTHING;


-- Assign Super Admin Role
INSERT INTO user_roles(id_user,id_role)
SELECT
u.id_user,
r.id_role
FROM users u, roles r
WHERE u.username='admin'
AND r.kode_role='SUPER_ADMIN'
AND NOT EXISTS (
 SELECT 1 FROM user_roles ur
 WHERE ur.id_user=u.id_user
 AND ur.id_role=r.id_role
);


-- Contoh Pasar
INSERT INTO pasar
(kode_pasar,nama_pasar,alamat,kota,timezone,status)
VALUES
(
'PSR001',
'Pasar Contoh Makassar',
'Kota Makassar',
'Makassar',
'Asia/Makassar',
'AKTIF'
)
ON CONFLICT (kode_pasar) DO NOTHING;


-- Jenis Retribusi
INSERT INTO jenis_retribusi
(kode,nama_retribusi)
VALUES
('HARIAN','Retribusi Harian Lapak'),
('KEBERSIHAN','Retribusi Kebersihan'),
('KIOS','Retribusi Kios'),
('LOS','Retribusi Los Pasar')
ON CONFLICT (kode) DO NOTHING;


-- Contoh Sektor
INSERT INTO sektor_pasar
(id_pasar,kode_sektor,nama_sektor)
SELECT
id_pasar,
'A',
'Sektor A'
FROM pasar
WHERE kode_pasar='PSR001'
AND NOT EXISTS (
 SELECT 1 FROM sektor_pasar
 WHERE kode_sektor='A'
);


-- System Configuration
CREATE TABLE IF NOT EXISTS system_config (
 id_config BIGSERIAL PRIMARY KEY,
 config_key VARCHAR(100) UNIQUE,
 config_value TEXT,
 description TEXT
);


INSERT INTO system_config
(config_key,config_value,description)
VALUES
('timezone','Asia/Makassar','Zona waktu operasional SIAGA'),
('offline_limit_days','7','Batas hari transaksi offline'),
('sync_interval_minutes','5','Interval sinkronisasi mobile')
ON CONFLICT (config_key) DO NOTHING;


COMMIT;
