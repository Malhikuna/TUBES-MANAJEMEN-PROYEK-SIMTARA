import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProgramStudiDto } from './dto/create-program-studi.dto';
import { UpdateProgramStudiDto } from './dto/update-program-studi.dto';

@Injectable()
export class ProgramStudiService {
  constructor(private prisma: PrismaService) {}

  async create(data: CreateProgramStudiDto) {
    try {
      return await this.prisma.programStudi.create({
        data: {
          kode: data.kode,
          nama: data.nama,
          jenjang: data.jenjang,
          fakultas: {
            connect: { id: data.fakultasId },
          },
        },
      });
    } catch (error) {
      console.error('Gagal simpan ke DB:', error);
      throw error;
    }
  }

  async findAll() {
    return this.prisma.programStudi.findMany({
      include: { fakultas: true },
    });
  }

  async findOne(id: string) {
    return this.prisma.programStudi.findUnique({
      where: { id },
      include: { fakultas: true },
    });
  }

  async update(id: string, data: UpdateProgramStudiDto) {
    return this.prisma.programStudi.update({
      where: { id },
      data,
    });
  }

  async remove(id: string) {
    return this.prisma.programStudi.delete({
      where: { id },
    });
  }
}
