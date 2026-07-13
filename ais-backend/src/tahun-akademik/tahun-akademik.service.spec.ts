import { Test, TestingModule } from '@nestjs/testing';
import { TahunAkademikService } from './tahun-akademik.service';

describe('TahunAkademikService', () => {
  let service: TahunAkademikService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [TahunAkademikService],
    }).compile();

    service = module.get<TahunAkademikService>(TahunAkademikService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
