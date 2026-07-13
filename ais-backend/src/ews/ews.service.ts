import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class EwsService {
  constructor(private prisma: PrismaService) {}

  async getAlertData() {
    // 1. Ambil semua mahasiswa aktif beserta data nilai dan absensinya
    const mahasiswaList = await this.prisma.mahasiswa.findMany({
      where: { status: 'AKTIF' },
      include: {
        krs: {
          include: {
            items: {
              include: { kelasKuliah: { include: { mataKuliah: true } } },
            },
          },
        },
        presensi: true,
      },
    });

    const alerts: {
      id: string;
      nim: string;
      nama: string;
      ipk: number;
      absensi: number;
      sks: number;
      status: 'KRITIS' | 'PERINGATAN';
      lastContact: string;
    }[] = [];

    for (const mhs of mahasiswaList) {
      let totalSks = 0;
      let totalBobot = 0;
      const bobotMutu = { A: 4, AB: 3.5, B: 3, BC: 2.5, C: 2, D: 1, E: 0 };

      // 2. Kalkulasi SKS & IPK
      mhs.krs.forEach((krs) => {
        if (krs.status === 'DISETUJUI') {
          krs.items.forEach((item) => {
            const sks = item.kelasKuliah.mataKuliah.sks;
            totalSks += sks;
            if (item.hurufMutu && bobotMutu[item.hurufMutu] !== undefined) {
              totalBobot += bobotMutu[item.hurufMutu] * sks;
            }
          });
        }
      });

      const ipk = totalSks > 0 ? totalBobot / totalSks : 0;

      // 3. Kalkulasi Persentase Absensi
      const totalPertemuan = mhs.presensi.length;
      const hadir = mhs.presensi.filter((p) => p.status === 'HADIR').length;
      const absensi =
        totalPertemuan > 0 ? Math.round((hadir / totalPertemuan) * 100) : 100; // Jika belum ada pertemuan, anggap 100%

      // 4. Deteksi Anomali Akademik (Rules Engine)
      let status: 'KRITIS' | 'PERINGATAN' | null = null;

      if (ipk < 2.0 || absensi < 50) {
        status = 'KRITIS';
      } else if (ipk < 2.5 || absensi < 75 || totalSks < 15) {
        status = 'PERINGATAN';
      }

      if (status) {
        alerts.push({
          id: mhs.id,
          nim: mhs.nim,
          nama: mhs.namaLengkap,
          ipk: Number(ipk.toFixed(2)),
          absensi,
          sks: totalSks,
          status,
          lastContact: 'Belum dihubungi',
        });
      }
    }

    // Urutkan dari yang paling berisiko (IPK terendah)
    return alerts.sort((a, b) => a.ipk - b.ipk);
  }
}
