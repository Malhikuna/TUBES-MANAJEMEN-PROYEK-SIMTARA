import { IsString } from 'class-validator';

export class ScanQrDto {
  @IsString()
  pertemuanKelasId!: string;

  @IsString()
  mahasiswaId!: string;
}
