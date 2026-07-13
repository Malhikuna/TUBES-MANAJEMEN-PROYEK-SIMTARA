import { PartialType } from '@nestjs/mapped-types';
import { CreateProgramStudiDto } from './create-program-studi.dto';

export class UpdateProgramStudiDto extends PartialType(CreateProgramStudiDto) {}
