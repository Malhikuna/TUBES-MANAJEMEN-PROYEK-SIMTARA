import {
  Injectable,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';
import { CreateMahasiswaDto } from './dto/create-mahasiswa.dto';
import { UpdateMahasiswaDto } from './dto/update-mahasiswa.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class MahasiswaService {
  constructor(private prisma: PrismaService) {}

  async create(createMahasiswaDto: CreateMahasiswaDto) {
    const existingMhs = await this.prisma.mahasiswa.findUnique({
      where: { nim: createMahasiswaDto.nim },
    });

    if (existingMhs) {
      throw new ConflictException('NIM sudah terdaftar dalam sistem.');
    }

    return this.prisma.mahasiswa.create({
      data: createMahasiswaDto,
    });
  }

  async findAll() {
    return this.prisma.mahasiswa.findMany({
      include: {
        programStudi: true,
        dosenWali: true,
      },
    });
  }

  async findOne(id: string) {
    const mahasiswa = await this.prisma.mahasiswa.findUnique({
      where: { id },
      include: {
        programStudi: true,
        dosenWali: true,
      },
    });

    if (!mahasiswa) {
      throw new NotFoundException(`Mahasiswa dengan ID ${id} tidak ditemukan.`);
    }

    return mahasiswa;
  }

  async update(id: string, updateMahasiswaDto: UpdateMahasiswaDto) {
    await this.findOne(id);

    return this.prisma.mahasiswa.update({
      where: { id },
      data: updateMahasiswaDto,
    });
  }

  async remove(id: string) {
    await this.findOne(id);

    return this.prisma.mahasiswa.delete({
      where: { id },
    });
  }
}
