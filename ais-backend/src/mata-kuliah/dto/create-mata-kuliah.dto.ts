// src/mata-kuliah/dto/create-mata-kuliah.dto.ts
import {
  IsString,
  IsInt,
  IsNotEmpty,
  MaxLength,
  IsUUID,
  IsOptional,
  IsArray,
} from 'class-validator';

export class CreateMataKuliahDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(20)
  kode!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  nama!: string;

  @IsInt()
  @IsNotEmpty()
  sks!: number;

  @IsInt()
  @IsNotEmpty()
  semester!: number;

  @IsUUID()
  @IsNotEmpty()
  prodiId!: string;

  @IsArray()
  @IsUUID(undefined, { each: true })
  @IsOptional()
  syaratMataKuliahIds?: string[];
}
