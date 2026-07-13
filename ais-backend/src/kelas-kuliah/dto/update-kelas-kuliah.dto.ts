import { PartialType } from '@nestjs/mapped-types';
import { CreateKelasKuliahDto } from './create-kelas-kuliah.dto';

export class UpdateKelasKuliahDto extends PartialType(CreateKelasKuliahDto) {}
