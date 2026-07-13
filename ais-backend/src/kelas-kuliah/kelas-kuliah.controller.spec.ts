import { Test, TestingModule } from '@nestjs/testing';
import { KelasKuliahController } from './kelas-kuliah.controller';
import { KelasKuliahService } from './kelas-kuliah.service';

describe('KelasKuliahController', () => {
  let controller: KelasKuliahController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [KelasKuliahController],
      providers: [KelasKuliahService],
    }).compile();

    controller = module.get<KelasKuliahController>(KelasKuliahController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
