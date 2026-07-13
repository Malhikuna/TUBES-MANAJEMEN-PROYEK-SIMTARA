import { IsString, IsNotEmpty, IsUUID } from 'class-validator';

export class CreateProgramStudiDto {
  @IsString()
  @IsNotEmpty()
  kode!: string;

  @IsString()
  @IsNotEmpty()
  nama!: string;

  @IsString()
  @IsNotEmpty()
  jenjang!: string;
  @IsUUID()
  @IsNotEmpty()
  fakultasId!: string;
}
