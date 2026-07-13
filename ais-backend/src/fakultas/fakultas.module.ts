import { Module } from '@nestjs/common';
import { FakultasService } from './fakultas.service';
import { FakultasController } from './fakultas.controller';

@Module({
  controllers: [FakultasController],
  providers: [FakultasService],
})
export class FakultasModule {}
