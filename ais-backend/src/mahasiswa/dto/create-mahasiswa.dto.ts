import {
  IsString,
  IsInt,
  IsNotEmpty,
  MaxLength,
  IsOptional,
  IsUUID,
} from 'class-validator';

export class CreateMahasiswaDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(20)
  nim!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  namaLengkap!: string;

  @IsInt()
  @IsNotEmpty()
  angkatan!: number;

  @IsUUID()
  @IsNotEmpty()
  prodiId!: string;

  @IsUUID()
  @IsOptional()
  dosenWaliId?: string;
}
