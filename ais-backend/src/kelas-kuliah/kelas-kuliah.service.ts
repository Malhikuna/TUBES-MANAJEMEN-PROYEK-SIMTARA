import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateKelasKuliahDto } from './dto/create-kelas-kuliah.dto';
import { UpdateKelasKuliahDto } from './dto/update-kelas-kuliah.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class KelasKuliahService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateKelasKuliahDto) {
    return this.prisma.kelasKuliah.create({
      data: dto,
      include: {
        mataKuliah: true,
        dosen: true,
        tahunAkademik: true,
      },
    });
  }

  async findAll() {
    return this.prisma.kelasKuliah.findMany({
      include: {
        mataKuliah: true,
        dosen: true,
        tahunAkademik: true,
      },
    });
  }

  async findOne(id: string) {
    const kelas = await this.prisma.kelasKuliah.findUnique({
      where: { id },
      include: {
        mataKuliah: true,
        dosen: true,
        tahunAkademik: true,
        // Optional: Tampilkan juga siapa saja mahasiswa yang sudah ambil kelas ini
        // krsItems: { include: { krs: { include: { mahasiswa: true } } } }
      },
    });

    if (!kelas) {
      throw new NotFoundException(
        `Kelas Kuliah dengan ID ${id} tidak ditemukan.`,
      );
    }

    return kelas;
  }

  async update(id: string, dto: UpdateKelasKuliahDto) {
    await this.findOne(id); // Pastikan data ada

    return this.prisma.kelasKuliah.update({
      where: { id },
      data: dto,
      include: {
        mataKuliah: true,
        dosen: true,
        tahunAkademik: true,
      },
    });
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.kelasKuliah.delete({
      where: { id },
    });
  }
}
