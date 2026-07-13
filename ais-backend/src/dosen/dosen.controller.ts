import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query, // Pastikan Query di-import
} from '@nestjs/common';
import { DosenService } from './dosen.service';
import { CreateDosenDto } from './dto/create-dosen.dto';
import { UpdateDosenDto } from './dto/update-dosen.dto';

@Controller('api/v1/dosen')
export class DosenController {
  constructor(private readonly dosenService: DosenService) {}

  @Post()
  async create(@Body() createDosenDto: CreateDosenDto) {
    return this.dosenService.create(createDosenDto);
  }

  @Get()
  async findAll() {
    return this.dosenService.findAll();
  }

  // ─── WAJIB DI SINI: Letakkan 'jadwal' SEBELUM ':id' ───
  @Get('jadwal')
  async getJadwal(@Query('nidn') nidn: string) {
    return this.dosenService.getJadwalMengajar(nidn || '0401018001');
  }

  // ─── ROUTE DINAMIS ':id' HARUS DI BAWAH ───
  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.dosenService.findOne(id);
  }

  @Patch(':id')
  async update(
    @Param('id') id: string,
    @Body() updateDosenDto: UpdateDosenDto,
  ) {
    return this.dosenService.update(id, updateDosenDto);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    return this.dosenService.remove(id);
  }
}
