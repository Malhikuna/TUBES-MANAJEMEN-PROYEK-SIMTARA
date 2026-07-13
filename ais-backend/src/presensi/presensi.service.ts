import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import * as QRCode from 'qrcode';
import { CreatePertemuanDto } from './dto/create-pertemuan.dto';
import { ScanQrDto } from './dto/scan-qr.dto';

@Injectable()
export class PresensiService {
  constructor(private prisma: PrismaService) {}

  // Menarik detail pertemuan kelas beserta jumlah hadir/kuota
  async getDetailSesi(pertemuanKelasId: string) {
    const sesi = await this.prisma.pertemuanKelas.findUnique({
      where: { id: pertemuanKelasId },
      include: {
        kelasKuliah: {
          include: { mataKuliah: true },
        },
      },
    });

    if (!sesi) throw new NotFoundException('Sesi tidak ditemukan');

    // Hitung berapa yang sudah scan 'HADIR'
    const hadirCount = await this.prisma.presensi.count({
      where: {
        pertemuanKelasId,
        status: 'HADIR',
      },
    });

    return {
      ...sesi,
      hadirCount,
      kuotaMax: sesi.kelasKuliah.kuota,
    };
  }

  // Menarik Live Log (Riwayat Mahasiswa yang sudah Absen)
  async getLiveLog(pertemuanKelasId: string) {
    return this.prisma.presensi.findMany({
      where: { pertemuanKelasId, status: 'HADIR' },
      include: {
        mahasiswa: {
          select: { nim: true, namaLengkap: true },
        },
      },
      orderBy: { waktuAbsen: 'desc' }, // Yang terbaru di atas
    });
  }

  // Fungsi pura-pura untuk men-generate token dinamis QR Code
  async generateDynamicQrToken(pertemuanKelasId: string) {
    // Dalam produksi, gunakan jwtService atau bcrypt untuk token yang expired dalam 15 detik
    const timestamp = new Date().getTime();
    return `${pertemuanKelasId}-${timestamp}-SECURE_KEY`;
  }

  // 1. Dosen membuat pertemuan baru
  async createPertemuan(dto: CreatePertemuanDto) {
    // Validasi agar Dosen tidak membuat Pertemuan 1 dua kali di kelas yang sama
    const existing = await this.prisma.pertemuanKelas.findUnique({
      where: {
        kelasKuliahId_pertemuanKe: {
          kelasKuliahId: dto.kelasKuliahId,
          pertemuanKe: dto.pertemuanKe,
        },
      },
    });

    if (existing) {
      throw new BadRequestException(
        `Pertemuan ke-${dto.pertemuanKe} sudah pernah dibuat untuk kelas ini.`,
      );
    }

    // Buat record pertemuan
    const pertemuan = await this.prisma.pertemuanKelas.create({
      data: {
        kelasKuliahId: dto.kelasKuliahId,
        pertemuanKe: dto.pertemuanKe,
        tanggal: new Date(dto.tanggal),
        materi: dto.materi,
        metode: dto.metode,
      },
    });

    // AMBIL SEMUA MAHASISWA YANG MENGAMBIL KELAS INI (Berdasarkan KRS)
    const krsItems = await this.prisma.krsItem.findMany({
      where: { kelasKuliahId: dto.kelasKuliahId },
      include: { krs: true },
    });

    // INJEKSI ALPA: Otomatis set ALPA untuk semua mahasiswa di kelas tersebut
    const presensiData = krsItems.map((item) => ({
      pertemuanKelasId: pertemuan.id,
      mahasiswaId: item.krs.mahasiswaId,
      status: 'ALPA' as const,
    }));

    if (presensiData.length > 0) {
      await this.prisma.presensi.createMany({ data: presensiData });
    }

    return pertemuan;
  }

  // 2. Dosen meng-generate QR Code untuk ditampilkan di proyektor
  async generateQrCode(pertemuanId: string) {
    const pertemuan = await this.prisma.pertemuanKelas.findUnique({
      where: { id: pertemuanId },
    });

    if (!pertemuan)
      throw new NotFoundException('Data pertemuan kelas tidak ditemukan.');

    // Payload yang akan tersimpan di dalam QR Code
    const qrPayload = JSON.stringify({
      pertemuanId: pertemuan.id,
      timestamp: new Date().toISOString(),
    });

    // Generate Base64 Image (Bisa langsung di-render di tag <img> frontend)
    const qrImageBase64 = await QRCode.toDataURL(qrPayload, {
      color: { dark: '#047857', light: '#FFFFFF' }, // Warna Emerald menyesuaikan tema UI-mu
      margin: 2,
      width: 400,
    });

    return {
      pertemuanId: pertemuan.id,
      qrImage: qrImageBase64,
    };
  }

  // 3. Mahasiswa scan QR Code dari HP mereka
  async scanQrAbsen(dto: ScanQrDto) {
    const pertemuan = await this.prisma.pertemuanKelas.findUnique({
      where: { id: dto.pertemuanKelasId },
    });

    if (!pertemuan) throw new NotFoundException('Sesi pertemuan tidak valid.');

    try {
      // Ubah status ALPA menjadi HADIR
      const presensi = await this.prisma.presensi.update({
        where: {
          pertemuanKelasId_mahasiswaId: {
            pertemuanKelasId: dto.pertemuanKelasId,
            mahasiswaId: dto.mahasiswaId,
          },
        },
        data: {
          status: 'HADIR',
          waktuAbsen: new Date(),
        },
      });

      return { message: 'Presensi berhasil dicatat!', presensi };
    } catch (error) {
      throw new BadRequestException(
        'Gagal absen. Pastikan Anda terdaftar di kelas ini melalui KRS.',
      );
    }
  }

  // 4. (Opsional) Mengambil daftar hadir 1 pertemuan untuk dilihat dosen
  async getDaftarHadir(pertemuanId: string) {
    return this.prisma.presensi.findMany({
      where: { pertemuanKelasId: pertemuanId },
      include: {
        mahasiswa: { select: { nim: true, namaLengkap: true } },
      },
      orderBy: { mahasiswa: { nim: 'asc' } },
    });
  }

  // Mengambil riwayat kehadiran mahasiswa
  async getRiwayatMahasiswa(mahasiswaId: string) {
    return this.prisma.presensi.findMany({
      where: { mahasiswaId },
      include: {
        pertemuanKelas: {
          include: {
            kelasKuliah: {
              include: { mataKuliah: true },
            },
          },
        },
      },
      orderBy: { pertemuanKelas: { tanggal: 'desc' } },
    });
  }

  async deletePertemuan(id: string) {
    // 1. Hapus semua presensi yang terkait sesi ini dulu
    await this.prisma.presensi.deleteMany({
      where: { pertemuanKelasId: id },
    });
    // 2. Hapus sesi pertemuannya
    return this.prisma.pertemuanKelas.delete({
      where: { id },
    });
  }
}
