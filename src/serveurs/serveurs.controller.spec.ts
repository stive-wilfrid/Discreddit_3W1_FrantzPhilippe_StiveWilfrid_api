import { Test, TestingModule } from '@nestjs/testing';
import { ServeursController } from './serveurs.controller.js';

describe('ServeursController', () => {
  let controller: ServeursController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ServeursController],
    }).compile();

    controller = module.get<ServeursController>(ServeursController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
