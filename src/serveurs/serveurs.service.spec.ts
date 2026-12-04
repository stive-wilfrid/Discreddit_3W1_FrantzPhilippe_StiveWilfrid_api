import { Test, TestingModule } from '@nestjs/testing';
import { ServeursService } from './serveurs.service.js';

describe('ServeursService', () => {
  let service: ServeursService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ServeursService],
    }).compile();

    service = module.get<ServeursService>(ServeursService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
