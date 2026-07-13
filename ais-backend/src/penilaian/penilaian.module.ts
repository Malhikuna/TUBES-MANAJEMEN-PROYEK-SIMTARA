import { Module } from '@nestjs/common';
import { PenilaianService } from './penilaian.service';
import { PenilaianController } from './penilaian.controller';

@Module({
  providers: [PenilaianService],
  controllers: [PenilaianController]
})
export class PenilaianModule {}
