-- CreateEnum
CREATE TYPE "StatusMhs" AS ENUM ('AKTIF', 'CUTI', 'LULUS', 'DROP_OUT', 'MUTASI');

-- CreateTable
CREATE TABLE "fakultas" (
    "id" TEXT NOT NULL,
    "kode" VARCHAR(10) NOT NULL,
    "nama" VARCHAR(100) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "fakultas_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "program_studi" (
    "id" TEXT NOT NULL,
    "kode" VARCHAR(10) NOT NULL,
    "nama" VARCHAR(100) NOT NULL,
    "jenjang" VARCHAR(10) NOT NULL,
    "fakultasId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "program_studi_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "dosen" (
    "id" TEXT NOT NULL,
    "nidn" VARCHAR(20) NOT NULL,
    "namaLengkap" VARCHAR(150) NOT NULL,
    "prodiId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "dosen_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "mahasiswa" (
    "id" TEXT NOT NULL,
    "nim" VARCHAR(20) NOT NULL,
    "namaLengkap" VARCHAR(150) NOT NULL,
    "angkatan" SMALLINT NOT NULL,
    "status" "StatusMhs" NOT NULL DEFAULT 'AKTIF',
    "prodiId" TEXT NOT NULL,
    "dosenWaliId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "mahasiswa_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "mata_kuliah" (
    "id" TEXT NOT NULL,
    "kode" VARCHAR(20) NOT NULL,
    "nama" VARCHAR(150) NOT NULL,
    "sks" SMALLINT NOT NULL,
    "semester" SMALLINT NOT NULL,
    "prodiId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "mata_kuliah_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "prasyarat_mata_kuliah" (
    "mataKuliahId" TEXT NOT NULL,
    "syaratMataKuliahId" TEXT NOT NULL,

    CONSTRAINT "prasyarat_mata_kuliah_pkey" PRIMARY KEY ("mataKuliahId","syaratMataKuliahId")
);

-- CreateIndex
CREATE UNIQUE INDEX "fakultas_kode_key" ON "fakultas"("kode");

-- CreateIndex
CREATE UNIQUE INDEX "program_studi_kode_key" ON "program_studi"("kode");

-- CreateIndex
CREATE UNIQUE INDEX "dosen_nidn_key" ON "dosen"("nidn");

-- CreateIndex
CREATE UNIQUE INDEX "mahasiswa_nim_key" ON "mahasiswa"("nim");

-- CreateIndex
CREATE UNIQUE INDEX "mata_kuliah_kode_key" ON "mata_kuliah"("kode");

-- AddForeignKey
ALTER TABLE "program_studi" ADD CONSTRAINT "program_studi_fakultasId_fkey" FOREIGN KEY ("fakultasId") REFERENCES "fakultas"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "dosen" ADD CONSTRAINT "dosen_prodiId_fkey" FOREIGN KEY ("prodiId") REFERENCES "program_studi"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "mahasiswa" ADD CONSTRAINT "mahasiswa_prodiId_fkey" FOREIGN KEY ("prodiId") REFERENCES "program_studi"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "mahasiswa" ADD CONSTRAINT "mahasiswa_dosenWaliId_fkey" FOREIGN KEY ("dosenWaliId") REFERENCES "dosen"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "mata_kuliah" ADD CONSTRAINT "mata_kuliah_prodiId_fkey" FOREIGN KEY ("prodiId") REFERENCES "program_studi"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "prasyarat_mata_kuliah" ADD CONSTRAINT "prasyarat_mata_kuliah_mataKuliahId_fkey" FOREIGN KEY ("mataKuliahId") REFERENCES "mata_kuliah"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "prasyarat_mata_kuliah" ADD CONSTRAINT "prasyarat_mata_kuliah_syaratMataKuliahId_fkey" FOREIGN KEY ("syaratMataKuliahId") REFERENCES "mata_kuliah"("id") ON DELETE CASCADE ON UPDATE CASCADE;
