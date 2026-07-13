import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { FakultasModule } from './fakultas/fakultas.module';
import { ProgramStudiModule } from './program-studi/program-studi.module';
import { DosenModule } from './dosen/dosen.module';
import { MahasiswaModule } from './mahasiswa/mahasiswa.module';
import { MataKuliahModule } from './mata-kuliah/mata-kuliah.module';
import { TahunAkademikModule } from './tahun-akademik/tahun-akademik.module';
import { KelasKuliahModule } from './kelas-kuliah/kelas-kuliah.module';
import { KrsModule } from './krs/krs.module';
import { PresensiModule } from './presensi/presensi.module';
import { PenilaianModule } from './penilaian/penilaian.module';
import { EwsModule } from './ews/ews.module';
import { DashboardModule } from './dashboard/dashboard.module';
import { PddiktiModule } from './pddikti/pddikti.module';
import { AuthModule } from './auth/auth.module';
import { TugasAkhirModule } from './tugas-akhir/tugas-akhir.module';

@Module({
  imports: [
    PrismaModule,
    FakultasModule,
    ProgramStudiModule,
    DosenModule,
    MahasiswaModule,
    MataKuliahModule,
    TahunAkademikModule,
    KelasKuliahModule,
    KrsModule,
    PresensiModule,
    PenilaianModule,
    EwsModule,
    DashboardModule,
    PddiktiModule,
    AuthModule,
    TugasAkhirModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
