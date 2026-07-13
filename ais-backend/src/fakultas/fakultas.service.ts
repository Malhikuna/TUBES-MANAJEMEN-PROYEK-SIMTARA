import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateFakultasDto } from './dto/create-fakultas.dto';
import { UpdateFakultasDto } from './dto/update-fakultas.dto';

@Injectable()
export class FakultasService {
  constructor(private prisma: PrismaService) {}

  async create(createFakultasDto: CreateFakultasDto) {
    return this.prisma.fakultas.create({
      data: createFakultasDto,
    });
  }

  async findAll() {
    return this.prisma.fakultas.findMany({
      orderBy: { kode: 'asc' },
    });
  }

  async findOne(id: string) {
    return this.prisma.fakultas.findUnique({
      where: { id },
      include: { programStudi: true },
    });
  }

  async update(id: string, updateFakultasDto: UpdateFakultasDto) {
    return this.prisma.fakultas.update({
      where: { id },
      data: updateFakultasDto,
    });
  }

  async remove(id: string) {
    return this.prisma.fakultas.delete({
      where: { id },
    });
  }
}
