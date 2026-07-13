import { Controller, Get, Post, Body, Param, Delete } from '@nestjs/common';
import { PresensiService } from './presensi.service';
import { CreatePertemuanDto } from './dto/create-pertemuan.dto';
import { ScanQrDto } from './dto/scan-qr.dto';

@Controller('api/v1/presensi')
export class PresensiController {
  constructor(private readonly presensiService: PresensiService) {}

  // POST: /api/v1/presensi/pertemuan
  @Post('pertemuan')
  async createPertemuan(@Body() dto: CreatePertemuanDto) {
    return this.presensiService.createPertemuan(dto);
  }

  // GET: /api/v1/presensi/pertemuan/:id/qr
  @Get('pertemuan/:id/qr')
  async getQrCode(@Param('id') id: string) {
    return this.presensiService.generateQrCode(id);
  }

  // POST: /api/v1/presensi/scan
  @Post('scan')
  async scanQrAbsen(@Body() dto: ScanQrDto) {
    return this.presensiService.scanQrAbsen(dto);
  }

  // GET: /api/v1/presensi/pertemuan/:id/daftar-hadir
  @Get('pertemuan/:id/daftar-hadir')
  async getDaftarHadir(@Param('id') id: string) {
    return this.presensiService.getDaftarHadir(id);
  }

  @Get('sesi/:id')
  async getSesi(@Param('id') id: string) {
    return this.presensiService.getDetailSesi(id);
  }

  @Get('sesi/:id/log')
  async getLog(@Param('id') id: string) {
    return this.presensiService.getLiveLog(id);
  }

  @Get('sesi/:id/qr-token')
  async getQrToken(@Param('id') id: string) {
    return { token: await this.presensiService.generateDynamicQrToken(id) };
  }

  @Get('mahasiswa/:mahasiswaId/riwayat')
  async getRiwayatMahasiswa(@Param('mahasiswaId') mahasiswaId: string) {
    return this.presensiService.getRiwayatMahasiswa(mahasiswaId);
  }

  // DELETE: /api/v1/presensi/sesi/:id
  @Delete('sesi/:id')
  async deleteSesi(@Param('id') id: string) {
    // Menghapus data pertemuanKelas juga akan otomatis menghapus (Cascade)
    // presensi mahasiswa untuk pertemuan tersebut (jika sudah diatur di Prisma)
    return this.presensiService.deletePertemuan(id); // Kita asumsikan fungsi ini ada/bisa dibuat
  }
}
