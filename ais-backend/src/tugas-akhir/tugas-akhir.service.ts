import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class TugasAkhirService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    return this.prisma.tugasAkhir.findMany({
      include: {
        mahasiswa: {
          select: { nim: true, namaLengkap: true },
        },
        pembimbing1: {
          select: { nidn: true, namaLengkap: true },
        },
      },
      orderBy: { updatedAt: 'desc' },
    });
  }
}
