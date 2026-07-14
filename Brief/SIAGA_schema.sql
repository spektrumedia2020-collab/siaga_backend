-- SIAGA Production Database Schema
-- PostgreSQL 16+
-- Sistem Informasi Retribusi Pasar

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TABLE roles (
 id_role BIGSERIAL PRIMARY KEY,
 kode_role VARCHAR(50) UNIQUE NOT NULL,
 nama_role VARCHAR(100) NOT NULL,
 level INT NOT NULL,
 created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE users (
 id_user BIGSERIAL PRIMARY KEY,
 nama VARCHAR(100) NOT NULL,
 username VARCHAR(50) UNIQUE NOT NULL,
 password_hash TEXT NOT NULL,
 email VARCHAR(100),
 no_hp VARCHAR(20),
 akses_global BOOLEAN DEFAULT FALSE,
 status VARCHAR(20) DEFAULT 'AKTIF',
 created_at TIMESTAMPTZ DEFAULT NOW(),
 updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE user_roles (
 id_user_role BIGSERIAL PRIMARY KEY,
 id_user BIGINT REFERENCES users(id_user),
 id_role BIGINT REFERENCES roles(id_role)
);

CREATE TABLE pasar (
 id_pasar BIGSERIAL PRIMARY KEY,
 kode_pasar VARCHAR(30) UNIQUE NOT NULL,
 nama_pasar VARCHAR(100) NOT NULL,
 alamat TEXT,
 kota VARCHAR(100),
 timezone VARCHAR(50) DEFAULT 'Asia/Makassar',
 status VARCHAR(20) DEFAULT 'AKTIF',
 created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE user_pasar (
 id_user_pasar BIGSERIAL PRIMARY KEY,
 id_user BIGINT REFERENCES users(id_user),
 id_pasar BIGINT REFERENCES pasar(id_pasar),
 status VARCHAR(20) DEFAULT 'AKTIF'
);

CREATE TABLE sektor_pasar (
 id_sektor BIGSERIAL PRIMARY KEY,
 id_pasar BIGINT REFERENCES pasar(id_pasar),
 kode_sektor VARCHAR(30),
 nama_sektor VARCHAR(100)
);

CREATE TABLE pemilik_lapak (
 id_pemilik BIGSERIAL PRIMARY KEY,
 nama_pemilik VARCHAR(100) NOT NULL,
 nik VARCHAR(30),
 no_hp VARCHAR(20),
 alamat TEXT
);

CREATE TABLE lapak (
 id_lapak BIGSERIAL PRIMARY KEY,
 id_pasar BIGINT REFERENCES pasar(id_pasar),
 id_sektor BIGINT REFERENCES sektor_pasar(id_sektor),
 id_pemilik BIGINT REFERENCES pemilik_lapak(id_pemilik),
 kode_lapak VARCHAR(50) UNIQUE NOT NULL,
 nomor_lapak VARCHAR(50),
 qr_code VARCHAR(255) UNIQUE,
 status VARCHAR(20) DEFAULT 'AKTIF',
 created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE petugas (
 id_petugas BIGSERIAL PRIMARY KEY,
 id_user BIGINT REFERENCES users(id_user),
 kode_petugas VARCHAR(30) UNIQUE,
 nama_petugas VARCHAR(100)
);

CREATE TABLE absensi_petugas (
 id_absensi BIGSERIAL PRIMARY KEY,
 id_petugas BIGINT REFERENCES petugas(id_petugas),
 tanggal DATE NOT NULL,
 jam_masuk TIMESTAMPTZ,
 jam_keluar TIMESTAMPTZ,
 latitude DECIMAL(10,8),
 longitude DECIMAL(11,8),
 foto_masuk TEXT,
 status VARCHAR(20)
);

CREATE TABLE jenis_retribusi (
 id_jenis_retribusi BIGSERIAL PRIMARY KEY,
 kode VARCHAR(30) UNIQUE,
 nama_retribusi VARCHAR(100) NOT NULL
);

CREATE TABLE tarif_retribusi (
 id_tarif BIGSERIAL PRIMARY KEY,
 id_pasar BIGINT REFERENCES pasar(id_pasar),
 id_jenis_retribusi BIGINT REFERENCES jenis_retribusi(id_jenis_retribusi),
 nominal DECIMAL(12,2) NOT NULL,
 berlaku_mulai DATE
);

CREATE TABLE transaksi_retribusi (
 id_transaksi BIGSERIAL PRIMARY KEY,
 uuid_transaksi UUID DEFAULT uuid_generate_v4() UNIQUE,
 id_lapak BIGINT REFERENCES lapak(id_lapak),
 id_petugas BIGINT REFERENCES petugas(id_petugas),
 id_tarif BIGINT REFERENCES tarif_retribusi(id_tarif),
 tanggal_transaksi TIMESTAMPTZ DEFAULT NOW(),
 jumlah_bayar DECIMAL(12,2) NOT NULL,
 metode_bayar VARCHAR(20),
 source_data VARCHAR(20) DEFAULT 'ONLINE',
 status_sync VARCHAR(20) DEFAULT 'SYNC',
 created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE device_petugas (
 id_device BIGSERIAL PRIMARY KEY,
 id_petugas BIGINT REFERENCES petugas(id_petugas),
 device_id VARCHAR(150),
 last_online TIMESTAMPTZ
);

CREATE TABLE sync_queue (
 id_sync BIGSERIAL PRIMARY KEY,
 uuid_data UUID,
 jenis_data VARCHAR(50),
 payload JSONB,
 status VARCHAR(30) DEFAULT 'PENDING',
 retry_count INT DEFAULT 0,
 created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE setoran_petugas (
 id_setoran BIGSERIAL PRIMARY KEY,
 id_petugas BIGINT REFERENCES petugas(id_petugas),
 tanggal DATE,
 jumlah DECIMAL(14,2),
 status VARCHAR(20) DEFAULT 'PENDING'
);

CREATE TABLE rekonsiliasi (
 id_rekonsiliasi BIGSERIAL PRIMARY KEY,
 id_pasar BIGINT REFERENCES pasar(id_pasar),
 tanggal DATE,
 total_sistem DECIMAL(14,2),
 total_setoran DECIMAL(14,2),
 selisih DECIMAL(14,2),
 status VARCHAR(20)
);

CREATE TABLE audit_log (
 id_audit BIGSERIAL PRIMARY KEY,
 id_user BIGINT REFERENCES users(id_user),
 aksi VARCHAR(100),
 tabel VARCHAR(100),
 data_lama JSONB,
 data_baru JSONB,
 created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_transaksi_tanggal ON transaksi_retribusi(tanggal_transaksi);
CREATE INDEX idx_transaksi_petugas ON transaksi_retribusi(id_petugas);
CREATE INDEX idx_lapak_qr ON lapak(qr_code);
CREATE INDEX idx_sync_status ON sync_queue(status);
