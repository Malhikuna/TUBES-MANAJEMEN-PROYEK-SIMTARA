import { PartialType } from '@nestjs/mapped-types';
import { CreateTahunAkademikDto } from './create-tahun-akademik.dto';

export class UpdateTahunAkademikDto extends PartialType(CreateTahunAkademikDto) {}
