import { Controller, Get } from '@nestjs/common';
import { ServeursService } from './serveurs/serveurs.service.js';

@Controller()
export class AppController {
  constructor(private readonly serveursService: ServeursService) {}

  @Get()
  async finfAll(){
    return this.serveursService.obtenirTous();
  }

}
