// src/mata-kuliah/mata-kuliah.service.ts
import {
  Injectable,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';
import { CreateMataKuliahDto } from './dto/create-mata-kuliah.dto';
import { UpdateMataKuliahDto } from './dto/update-mata-kuliah.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class MataKuliahService {
  constructor(private prisma: PrismaService) {}

  async create(dto: any) {
    const { prasyaratIds, ...dataMK } = dto;
    return this.prisma.mataKuliah.create({
      data: {
        ...dataMK,
        prasyaratDari: {
          create:
            prasyaratIds?.map((id) => ({
              syaratMataKuliahId: id,
            })) || [],
        },
      },
    });
  }

  async findAll() {
    return this.prisma.mataKuliah.findMany({
      include: {
        programStudi: true,
        prasyaratDari: {
          include: { syaratMataKuliah: true },
        },
      },
    });
  }

  async findOne(id: string) {
    const mataKuliah = await this.prisma.mataKuliah.findUnique({
      where: { id },
      include: {
        programStudi: true,
        prasyaratUntuk: {
          include: {
            syaratMataKuliah: true,
          },
        },
      },
    });

    if (!mataKuliah) {
      throw new NotFoundException(
        `Mata Kuliah dengan ID ${id} tidak ditemukan.`,
      );
    }

    return mataKuliah;
  }

  async update(id: string, dto: any) {
    const { prasyaratIds, ...dataMK } = dto;

    if (prasyaratIds !== undefined) {
      await this.prisma.prasyaratMataKuliah.deleteMany({
        where: { mataKuliahId: id },
      });
    }

    return this.prisma.mataKuliah.update({
      where: { id },
      data: {
        ...dataMK,
        ...(prasyaratIds !== undefined && {
          prasyaratDari: {
            create: prasyaratIds.map((syaratId) => ({
              syaratMataKuliahId: syaratId,
            })),
          },
        }),
      },
    });
  }

  async remove(id: string) {
    await this.findOne(id);

    return this.prisma.mataKuliah.delete({
      where: { id },
    });
  }
}
