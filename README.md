# SIMTARA ACADEMIC SYSTEM 🎓

Sistem Informasi Manajemen Tata Kelola Akademik (SIMTARA) adalah platform manajemen data kampus masa depan. Project ini dibangun dengan arsitektur Monorepo yang terdiri dari Frontend (Next.js) dan Backend (NestJS).

## 🚀 Teknologi yang Digunakan
- **Frontend:** Next.js 16, React 19, Tailwind CSS v4
- **Backend:** NestJS 11, Prisma ORM
- **Database:** PostgreSQL (via Docker)

---

## 💻 Cara Menjalankan Project Secara Lokal (Local Development)

Ikuti langkah-langkah di bawah ini untuk menjalankan project ini di komputer Anda.

### 1. Persiapan (Prerequisites)
Pastikan Anda sudah menginstall aplikasi berikut di komputer Anda:
- [Node.js](https://nodejs.org/) (Versi 20 atau terbaru)
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) (Untuk menjalankan database PostgreSQL)
- [pnpm](https://pnpm.io/) (Package manager yang digunakan di project ini). Jika belum ada, install dengan `npm install -g pnpm`.

### 2. Menjalankan Database PostgreSQL (via Docker)
Kita menggunakan Docker untuk menjalankan database agar tidak perlu menginstall PostgreSQL secara manual.

1. Buka terminal dan masuk ke folder backend:
   ```bash
   cd ais-backend
   ```
2. Jalankan database menggunakan Docker Compose:
   ```bash
   docker-compose up -d database
   ```
3. Pastikan database berhasil berjalan di Docker Desktop Anda (port 5432).

### 3. Menjalankan Backend (NestJS API)
Setelah database menyala, kita perlu mengaktifkan backend API.

1. Masih di dalam folder `ais-backend`, install semua dependensi:
   ```bash
   pnpm install
   ```
2. Jalankan migrasi database (membuat tabel sesuai skema Prisma):
   ```bash
   npx prisma db push
   ```
3. *(Opsional)* Jika database masih kosong, jalankan Seeding untuk mengisi data awal (dummy data Fakultas, Prodi, Dosen, Mahasiswa, dll):
   ```bash
   npx prisma db seed
   ```
4. Jalankan server Backend:
   ```bash
   pnpm run start:dev
   ```
   *Backend sekarang berjalan di `http://localhost:3000`.*

### 4. Menjalankan Frontend (Next.js)
Buka tab terminal baru (biarkan terminal backend tetap berjalan).

1. Masuk ke folder frontend dari *root* direktori project:
   ```bash
   cd ais-frontend
   ```
2. Install semua dependensi:
   ```bash
   pnpm install
   ```
3. Jalankan server Frontend:
   ```bash
   pnpm dev
   ```
   *Frontend sekarang berjalan di `http://localhost:3001` (atau 3000 jika port tersebut kosong).*

---

## 👤 Kredensial Login (Default)
Jika Anda sudah menjalankan perintah `npx prisma db seed`, Anda bisa menggunakan akun dummy berikut untuk mencoba login di Frontend:

- **Admin:** (Sesuai data seeding)
- **Dosen:** (Sesuai data seeding)
- **Mahasiswa:** (Sesuai data seeding)

*Catatan: Pastikan untuk melihat file `prisma/seed.ts` di folder backend untuk mengetahui kredensial spesifik yang dihasilkan.*
