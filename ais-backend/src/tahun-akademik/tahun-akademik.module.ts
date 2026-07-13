import { Module } from '@nestjs/common';
import { TahunAkademikService } from './tahun-akademik.service';
import { TahunAkademikController } from './tahun-akademik.controller';

@Module({
  controllers: [TahunAkademikController],
  providers: [TahunAkademikService],
})
export class TahunAkademikModule {}
