import { Controller, Get } from '@nestjs/common';
import { TugasAkhirService } from './tugas-akhir.service';

@Controller('api/v1/tugas-akhir')
export class TugasAkhirController {
  constructor(private readonly tugasAkhirService: TugasAkhirService) {}

  @Get()
  async findAll() {
    return this.tugasAkhirService.findAll();
  }
}
