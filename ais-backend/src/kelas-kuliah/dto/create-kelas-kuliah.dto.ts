import {
  IsString,
  IsInt,
  IsNotEmpty,
  MaxLength,
  IsUUID,
} from 'class-validator';

export class CreateKelasKuliahDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(10)
  namaKelas!: string; // Contoh: "A", "B", "Reguler"

  @IsInt()
  @IsNotEmpty()
  kuota!: number;

  @IsString()
  @IsNotEmpty()
  @MaxLength(15)
  hari!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(5)
  jamMulai!: string; // Format "HH:mm"

  @IsString()
  @IsNotEmpty()
  @MaxLength(5)
  jamSelesai!: string; // Format "HH:mm"

  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  ruangan!: string;

  @IsUUID()
  @IsNotEmpty()
  mataKuliahId!: string;

  @IsUUID()
  @IsNotEmpty()
  dosenId!: string;

  @IsUUID()
  @IsNotEmpty()
  tahunAkademikId!: string;
}
