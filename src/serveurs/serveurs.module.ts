import { Module } from '@nestjs/common';
import { ServeursController } from './serveurs.controller.js';
import { ServeursService } from './serveurs.service.js';

@Module({
  controllers: [ServeursController],
  providers: [ServeursService]
})
export class ServeursModule {}
