import { Controller, Get } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Controller('api/v1/dashboard')
export class DashboardController {
  constructor(private readonly prisma: PrismaService) {}

  @Get('stats')
  async getDashboardStats() {
    // Jalankan semua query secara paralel agar sangat cepat
    const [
      totalMahasiswa,
      totalDosen,
      totalFakultas,
      totalProdi,
      totalKelas,
      krsDisetujui,
      krsMenunggu,
    ] = await Promise.all([
      this.prisma.mahasiswa.count({ where: { status: 'AKTIF' } }),
      this.prisma.dosen.count(),
      this.prisma.fakultas.count(),
      this.prisma.programStudi.count(),
      this.prisma.kelasKuliah.count(),
      this.prisma.krs.count({ where: { status: 'DISETUJUI' } }),
      this.prisma.krs.count({ where: { status: 'DIAJUKAN' } }),
    ]);

    return {
      totalMahasiswa,
      totalDosen,
      totalFakultas,
      totalProdi,
      totalKelas,
      krs: {
        disetujui: krsDisetujui,
        menunggu: krsMenunggu,
        total: krsDisetujui + krsMenunggu,
      },
    };
  }
}
