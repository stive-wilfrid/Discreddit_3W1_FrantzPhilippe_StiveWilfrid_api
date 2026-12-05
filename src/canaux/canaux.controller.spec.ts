import { Test, TestingModule } from '@nestjs/testing';
import { CanauxController } from './canaux.controller.js';
import { CanauxService } from './canaux.service.js';

describe('CanauxController', () => {
  let controller: CanauxController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CanauxController],
      providers: [CanauxService],
    }).compile();

    controller = module.get<CanauxController>(CanauxController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
