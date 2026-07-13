import {
  IsString,
  IsNotEmpty,
  IsBoolean,
  IsOptional,
  MaxLength,
} from 'class-validator';

export class CreateTahunAkademikDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(10)
  kode!: string; // Contoh: "20261" (Tahun 2026, Semester Ganjil/1)

  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  nama!: string; // Contoh: "Ganjil 2026/2027"

  @IsBoolean()
  @IsOptional()
  statusAktif?: boolean;
}
