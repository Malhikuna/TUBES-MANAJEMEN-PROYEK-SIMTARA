import { Test, TestingModule } from '@nestjs/testing';
import { TugasAkhirController } from './tugas-akhir.controller';

describe('TugasAkhirController', () => {
  let controller: TugasAkhirController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TugasAkhirController],
    }).compile();

    controller = module.get<TugasAkhirController>(TugasAkhirController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
