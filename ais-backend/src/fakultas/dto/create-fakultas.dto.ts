import { IsString, IsNotEmpty } from 'class-validator';

export class CreateFakultasDto {
  @IsString()
  @IsNotEmpty()
  kode!: string;

  @IsString()
  @IsNotEmpty()
  nama!: string;
}
