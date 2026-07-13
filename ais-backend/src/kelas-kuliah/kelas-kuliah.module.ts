import { Module } from '@nestjs/common';
import { KelasKuliahService } from './kelas-kuliah.service';
import { KelasKuliahController } from './kelas-kuliah.controller';

@Module({
  controllers: [KelasKuliahController],
  providers: [KelasKuliahService],
})
export class KelasKuliahModule {}
