import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { TahunAkademikService } from './tahun-akademik.service';
import { CreateTahunAkademikDto } from './dto/create-tahun-akademik.dto';
import { UpdateTahunAkademikDto } from './dto/update-tahun-akademik.dto';

@Controller('api/v1/tahun-akademik')
export class TahunAkademikController {
  constructor(private readonly tahunAkademikService: TahunAkademikService) {}

  @Post()
  async create(@Body() createTahunAkademikDto: CreateTahunAkademikDto) {
    return this.tahunAkademikService.create(createTahunAkademikDto);
  }

  @Get()
  async findAll() {
    return this.tahunAkademikService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.tahunAkademikService.findOne(id);
  }

  @Patch(':id')
  async update(
    @Param('id') id: string,
    @Body() updateTahunAkademikDto: UpdateTahunAkademikDto,
  ) {
    return this.tahunAkademikService.update(id, updateTahunAkademikDto);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    return this.tahunAkademikService.remove(id);
  }
}
