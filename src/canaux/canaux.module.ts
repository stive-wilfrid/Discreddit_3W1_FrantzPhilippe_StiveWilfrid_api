import { Module } from '@nestjs/common';
import { CanauxService } from './canaux.service.js';
import { CanauxController } from './canaux.controller.js';

@Module({
  controllers: [CanauxController],
  providers: [CanauxService],
})
export class CanauxModule {}
