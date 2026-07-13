import { IsString, IsNotEmpty, IsUUID, Length } from 'class-validator';

export class CreateDosenDto {
  @IsString()
  @IsNotEmpty()
  @Length(10, 20)
  nidn!: string;

  @IsString()
  @IsNotEmpty()
  namaLengkap!: string;

  @IsUUID()
  @IsNotEmpty()
  prodiId!: string;
}
