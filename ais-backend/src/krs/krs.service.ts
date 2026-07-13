import {
  Injectable,
  ConflictException,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { CreateKrsDto } from './dto/create-krs.dto';
import { UpdateKrsDto } from './dto/update-krs.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class KrsService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateKrsDto) {
    // 1. Validasi: Pastikan Tahun Akademik sedang aktif
    const ta = await this.prisma.tahunAkademik.findUnique({
      where: { id: dto.tahunAkademikId },
    });

    if (!ta?.statusAktif) {
      throw new BadRequestException(
        'Pengisian KRS gagal. Tahun Akademik ini tidak aktif.',
      );
    }

    // 2. Validasi: Pastikan mahasiswa belum punya KRS di semester ini (mencegah duplikat)
    const existingKrs = await this.prisma.krs.findUnique({
      where: {
        mahasiswaId_tahunAkademikId: {
          mahasiswaId: dto.mahasiswaId,
          tahunAkademikId: dto.tahunAkademikId,
        },
      },
    });

    if (existingKrs) {
      throw new ConflictException(
        'Mahasiswa ini sudah mengajukan KRS pada semester tersebut.',
      );
    }

    // 3. Mapping data kelas menjadi KrsItem
    const krsItemsData = dto.kelasKuliahIds.map((kelasId) => ({
      kelasKuliahId: kelasId,
    }));

    // 4. Simpan KRS ke database dengan status awal DIAJUKAN
    return this.prisma.krs.create({
      data: {
        mahasiswaId: dto.mahasiswaId,
        tahunAkademikId: dto.tahunAkademikId,
        status: 'DIAJUKAN',
        tanggalPengajuan: new Date(),
        items: {
          create: krsItemsData, // Menyimpan detail kelas ke tabel KrsItem
        },
      },
      include: {
        mahasiswa: true,
        tahunAkademik: true,
        items: {
          include: {
            kelasKuliah: {
              include: {
                mataKuliah: true,
                dosen: true,
              },
            },
          },
        },
      },
    });
  }

  async findAll() {
    return this.prisma.krs.findMany({
      include: {
        mahasiswa: true,
        tahunAkademik: true,
      },
    });
  }

  async findOne(id: string) {
    const krs = await this.prisma.krs.findUnique({
      where: { id },
      include: {
        mahasiswa: true,
        tahunAkademik: true,
        items: {
          include: {
            kelasKuliah: {
              include: {
                mataKuliah: true,
                dosen: true,
              },
            },
          },
        },
      },
    });

    if (!krs) throw new NotFoundException('Data KRS tidak ditemukan.');
    return krs;
  }

  async findByMahasiswaDanTA(mahasiswaId: string, tahunAkademikId: string) {
    const krs = await this.prisma.krs.findUnique({
      where: {
        mahasiswaId_tahunAkademikId: { mahasiswaId, tahunAkademikId },
      },
      include: {
        items: {
          include: {
            kelasKuliah: {
              include: {
                mataKuliah: true,
                dosen: true,
              },
            },
          },
        },
      },
    });

    if (!krs)
      throw new NotFoundException('KRS tidak ditemukan pada semester ini.');
    return krs;
  }

  async update(id: string, dto: UpdateKrsDto) {
    await this.findOne(id); // Pastikan KRS ada

    // Fitur Approval Dosen Wali
    return this.prisma.krs.update({
      where: { id },
      data: {
        status: dto.status,
        catatanDosen: dto.catatanDosen,
      },
    });
  }
}
