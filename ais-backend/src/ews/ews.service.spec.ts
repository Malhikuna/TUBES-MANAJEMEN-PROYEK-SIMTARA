import { Test, TestingModule } from '@nestjs/testing';
import { EwsService } from './ews.service';

describe('EwsService', () => {
  let service: EwsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [EwsService],
    }).compile();

    service = module.get<EwsService>(EwsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
