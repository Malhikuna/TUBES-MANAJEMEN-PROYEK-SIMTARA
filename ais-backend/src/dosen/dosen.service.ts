import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateDosenDto } from './dto/create-dosen.dto';
import { UpdateDosenDto } from './dto/update-dosen.dto';

@Injectable()
export class DosenService {
  constructor(private prisma: PrismaService) {}

  async create(data: CreateDosenDto) {
    return this.prisma.dosen.create({
      data: {
        nidn: data.nidn,
        namaLengkap: data.namaLengkap,
        programStudi: {
          connect: { id: data.prodiId },
        },
      },
      include: { programStudi: true },
    });
  }

  async findAll() {
    return this.prisma.dosen.findMany({
      include: { programStudi: true },
    });
  }

  async findOne(id: string) {
    const dosen = await this.prisma.dosen.findUnique({
      where: { id },
      include: { programStudi: true },
    });

    if (!dosen) {
      throw new NotFoundException(`Dosen dengan ID ${id} tidak ditemukan.`);
    }

    return dosen;
  }

  async update(id: string, data: UpdateDosenDto) {
    await this.findOne(id);

    const updateData: any = {
      nidn: data.nidn,
      namaLengkap: data.namaLengkap,
    };

    if (data.prodiId) {
      updateData.programStudi = {
        connect: { id: data.prodiId },
      };
    }

    return this.prisma.dosen.update({
      where: { id },
      data: updateData,
      include: { programStudi: true },
    });
  }

  async remove(id: string) {
    await this.findOne(id);

    return this.prisma.dosen.delete({
      where: { id },
    });
  }

  async getJadwalMengajar(nidn: string) {
    // 1. Cari profil dosen berdasarkan NIDN (username login)
    const dosen = await this.prisma.dosen.findUnique({
      where: { nidn },
    });

    if (!dosen) {
      return []; // Jika profil dosen tidak ditemukan, kembalikan array kosong
    }

    // 2. Ambil semua kelas yang diajar oleh dosen ini, beserta detail Mata Kuliah
    return this.prisma.kelasKuliah.findMany({
      where: { dosenId: dosen.id },
      include: {
        mataKuliah: {
          select: {
            kode: true,
            nama: true,
            sks: true,
          },
        },
      },
    });
  }
}
