import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { ProgramStudiService } from './program-studi.service';
import { CreateProgramStudiDto } from './dto/create-program-studi.dto';
import { UpdateProgramStudiDto } from './dto/update-program-studi.dto';

@Controller('/api/v1/program-studi')
export class ProgramStudiController {
  constructor(private readonly programStudiService: ProgramStudiService) {}

  @Post()
  create(@Body() createProgramStudiDto: CreateProgramStudiDto) {
    return this.programStudiService.create(createProgramStudiDto);
  }

  @Get()
  findAll() {
    return this.programStudiService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.programStudiService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateProgramStudiDto: UpdateProgramStudiDto,
  ) {
    return this.programStudiService.update(id, updateProgramStudiDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.programStudiService.remove(id);
  }
}
