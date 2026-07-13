import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { FakultasService } from './fakultas.service';
import { CreateFakultasDto } from './dto/create-fakultas.dto';
import { UpdateFakultasDto } from './dto/update-fakultas.dto';

@Controller('api/v1/fakultas')
export class FakultasController {
  constructor(private readonly fakultasService: FakultasService) {}

  @Post()
  create(@Body() createFakultasDto: CreateFakultasDto) {
    return this.fakultasService.create(createFakultasDto);
  }

  @Get()
  findAll() {
    return this.fakultasService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.fakultasService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateFakultasDto: UpdateFakultasDto,
  ) {
    return this.fakultasService.update(id, updateFakultasDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.fakultasService.remove(id);
  }
}
