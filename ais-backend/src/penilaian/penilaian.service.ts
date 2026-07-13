import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { InputNilaiDto } from './dto/input-nilai.dto';
import { KrsItem } from '@prisma/client';

@Injectable()
export class PenilaianService {
  constructor(private prisma: PrismaService) {}

  // 1. Dosen melihat daftar peserta kelas untuk diisi nilainya
  async getPesertaKelas(kelasKuliahId: string) {
    return this.prisma.krsItem.findMany({
      where: { kelasKuliahId },
      include: {
        krs: {
          include: {
            mahasiswa: {
              select: {
                id: true,
                nim: true,
                namaLengkap: true,
                programStudi: true,
              },
            },
          },
        },
      },
      orderBy: { krs: { mahasiswa: { nim: 'asc' } } },
    });
  }

  // 2. Dosen menyimpan nilai (Bulk Update)
  async inputNilai(kelasKuliahId: string, dto: InputNilaiDto) {
    const results: KrsItem[] = [];

    // Loop untuk setiap mahasiswa yang dinilai
    for (const item of dto.mahasiswa) {
      const { nilaiTugas = 0, nilaiUts = 0, nilaiUas = 0 } = item;

      // Rumus Standar: Tugas 30%, UTS 30%, UAS 40%
      const nilaiAkhir = nilaiTugas * 0.3 + nilaiUts * 0.3 + nilaiUas * 0.4;

      // Konversi ke Huruf Mutu
      let hurufMutu = 'E';
      if (nilaiAkhir >= 85) hurufMutu = 'A';
      else if (nilaiAkhir >= 80) hurufMutu = 'AB';
      else if (nilaiAkhir >= 70) hurufMutu = 'B';
      else if (nilaiAkhir >= 65) hurufMutu = 'BC';
      else if (nilaiAkhir >= 60) hurufMutu = 'C';
      else if (nilaiAkhir >= 50) hurufMutu = 'D';

      // Update nilai di tabel KrsItem
      const updated = await this.prisma.krsItem.update({
        where: { id: item.krsItemId },
        data: {
          nilaiTugas,
          nilaiUts,
          nilaiUas,
          nilaiAkhir: parseFloat(nilaiAkhir.toFixed(2)),
          hurufMutu,
        },
      });
      results.push(updated);
    }
    return {
      message: 'Nilai berhasil disimpan dan dikalkulasi secara otomatis.',
      totalProcessed: results.length,
    };
  }

  // 3. Mahasiswa melihat KHS (Kartu Hasil Studi) dan IPS
  async getKhsMahasiswa(mahasiswaId: string, tahunAkademikId: string) {
    const krs = await this.prisma.krs.findUnique({
      where: {
        mahasiswaId_tahunAkademikId: { mahasiswaId, tahunAkademikId },
      },
      include: {
        mahasiswa: { include: { programStudi: true, dosenWali: true } },
        tahunAkademik: true,
        items: {
          include: {
            kelasKuliah: { include: { mataKuliah: true, dosen: true } },
          },
        },
      },
    });

    if (!krs)
      throw new NotFoundException(
        'Data KRS tidak ditemukan untuk semester ini.',
      );

    // Kalkulasi IPS (Indeks Prestasi Semester)
    let totalSks = 0;
    let totalBobot = 0;

    const bobotMutu: Record<string, number> = {
      A: 4.0,
      AB: 3.5,
      B: 3.0,
      BC: 2.5,
      C: 2.0,
      D: 1.0,
      E: 0.0,
    };

    const detailNilai = krs.items.map((item) => {
      const sks = item.kelasKuliah.mataKuliah.sks;
      // Jika dosen belum input nilai, anggap huruf mutunya belum ada (tidak dihitung 0)
      const mutu = item.hurufMutu;

      let bobot = 0;
      if (mutu && bobotMutu[mutu] !== undefined) {
        bobot = bobotMutu[mutu] * sks;
        totalSks += sks;
        totalBobot += bobot;
      }

      return {
        mataKuliah: item.kelasKuliah.mataKuliah.nama,
        kodeMk: item.kelasKuliah.mataKuliah.kode,
        sks,
        dosen: item.kelasKuliah.dosen.namaLengkap,
        nilaiAkhir: item.nilaiAkhir,
        hurufMutu: mutu || '-',
        bobot: mutu ? bobot : 0,
      };
    });

    // Cegah error "dibagi nol" jika belum ada satupun nilai yang masuk
    const ips = totalSks > 0 ? (totalBobot / totalSks).toFixed(2) : '0.00';

    return {
      profil: krs.mahasiswa,
      tahunAkademik: krs.tahunAkademik,
      statusKrs: krs.status,
      detailNilai,
      statistik: {
        totalSksDiambil: krs.items.reduce(
          (acc, curr) => acc + curr.kelasKuliah.mataKuliah.sks,
          0,
        ),
        sksSelesaiDinilai: totalSks,
        totalBobot,
        indeksPrestasiSemester: parseFloat(ips),
      },
    };
  }
}
