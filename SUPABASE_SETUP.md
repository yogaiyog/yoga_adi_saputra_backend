# Supabase Setup

## 1. Buat project Supabase

Di dashboard Supabase, buat project baru lalu catat:

- `project ref`
- `database password`
- `region`

## 2. Ambil connection string

Di dashboard Supabase, klik `Connect`.

Gunakan:

- `Transaction pooler` port `6543` untuk `DATABASE_URL`
- `Direct connection` port `5432` untuk `DIRECT_URL`

Jika direct connection tidak bisa dipakai dari jaringan Anda, gunakan `Session pooler` port `5432` sebagai `DIRECT_URL`.

## 3. Isi environment variables

Salin `.env.example` menjadi `.env`, lalu isi:

```env
CORS_ORIGIN=http://localhost:3000
DATABASE_URL="postgresql://postgres.[PROJECT-REF]:[PASSWORD]@aws-0-[REGION].pooler.supabase.com:6543/postgres?pgbouncer=true&connection_limit=1"
DIRECT_URL="postgresql://postgres:[PASSWORD]@db.[PROJECT-REF].supabase.co:5432/postgres"
```

## 4. Sinkronkan schema Prisma

Untuk database baru yang masih kosong:

```bash
rtk npm run db:push
rtk npm run db:seed
```

Kalau ingin memakai Prisma migrations:

```bash
rtk npm run db:migrate -- --name init
rtk npm run db:seed
```

## 5. Env di Vercel

Set env backend di Vercel:

```env
CORS_ORIGIN=https://your-frontend.vercel.app
DATABASE_URL=postgresql://...
DIRECT_URL=postgresql://...
```

## Catatan

- `DATABASE_URL` dipakai runtime backend serverless.
- `DIRECT_URL` dipakai Prisma CLI untuk migrate, studio, dan seed.
- Untuk deployment Vercel, SQLite `file:./dev.db` tidak bisa dipakai.
