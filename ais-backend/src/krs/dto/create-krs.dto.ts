import { IsUUID, IsArray, IsNotEmpty } from 'class-validator';

export class CreateKrsDto {
  @IsUUID()
  @IsNotEmpty()
  mahasiswaId!: string;

  @IsUUID()
  @IsNotEmpty()
  tahunAkademikId!: string;

  @IsArray()
  @IsUUID(undefined, { each: true })
  @IsNotEmpty()
  kelasKuliahIds!: string[];
}
