import { Test, TestingModule } from '@nestjs/testing';
import { EwsController } from './ews.controller';

describe('EwsController', () => {
  let controller: EwsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [EwsController],
    }).compile();

    controller = module.get<EwsController>(EwsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
