import { Test, TestingModule } from '@nestjs/testing';
import { CanauxService } from './canaux.service.js';

describe('CanauxService', () => {
  let service: CanauxService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CanauxService],
    }).compile();

    service = module.get<CanauxService>(CanauxService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
