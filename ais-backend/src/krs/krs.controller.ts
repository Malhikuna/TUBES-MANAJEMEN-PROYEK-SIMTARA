import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { KrsService } from './krs.service';
import { CreateKrsDto } from './dto/create-krs.dto';
import { UpdateKrsDto } from './dto/update-krs.dto';

@Controller('api/v1/krs')
export class KrsController {
  constructor(private readonly krsService: KrsService) {}

  @Post()
  async create(@Body() createKrsDto: CreateKrsDto) {
    return this.krsService.create(createKrsDto);
  }

  @Get()
  async findAll() {
    return this.krsService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.krsService.findOne(id);
  }

  @Get('mahasiswa/:mahasiswaId/tahun-akademik/:tahunAkademikId')
  async findByMahasiswaDanTA(
    @Param('mahasiswaId') mahasiswaId: string,
    @Param('tahunAkademikId') tahunAkademikId: string,
  ) {
    return this.krsService.findByMahasiswaDanTA(mahasiswaId, tahunAkademikId);
  }

  // Endpoint khusus untuk Dosen Wali mengubah status KRS (Approve/Reject)
  @Patch(':id')
  async update(@Param('id') id: string, @Body() updateKrsDto: UpdateKrsDto) {
    return this.krsService.update(id, updateKrsDto);
  }
}
