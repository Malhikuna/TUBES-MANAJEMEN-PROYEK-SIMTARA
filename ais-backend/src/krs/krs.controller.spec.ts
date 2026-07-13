import { Test, TestingModule } from '@nestjs/testing';
import { KrsController } from './krs.controller';
import { KrsService } from './krs.service';

describe('KrsController', () => {
  let controller: KrsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [KrsController],
      providers: [KrsService],
    }).compile();

    controller = module.get<KrsController>(KrsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
