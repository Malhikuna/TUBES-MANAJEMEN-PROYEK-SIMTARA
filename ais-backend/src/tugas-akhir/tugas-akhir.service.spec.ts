import { Test, TestingModule } from '@nestjs/testing';
import { TugasAkhirService } from './tugas-akhir.service';

describe('TugasAkhirService', () => {
  let service: TugasAkhirService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [TugasAkhirService],
    }).compile();

    service = module.get<TugasAkhirService>(TugasAkhirService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
