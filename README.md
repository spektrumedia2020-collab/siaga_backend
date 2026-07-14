# SIAGA

Sistem Informasi Retribusi Pasar berbasis REST API untuk mendukung mobile, admin, dan dashboard.

## Fitur MVP
- Auth login dengan JWT
- Scan QR lapak
- Pembuatan transaksi
- Endpoint dashboard dan laporan
- Endpoint sinkronisasi offline

## Jalankan
```bash
npm install
cp .env.example .env
# Edit .env untuk menyesuaikan DATABASE_URL dan JWT_SECRET
npm start
```

## Supabase / PostgreSQL
Jika menggunakan Supabase, set `DATABASE_URL` ke connection string Anda:
```env
DATABASE_URL=postgresql://<user>:<password>@hlvsbmxpkqvniemunygh.supabase.co:5432/postgres
DATABASE_SSL=true
JWT_SECRET=super-secret-key
```

Jika menggunakan Postgres lokal, gunakan:
```env
DATABASE_URL=postgresql://localhost:5432/siaga
DATABASE_SSL=false
JWT_SECRET=super-secret-key
```

## Test
```bash
npm test
```
