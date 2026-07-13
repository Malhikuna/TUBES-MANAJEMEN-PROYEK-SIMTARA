import { Test, TestingModule } from '@nestjs/testing';
import { TahunAkademikController } from './tahun-akademik.controller';
import { TahunAkademikService } from './tahun-akademik.service';

describe('TahunAkademikController', () => {
  let controller: TahunAkademikController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TahunAkademikController],
      providers: [TahunAkademikService],
    }).compile();

    controller = module.get<TahunAkademikController>(TahunAkademikController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
