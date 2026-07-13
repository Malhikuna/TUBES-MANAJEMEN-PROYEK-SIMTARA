import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { KelasKuliahService } from './kelas-kuliah.service';
import { CreateKelasKuliahDto } from './dto/create-kelas-kuliah.dto';
import { UpdateKelasKuliahDto } from './dto/update-kelas-kuliah.dto';

@Controller('api/v1/kelas-kuliah')
export class KelasKuliahController {
  constructor(private readonly kelasKuliahService: KelasKuliahService) {}

  @Post()
  async create(@Body() createKelasKuliahDto: CreateKelasKuliahDto) {
    return this.kelasKuliahService.create(createKelasKuliahDto);
  }

  @Get()
  async findAll() {
    return this.kelasKuliahService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.kelasKuliahService.findOne(id);
  }

  @Patch(':id')
  async update(
    @Param('id') id: string,
    @Body() updateKelasKuliahDto: UpdateKelasKuliahDto,
  ) {
    return this.kelasKuliahService.update(id, updateKelasKuliahDto);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    return this.kelasKuliahService.remove(id);
  }
}
