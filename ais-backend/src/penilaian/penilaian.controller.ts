import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { PenilaianService } from './penilaian.service';
import { InputNilaiDto } from './dto/input-nilai.dto';

@Controller('api/v1/penilaian')
export class PenilaianController {
  constructor(private readonly penilaianService: PenilaianService) {}

  // API untuk Dosen: Lihat mahasiswa di kelasnya
  @Get('kelas/:kelasKuliahId')
  async getPesertaKelas(@Param('kelasKuliahId') kelasKuliahId: string) {
    return this.penilaianService.getPesertaKelas(kelasKuliahId);
  }

  // API untuk Dosen: Submit nilai banyak mahasiswa sekaligus
  @Post('kelas/:kelasKuliahId')
  async inputNilai(
    @Param('kelasKuliahId') kelasKuliahId: string,
    @Body() dto: InputNilaiDto,
  ) {
    return this.penilaianService.inputNilai(kelasKuliahId, dto);
  }

  // API untuk Mahasiswa: Lihat KHS & IPS
  @Get('khs/:mahasiswaId/ta/:tahunAkademikId')
  async getKhs(
    @Param('mahasiswaId') mahasiswaId: string,
    @Param('tahunAkademikId') tahunAkademikId: string,
  ) {
    return this.penilaianService.getKhsMahasiswa(mahasiswaId, tahunAkademikId);
  }
}
