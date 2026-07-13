import {
  Injectable,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';
import { CreateTahunAkademikDto } from './dto/create-tahun-akademik.dto';
import { UpdateTahunAkademikDto } from './dto/update-tahun-akademik.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class TahunAkademikService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateTahunAkademikDto) {
    const existing = await this.prisma.tahunAkademik.findUnique({
      where: { kode: dto.kode },
    });

    if (existing) {
      throw new ConflictException(
        `Tahun Akademik dengan kode ${dto.kode} sudah ada.`,
      );
    }

    // ATURAN BISNIS: Jika tahun akademik ini di-set aktif, nonaktifkan yang lain dulu
    if (dto.statusAktif) {
      await this.prisma.tahunAkademik.updateMany({
        where: { statusAktif: true },
        data: { statusAktif: false },
      });
    }

    return this.prisma.tahunAkademik.create({
      data: dto,
    });
  }

  async findAll() {
    // Tampilkan urut dari yang paling baru (descending)
    return this.prisma.tahunAkademik.findMany({
      orderBy: { kode: 'desc' },
    });
  }

  async findOne(id: string) {
    const tahunAkademik = await this.prisma.tahunAkademik.findUnique({
      where: { id },
    });

    if (!tahunAkademik) {
      throw new NotFoundException(
        `Tahun Akademik dengan ID ${id} tidak ditemukan.`,
      );
    }

    return tahunAkademik;
  }

  async update(id: string, dto: UpdateTahunAkademikDto) {
    await this.findOne(id);

    if (dto.statusAktif) {
      await this.prisma.tahunAkademik.updateMany({
        where: { statusAktif: true, id: { not: id } },
        data: { statusAktif: false },
      });
    }

    return this.prisma.tahunAkademik.update({
      where: { id },
      data: dto,
    });
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.tahunAkademik.delete({
      where: { id },
    });
  }
}
