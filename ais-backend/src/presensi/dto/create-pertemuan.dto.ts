import { IsString, IsInt, IsDateString, IsEnum } from 'class-validator';
import { MetodeKuliah } from '@prisma/client';

export class CreatePertemuanDto {
  @IsString()
  kelasKuliahId!: string;

  @IsInt()
  pertemuanKe!: number;

  @IsDateString()
  tanggal!: string;

  @IsString()
  materi!: string;

  @IsEnum(MetodeKuliah)
  metode!: MetodeKuliah;
}
