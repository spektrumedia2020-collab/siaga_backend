# SIAGA Database Schema PostgreSQL

## Sistem Informasi Retribusi Pasar

Version: 1.0.0

## Overview

Database SIAGA menggunakan PostgreSQL dan mendukung transaksi retribusi
pasar, QR Code lapak, petugas mobile offline-first, sinkronisasi,
setoran dan rekonsiliasi.

Timezone: `Asia/Makassar`

------------------------------------------------------------------------

# PostgreSQL Extension

``` sql
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
```

------------------------------------------------------------------------

# Roles

``` sql
CREATE TABLE roles (
 id_role BIGSERIAL PRIMARY KEY,
 nama_role VARCHAR(50) UNIQUE NOT NULL,
 created_at TIMESTAMPTZ DEFAULT NOW()
);
```

------------------------------------------------------------------------

# Users

``` sql
CREATE TABLE users (
 id_user BIGSERIAL PRIMARY KEY,
 nama VARCHAR(100) NOT NULL,
 username VARCHAR(50) UNIQUE NOT NULL,
 password VARCHAR(255) NOT NULL,
 email VARCHAR(100),
 no_hp VARCHAR(20),
 akses_global BOOLEAN DEFAULT FALSE,
 status VARCHAR(20) DEFAULT 'AKTIF',
 created_at TIMESTAMPTZ DEFAULT NOW()
);
```

------------------------------------------------------------------------

# User Roles

``` sql
CREATE TABLE user_roles (
 id_user_role BIGSERIAL PRIMARY KEY,
 id_user BIGINT REFERENCES users(id_user),
 id_role BIGINT REFERENCES roles(id_role)
);
```

------------------------------------------------------------------------

# Pasar

``` sql
CREATE TABLE pasar (
 id_pasar BIGSERIAL PRIMARY KEY,
 kode_pasar VARCHAR(20) UNIQUE,
 nama_pasar VARCHAR(100) NOT NULL,
 alamat TEXT,
 kota VARCHAR(100),
 timezone VARCHAR(50) DEFAULT 'Asia/Makassar',
 status VARCHAR(20) DEFAULT 'AKTIF',
 created_at TIMESTAMPTZ DEFAULT NOW()
);
```

------------------------------------------------------------------------

# Sektor Pasar

``` sql
CREATE TABLE sektor_pasar (
 id_sektor BIGSERIAL PRIMARY KEY,
 id_pasar BIGINT REFERENCES pasar(id_pasar),
 nama_sektor VARCHAR(100)
);
```

------------------------------------------------------------------------

# Pemilik Lapak

``` sql
CREATE TABLE pemilik_lapak (
 id_pemilik BIGSERIAL PRIMARY KEY,
 nik VARCHAR(30),
 nama_pemilik VARCHAR(100) NOT NULL,
 alamat TEXT,
 no_hp VARCHAR(20)
);
```

------------------------------------------------------------------------

# Lapak

``` sql
CREATE TABLE lapak (
 id_lapak BIGSERIAL PRIMARY KEY,
 id_pasar BIGINT REFERENCES pasar(id_pasar),
 id_sektor BIGINT REFERENCES sektor_pasar(id_sektor),
 id_pemilik BIGINT REFERENCES pemilik_lapak(id_pemilik),
 kode_lapak VARCHAR(30) UNIQUE,
 nomor_lapak VARCHAR(30),
 qr_code VARCHAR(255),
 status VARCHAR(20) DEFAULT 'AKTIF'
);
```

------------------------------------------------------------------------

# Petugas

``` sql
CREATE TABLE petugas (
 id_petugas BIGSERIAL PRIMARY KEY,
 id_user BIGINT REFERENCES users(id_user),
 kode_petugas VARCHAR(30),
 nama_petugas VARCHAR(100)
);
```

------------------------------------------------------------------------

# Absensi

``` sql
CREATE TABLE absensi_petugas (
 id_absensi BIGSERIAL PRIMARY KEY,
 id_petugas BIGINT REFERENCES petugas(id_petugas),
 tanggal DATE,
 jam_masuk TIMESTAMPTZ,
 jam_keluar TIMESTAMPTZ,
 latitude DECIMAL(10,8),
 longitude DECIMAL(11,8),
 foto_masuk TEXT,
 status VARCHAR(20)
);
```

------------------------------------------------------------------------

# Jenis Retribusi

``` sql
CREATE TABLE jenis_retribusi (
 id_jenis_retribusi BIGSERIAL PRIMARY KEY,
 kode VARCHAR(30),
 nama_retribusi VARCHAR(100)
);
```

------------------------------------------------------------------------

# Tarif Retribusi

``` sql
CREATE TABLE tarif_retribusi (
 id_tarif BIGSERIAL PRIMARY KEY,
 id_jenis_retribusi BIGINT REFERENCES jenis_retribusi(id_jenis_retribusi),
 id_pasar BIGINT REFERENCES pasar(id_pasar),
 nominal DECIMAL(12,2)
);
```

------------------------------------------------------------------------

# Transaksi Retribusi

``` sql
CREATE TABLE transaksi_retribusi (
 id_transaksi BIGSERIAL PRIMARY KEY,
 uuid_transaksi UUID DEFAULT uuid_generate_v4() UNIQUE,
 id_lapak BIGINT REFERENCES lapak(id_lapak),
 id_petugas BIGINT REFERENCES petugas(id_petugas),
 id_tarif BIGINT REFERENCES tarif_retribusi(id_tarif),
 tanggal_transaksi TIMESTAMPTZ DEFAULT NOW(),
 jumlah_bayar DECIMAL(12,2),
 metode_bayar VARCHAR(20),
 source_data VARCHAR(20),
 status_sync VARCHAR(20)
);
```

------------------------------------------------------------------------

# Setoran

``` sql
CREATE TABLE setoran_petugas (
 id_setoran BIGSERIAL PRIMARY KEY,
 id_petugas BIGINT REFERENCES petugas(id_petugas),
 tanggal DATE,
 jumlah DECIMAL(14,2),
 status VARCHAR(20)
);
```

------------------------------------------------------------------------

# Rekonsiliasi

``` sql
CREATE TABLE rekonsiliasi (
 id_rekonsiliasi BIGSERIAL PRIMARY KEY,
 id_pasar BIGINT REFERENCES pasar(id_pasar),
 tanggal DATE,
 total_sistem DECIMAL(14,2),
 total_setoran DECIMAL(14,2),
 selisih DECIMAL(14,2),
 status VARCHAR(20)
);
```

------------------------------------------------------------------------

# Device Petugas

``` sql
CREATE TABLE device_petugas (
 id_device BIGSERIAL PRIMARY KEY,
 id_petugas BIGINT REFERENCES petugas(id_petugas),
 device_id VARCHAR(100),
 last_online TIMESTAMPTZ
);
```

------------------------------------------------------------------------

# Sync Queue

``` sql
CREATE TABLE sync_queue (
 id_sync BIGSERIAL PRIMARY KEY,
 uuid_data UUID,
 jenis_data VARCHAR(50),
 status VARCHAR(20),
 retry_count INT DEFAULT 0,
 created_at TIMESTAMPTZ DEFAULT NOW()
);
```

------------------------------------------------------------------------

# Audit

``` sql
CREATE TABLE log_aktivitas (
 id_log BIGSERIAL PRIMARY KEY,
 id_user BIGINT REFERENCES users(id_user),
 aktivitas TEXT,
 waktu TIMESTAMPTZ DEFAULT NOW()
);
```

------------------------------------------------------------------------

# Index

``` sql
CREATE INDEX idx_transaksi_tanggal
ON transaksi_retribusi(tanggal_transaksi);

CREATE INDEX idx_lapak_qr
ON lapak(qr_code);

CREATE INDEX idx_sync_status
ON transaksi_retribusi(status_sync);
```

------------------------------------------------------------------------

# Seed Role

``` sql
INSERT INTO roles(nama_role)
VALUES
('ADMIN'),
('KEPALA_PASAR'),
('PETUGAS'),
('BENDAHARA');
```
