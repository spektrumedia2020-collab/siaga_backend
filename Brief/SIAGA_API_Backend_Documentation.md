# SIAGA API Backend Documentation

## Sistem Informasi Retribusi Pasar

Version: 1.0.0

## Overview

SIAGA adalah aplikasi manajemen retribusi pasar berbasis QR Code untuk
pendataan lapak, transaksi retribusi, absensi petugas WITA, offline
sync, setoran, rekonsiliasi, dan laporan PAD.

## Architecture

Flutter Mobile -\> REST API -\> SIAGA Backend -\> PostgreSQL

## Base URL

Production: https://api.siaga.id/api/v1

Development: http://localhost:3000/api/v1

## Authentication

Menggunakan JWT.

Header: Authorization: Bearer {token}

## Role

-   ADMIN: akses seluruh sistem
-   KEPALA_PASAR: monitoring
-   PETUGAS: transaksi dan absensi
-   BENDAHARA: setoran

## Endpoint Utama

### Auth

POST /auth/login

### Lapak

POST /mobile/scan-qr

### Absensi

POST /mobile/absensi/check-in

POST /mobile/absensi/check-out

### Transaksi

POST /mobile/transaksi

### Offline Sync

POST /sync/upload

GET /sync/download

### Setoran

POST /setoran

### Dashboard

GET /dashboard/today

### Laporan

GET /laporan/pad

## Error Format

``` json
{
  "success": false,
  "message": "Data tidak ditemukan",
  "code": "NOT_FOUND"
}
```

## Backend Module

    src
    ├── auth
    ├── users
    ├── pasar
    ├── lapak
    ├── petugas
    ├── absensi
    ├── transaksi
    ├── sync
    ├── setoran
    ├── laporan
    └── audit

Database: PostgreSQL

Timezone: Asia/Makassar

API Version: v1
