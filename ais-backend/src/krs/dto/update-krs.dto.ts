import { IsEnum, IsOptional, IsString } from 'class-validator';
import { StatusKRS } from '@prisma/client';

export class UpdateKrsDto {
  @IsEnum(StatusKRS)
  @IsOptional()
  status?: StatusKRS;

  @IsString()
  @IsOptional()
  catatanDosen?: string;
}
