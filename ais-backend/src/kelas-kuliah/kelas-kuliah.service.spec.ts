import { Test, TestingModule } from '@nestjs/testing';
import { KelasKuliahService } from './kelas-kuliah.service';

describe('KelasKuliahService', () => {
  let service: KelasKuliahService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [KelasKuliahService],
    }).compile();

    service = module.get<KelasKuliahService>(KelasKuliahService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
