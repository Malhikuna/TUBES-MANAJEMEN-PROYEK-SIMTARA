// src/penilaian/dto/input-nilai.dto.ts
import {
  IsNumber,
  IsOptional,
  IsString,
  Min,
  Max,
  IsArray,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';

export class NilaiMahasiswaDto {
  @IsString()
  krsItemId!: string;

  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(100)
  nilaiTugas?: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(100)
  nilaiUts?: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(100)
  nilaiUas?: number;
}

export class InputNilaiDto {
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => NilaiMahasiswaDto)
  mahasiswa!: NilaiMahasiswaDto[];
}
