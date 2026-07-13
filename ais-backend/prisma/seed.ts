import { PrismaClient, Prisma } from '@prisma/client';
import { Pool } from 'pg';
import { PrismaPg } from '@prisma/adapter-pg';
import * as dotenv from 'dotenv';
import * as bcrypt from 'bcrypt';

// 1. Baca file .env
dotenv.config();

// 2. Siapkan Pool Koneksi menggunakan modul 'pg' murni
const connectionString = process.env.DATABASE_URL;
const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);

// 3. Masukkan adapter ke dalam konstruktor PrismaClient
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log('🧹 Membersihkan data lama (Reset database)...');
  await prisma.krsItem.deleteMany();
  await prisma.krs.deleteMany();
  await prisma.kelasKuliah.deleteMany();
  await prisma.prasyaratMataKuliah.deleteMany();
  await prisma.mataKuliah.deleteMany();
  await prisma.mahasiswa.deleteMany();
  await prisma.dosen.deleteMany();
  await prisma.tahunAkademik.deleteMany();
  await prisma.programStudi.deleteMany();
  await prisma.fakultas.deleteMany();

  console.log('🏛️ Membangun Infrastruktur Kampus (11 Fakultas & 31 Prodi)...');

  // ==========================================
  // 1. MASTER: FAKULTAS (11 Fakultas)
  // ==========================================
  const ft = await prisma.fakultas.create({
    data: { kode: 'FT', nama: 'Fakultas Teknik' },
  });
  const feb = await prisma.fakultas.create({
    data: { kode: 'FEB', nama: 'Fakultas Ekonomi dan Bisnis' },
  });
  const fdkv = await prisma.fakultas.create({
    data: { kode: 'FDKV', nama: 'Fakultas Desain dan Industri Kreatif' },
  });
  const fk = await prisma.fakultas.create({
    data: { kode: 'FK', nama: 'Fakultas Kedokteran' },
  });
  const fh = await prisma.fakultas.create({
    data: { kode: 'FH', nama: 'Fakultas Hukum' },
  });
  const fikom = await prisma.fakultas.create({
    data: { kode: 'FIKOM', nama: 'Fakultas Ilmu Komunikasi' },
  });
  const fp = await prisma.fakultas.create({
    data: { kode: 'FP', nama: 'Fakultas Pertanian' },
  });
  const fkip = await prisma.fakultas.create({
    data: { kode: 'FKIP', nama: 'Fakultas Keguruan dan Ilmu Pendidikan' },
  });
  const fpsi = await prisma.fakultas.create({
    data: { kode: 'FPSI', nama: 'Fakultas Psikologi' },
  });
  const fisip = await prisma.fakultas.create({
    data: { kode: 'FISIP', nama: 'Fakultas Ilmu Sosial dan Ilmu Politik' },
  });
  const fst = await prisma.fakultas.create({
    data: { kode: 'FST', nama: 'Fakultas Sains dan Teknologi' },
  });

  // ==========================================
  // 2. MASTER: PROGRAM STUDI (31 Program Studi)
  // ==========================================
  const prodiTIF = await prisma.programStudi.create({
    data: {
      kode: 'TIF',
      nama: 'Teknik Informatika',
      jenjang: 'S1',
      fakultasId: ft.id,
    },
  });
  const prodiSI = await prisma.programStudi.create({
    data: {
      kode: 'SI',
      nama: 'Sistem Informasi',
      jenjang: 'S1',
      fakultasId: ft.id,
    },
  });
  const prodiMAN = await prisma.programStudi.create({
    data: { kode: 'MAN', nama: 'Manajemen', jenjang: 'S1', fakultasId: feb.id },
  });
  const prodiAKT = await prisma.programStudi.create({
    data: { kode: 'AKT', nama: 'Akuntansi', jenjang: 'D3', fakultasId: feb.id },
  });
  const prodiDKV = await prisma.programStudi.create({
    data: {
      kode: 'DKV',
      nama: 'Desain Komunikasi Visual',
      jenjang: 'S1',
      fakultasId: fdkv.id,
    },
  });

  await prisma.programStudi.createMany({
    data: [
      { kode: 'TE', nama: 'Teknik Elektro', jenjang: 'S1', fakultasId: ft.id },
      { kode: 'TM', nama: 'Teknik Mesin', jenjang: 'S1', fakultasId: ft.id },
      { kode: 'TS', nama: 'Teknik Sipil', jenjang: 'S1', fakultasId: ft.id },
      { kode: 'ARS', nama: 'Arsitektur', jenjang: 'S1', fakultasId: ft.id },
      {
        kode: 'EP',
        nama: 'Ekonomi Pembangunan',
        jenjang: 'S1',
        fakultasId: feb.id,
      },
      { kode: 'PJK', nama: 'Perpajakan', jenjang: 'D3', fakultasId: feb.id },
      {
        kode: 'DI',
        nama: 'Desain Interior',
        jenjang: 'S1',
        fakultasId: fdkv.id,
      },
      { kode: 'DP', nama: 'Desain Produk', jenjang: 'S1', fakultasId: fdkv.id },
      {
        kode: 'KED',
        nama: 'Pendidikan Dokter',
        jenjang: 'S1',
        fakultasId: fk.id,
      },
      { kode: 'KEP', nama: 'Keperawatan', jenjang: 'S1', fakultasId: fk.id },
      { kode: 'BID', nama: 'Kebidanan', jenjang: 'D3', fakultasId: fk.id },
      { kode: 'IH', nama: 'Ilmu Hukum', jenjang: 'S1', fakultasId: fh.id },
      {
        kode: 'IKOM',
        nama: 'Ilmu Komunikasi',
        jenjang: 'S1',
        fakultasId: fikom.id,
      },
      { kode: 'JUR', nama: 'Jurnalistik', jenjang: 'S1', fakultasId: fikom.id },
      {
        kode: 'HUM',
        nama: 'Hubungan Masyarakat',
        jenjang: 'S1',
        fakultasId: fikom.id,
      },
      { kode: 'AGT', nama: 'Agroteknologi', jenjang: 'S1', fakultasId: fp.id },
      { kode: 'AGB', nama: 'Agribisnis', jenjang: 'S1', fakultasId: fp.id },
      {
        kode: 'PBI',
        nama: 'Pendidikan Bahasa Inggris',
        jenjang: 'S1',
        fakultasId: fkip.id,
      },
      {
        kode: 'PMT',
        nama: 'Pendidikan Matematika',
        jenjang: 'S1',
        fakultasId: fkip.id,
      },
      {
        kode: 'PGSD',
        nama: 'Pendidikan Guru Sekolah Dasar',
        jenjang: 'S1',
        fakultasId: fkip.id,
      },
      { kode: 'PSI', nama: 'Psikologi', jenjang: 'S1', fakultasId: fpsi.id },
      {
        kode: 'IAN',
        nama: 'Ilmu Administrasi Negara',
        jenjang: 'S1',
        fakultasId: fisip.id,
      },
      {
        kode: 'HI',
        nama: 'Hubungan Internasional',
        jenjang: 'S1',
        fakultasId: fisip.id,
      },
      { kode: 'BIO', nama: 'Biologi', jenjang: 'S1', fakultasId: fst.id },
      { kode: 'KIM', nama: 'Kimia', jenjang: 'S1', fakultasId: fst.id },
      { kode: 'FIS', nama: 'Fisika', jenjang: 'S1', fakultasId: fst.id },
    ],
  });

  const allProdi = await prisma.programStudi.findMany();
  const allProdiIds = allProdi.map((p) => p.id);

  // ==========================================
  // 3. MASTER: TAHUN AKADEMIK
  // ==========================================
  await prisma.tahunAkademik.createMany({
    data: [
      { kode: '20251', nama: 'Ganjil 2025/2026', statusAktif: false },
      { kode: '20252', nama: 'Genap 2025/2026', statusAktif: false },
    ],
  });
  const taAktif = await prisma.tahunAkademik.create({
    data: { kode: '20261', nama: 'Ganjil 2026/2027', statusAktif: true },
  });

  // ==========================================
  // KAMUS NAMA INDONESIA
  // ==========================================
  const firstNames = [
    'Andi',
    'Budi',
    'Citra',
    'Dewi',
    'Eka',
    'Fikri',
    'Gita',
    'Hadi',
    'Intan',
    'Joko',
    'Kiki',
    'Lestari',
    'Mahesa',
    'Nita',
    'Oki',
    'Putri',
    'Qori',
    'Rizky',
    'Sari',
    'Tegar',
    'Umar',
    'Vina',
    'Wahyu',
    'Yani',
    'Zaki',
    'Bima',
    'Rina',
    'Siska',
    'Aditya',
    'Rangga',
    'Dimas',
    'Laila',
    'Nadia',
    'Diana',
    'Gilang',
    'Reza',
    'Surya',
    'Melati',
    'Angga',
    'Tiara',
  ];
  const lastNames = [
    'Pratama',
    'Saputra',
    'Wijaya',
    'Kusuma',
    'Santoso',
    'Hidayat',
    'Setiawan',
    'Nugroho',
    'Wulandari',
    'Maulana',
    'Firmansyah',
    'Ramadhan',
    'Fauzi',
    'Hakim',
    'Anwar',
    'Gunawan',
    'Wibowo',
    'Siregar',
    'Pangestu',
    'Sanjaya',
    'Ardiansyah',
    'Lestari',
    'Permana',
    'Putra',
    'Putri',
    'Sari',
    'Nasution',
    'Simanjuntak',
    'Prakoso',
    'Hutagalung',
  ];
  const gelarDepan = [
    '',
    '',
    '',
    'Dr. ',
    'Dr. ',
    'Prof. Dr. ',
    'Ir. ',
    'Prof. Ir. ',
  ];
  const gelarBelakang = [
    'S.T., M.T.',
    'S.Kom., M.Kom.',
    'S.E., M.Ak.',
    'S.E., M.M.',
    'S.Sn., M.Ds.',
    'S.Pd., M.Pd.',
    'S.H., M.H.',
    'S.Psi., M.Psi.',
    'Ph.D.',
    'S.Si., M.Si.',
    'S.IP., M.IP.',
    'S.I.Kom., M.I.Kom.',
    'S.P., M.P.',
    'S.Ked., dr., Sp.PD',
  ];

  // ==========================================
  // 4. PENGGUNA: DOSEN (100+ Dosen)
  // ==========================================
  console.log('👨‍🏫 Merekrut Ratusan Tenaga Pengajar (Dosen)...');
  const dosenDataStatis = [
    {
      nidn: '0401018001',
      namaLengkap: 'Prof. Dr. Ir. Budi Santoso, M.Kom.',
      prodiId: prodiTIF.id,
    },
    {
      nidn: '0402028502',
      namaLengkap: 'Dr. Rina Puspita, S.T., M.T.',
      prodiId: prodiTIF.id,
    },
    {
      nidn: '0403038603',
      namaLengkap: 'Hendra Suryanto, S.Kom., M.Sc.',
      prodiId: prodiSI.id,
    },
    {
      nidn: '0404048704',
      namaLengkap: 'Dr. Anita Wijaya, S.E., M.M.',
      prodiId: prodiMAN.id,
    },
    {
      nidn: '0405058805',
      namaLengkap: 'Drs. Wahyu Hidayat, M.Ak.',
      prodiId: prodiAKT.id,
    },
    {
      nidn: '0406068906',
      namaLengkap: 'Maya Sari, S.Sn., M.Ds.',
      prodiId: prodiDKV.id,
    },
  ];

  const generatedDosen = Array.from({ length: 100 }).map((_, i) => {
    const prodiId = allProdiIds[i % allProdiIds.length];
    const fname = firstNames[Math.floor(Math.random() * firstNames.length)];
    const lname = lastNames[Math.floor(Math.random() * lastNames.length)];
    const gDepan = gelarDepan[Math.floor(Math.random() * gelarDepan.length)];
    const gBelakang =
      gelarBelakang[Math.floor(Math.random() * gelarBelakang.length)];

    return {
      nidn: `04${String(i + 10).padStart(3, '0')}${String(Math.floor(Math.random() * 99999)).padStart(5, '0')}`,
      namaLengkap: `${gDepan}${fname} ${lname}, ${gBelakang}`.trim(),
      prodiId,
    };
  });

  await prisma.dosen.createMany({
    data: [...dosenDataStatis, ...generatedDosen],
  });

  const dosenTIF1 = await prisma.dosen.findUnique({
    where: { nidn: '0401018001' },
  });
  const dosenTIF2 = await prisma.dosen.findUnique({
    where: { nidn: '0402028502' },
  });

  // ==========================================
  // 5. PENGGUNA: MAHASISWA (500 Mahasiswa)
  // ==========================================
  console.log('🧑‍🎓 Menerima Ratusan Mahasiswa Baru...');
  const mhsDataStatis = [
    {
      nim: '233040090',
      namaLengkap: 'Ahmad Dzaki',
      angkatan: 2023,
      status: 'AKTIF' as const,
      prodiId: prodiTIF.id,
      dosenWaliId: dosenTIF1?.id,
    },
    {
      nim: '233040093',
      namaLengkap: 'Ismail Abdul',
      angkatan: 2023,
      status: 'AKTIF' as const,
      prodiId: prodiTIF.id,
      dosenWaliId: dosenTIF2?.id,
    },
  ];

  const generatedStudents = Array.from({ length: 500 }).map((_, i) => {
    const prodiId = allProdiIds[i % allProdiIds.length];
    const fname = firstNames[Math.floor(Math.random() * firstNames.length)];
    const lname = lastNames[Math.floor(Math.random() * lastNames.length)];
    const nim = `24${String((i % 99) + 1).padStart(2, '0')}${String(i + 1).padStart(4, '0')}`;

    return {
      nim,
      namaLengkap: `${fname} ${lname}`,
      angkatan: 2024,
      status: 'AKTIF' as const,
      prodiId,
    };
  });

  await prisma.mahasiswa.createMany({
    data: [...mhsDataStatis, ...generatedStudents],
  });

  // ==========================================
  // 6. KURIKULUM: GENERATOR MATA KULIAH RAKSASA
  // ==========================================
  console.log('📚 Menyusun Kurikulum Raksasa (200+ Mata Kuliah)...');

  // A. Mata Kuliah Wajib TIF (Data Statis)
  const mkAlpro = await prisma.mataKuliah.create({
    data: {
      kode: 'TIF101',
      nama: 'Algoritma dan Pemrograman',
      sks: 4,
      semester: 1,
      prodiId: prodiTIF.id,
    },
  });
  const mkMatdis = await prisma.mataKuliah.create({
    data: {
      kode: 'TIF102',
      nama: 'Matematika Diskrit',
      sks: 3,
      semester: 1,
      prodiId: prodiTIF.id,
    },
  });
  const mkJava = await prisma.mataKuliah.create({
    data: {
      kode: 'TIF201',
      nama: 'Pemrograman 1 (Java)',
      sks: 3,
      semester: 2,
      prodiId: prodiTIF.id,
      prasyaratUntuk: { create: [{ syaratMataKuliahId: mkAlpro.id }] },
    },
  });
  const mkSDA = await prisma.mataKuliah.create({
    data: {
      kode: 'TIF202',
      nama: 'Struktur Data & Algoritma',
      sks: 3,
      semester: 2,
      prodiId: prodiTIF.id,
      prasyaratUntuk: {
        create: [
          { syaratMataKuliahId: mkAlpro.id },
          { syaratMataKuliahId: mkMatdis.id },
        ],
      },
    },
  });

  // B. Generator Ratusan Mata Kuliah Dinamis
  const topikMk = [
    'Dasar',
    'Lanjut',
    'Terapan',
    'Manajemen',
    'Analisis',
    'Pengantar',
    'Praktikum',
    'Sistem',
    'Metode',
    'Kapita Selekta',
  ];

  // MENGGUNAKAN TIPE YANG BENAR (Prisma.MataKuliahCreateManyInput)
  const generatedMkData: Prisma.MataKuliahCreateManyInput[] = [];

  for (let i = 0; i < allProdi.length; i++) {
    const prodi = allProdi[i];
    for (let j = 1; j <= 10; j++) {
      generatedMkData.push({
        // Gunakan angka 300+j agar kode selalu unik (contoh: TIF301, TIF302)
        kode: `${prodi.kode}${300 + j}`,
        nama: `${topikMk[Math.floor(Math.random() * topikMk.length)]} ${prodi.nama} ${j}`,
        sks: Math.floor(Math.random() * 3) + 2,
        semester: Math.floor(Math.random() * 8) + 1,
        prodiId: prodi.id,
      });
    }
  }
  await prisma.mataKuliah.createMany({ data: generatedMkData });
  const allMataKuliah = await prisma.mataKuliah.findMany();
  const allDosenReal = await prisma.dosen.findMany(); // Ambil data dosen yang baru untuk jadwal kelas

  // ==========================================
  // 7. TRANSAKSI: GENERATOR KELAS KULIAH RAKSASA
  // ==========================================
  console.log('📅 Membuka Ratusan Kelas Perkuliahan...');

  // A. Kelas Wajib Statis
  const klsJavaA = await prisma.kelasKuliah.create({
    data: {
      namaKelas: 'Kelas A',
      kuota: 40,
      hari: 'Senin',
      jamMulai: '08:00',
      jamSelesai: '10:30',
      ruangan: 'Lab Komputer 1',
      mataKuliahId: mkJava.id,
      dosenId: dosenTIF1!.id,
      tahunAkademikId: taAktif.id,
    },
  });
  const klsSDA = await prisma.kelasKuliah.create({
    data: {
      namaKelas: 'Kelas A',
      kuota: 50,
      hari: 'Jumat',
      jamMulai: '08:00',
      jamSelesai: '10:00',
      ruangan: 'Ruang 401',
      mataKuliahId: mkSDA.id,
      dosenId: dosenTIF2!.id,
      tahunAkademikId: taAktif.id,
    },
  });

  // B. Generator Ratusan Kelas Dinamis
  const hariArr = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat'];
  const waktuArr = [
    { m: '08:00', s: '10:30' },
    { m: '10:30', s: '13:00' },
    { m: '13:30', s: '16:00' },
  ];
  const ruangArr = [
    'Gedung A-101',
    'Gedung A-102',
    'Gedung B-201',
    'Gedung B-205',
    'Lab Terpadu 1',
    'Lab Terpadu 2',
    'Auditorium',
  ];

  // MENGGUNAKAN TIPE YANG BENAR (Prisma.KelasKuliahCreateManyInput)
  const generatedKelasData: Prisma.KelasKuliahCreateManyInput[] = [];

  for (const mk of allMataKuliah) {
    const jumlahKelas = Math.floor(Math.random() * 2) + 1; // 1 atau 2 kelas per MK

    for (let k = 0; k < jumlahKelas; k++) {
      const waktu = waktuArr[Math.floor(Math.random() * waktuArr.length)];
      generatedKelasData.push({
        namaKelas: k === 0 ? 'Kelas A' : 'Kelas B',
        kuota: Math.floor(Math.random() * 30) + 30, // 30 - 60 kuota
        hari: hariArr[Math.floor(Math.random() * hariArr.length)],
        jamMulai: waktu.m,
        jamSelesai: waktu.s,
        ruangan: ruangArr[Math.floor(Math.random() * ruangArr.length)],
        mataKuliahId: mk.id,
        dosenId:
          allDosenReal[Math.floor(Math.random() * allDosenReal.length)].id,
        tahunAkademikId: taAktif.id,
      });
    }
  }

  await prisma.kelasKuliah.createMany({ data: generatedKelasData });

  // ==========================================
  // 8. TRANSAKSI: KRS MAHASISWA DEMO
  // ==========================================
  console.log('📝 Mengisi KRS Mahasiswa...');
  const mhs1 = await prisma.mahasiswa.findUnique({
    where: { nim: '233040090' },
  });

  if (mhs1) {
    // ------------------------------------------------------------------

    // OPSI 1: KRS DRAFT
    // const statusKrs = 'DRAFT';
    // const tglPengajuan = null;
    // const catatan = null;

    // OPSI 2: KRS DIAJUKAN
    // const statusKrs = 'DIAJUKAN';
    // const tglPengajuan = new Date();
    // const catatan = null;

    // OPSI 3: KRS DITOLAK
    // const statusKrs = 'DITOLAK';
    // const tglPengajuan = new Date();
    // const catatan =
    //   'SKS terlalu padat. Tolong kurangi satu mata kuliah dan perhatikan jadwal yang bentrok.';

    // OPSI 4: KRS DISETUJUI (Terkunci hijau, masuk ke jadwal kuliah mahasiswa)
    const statusKrs = 'DISETUJUI';
    const tglPengajuan = new Date();
    const catatan = 'Sudah di ACC. Selamat belajar!';

    await prisma.krs.create({
      data: {
        tanggalPengajuan: tglPengajuan,
        status: statusKrs as any,
        catatanDosen: catatan,
        mahasiswaId: mhs1.id,
        tahunAkademikId: taAktif.id,
        items: {
          create: [
            { kelasKuliahId: klsJavaA.id },
            { kelasKuliahId: klsSDA.id },
          ],
        },
      },
    });
  }

  // ==========================================
  // 9. GENERATE AKUN LOGIN (AUTHENTICATION)
  // ==========================================
  console.log('🔐 Menyiapkan Kredensial Keamanan (Bcrypt Hashing)...');
  const saltRounds = 10;

  // 1. Akun Super Admin
  await prisma.user.upsert({
    where: { username: 'admin' },
    update: {},
    create: {
      username: 'admin',
      password: await bcrypt.hash('admin123', saltRounds),
      role: 'ADMIN',
    },
  });

  // 2. Akun Dosen (Prof. Budi)
  if (dosenTIF1) {
    await prisma.user.upsert({
      where: { username: dosenTIF1.nidn },
      update: {},
      create: {
        username: dosenTIF1.nidn,
        password: await bcrypt.hash('dosen123', saltRounds),
        role: 'DOSEN',
        dosenId: dosenTIF1.id,
      },
    });
  }

  // 3. Akun Mahasiswa (Ahmad Dzaki)
  if (mhs1) {
    await prisma.user.upsert({
      where: { username: mhs1.nim },
      update: {},
      create: {
        username: mhs1.nim,
        password: await bcrypt.hash('mhs123', saltRounds),
        role: 'MAHASISWA',
        mahasiswaId: mhs1.id,
      },
    });
  }

  console.log(
    '✅ SEEDING SELESAI! Kampus sekarang beroperasi dengan 11 Fakultas, 31 Prodi, dan kapasitas penuh.',
  );
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
