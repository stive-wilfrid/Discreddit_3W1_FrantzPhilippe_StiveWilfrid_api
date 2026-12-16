import {Body, Controller, Delete, Get, NotFoundException, Param, Patch, Post} from '@nestjs/common';
import {ServeursService} from "./serveurs.service.js";
import {CreateServeurDto} from "./dto/create-serveurs.dto.js";
import {UpdateServeurDto} from "./dto/update-serveur.dto.js";
import {
  ApiCreatedResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
} from '@nestjs/swagger';
import { Serveur } from './entities/entities.js';

@Controller('serveurs')
export class ServeursController {

    constructor(private serveursService: ServeursService) {

    }
    @ApiOkResponse({
      type: Serveur,
    })
    @ApiNotFoundResponse({
      description: "Le serveur demandé n'existe pas",
    })
    @Get(':id')
    async findOne(@Param('id') id: string) {
      const serveur= this.serveursService.obtenir(+id);

      if(!serveur) throw new NotFoundException();

      return serveur;
    }
   @ApiOkResponse({
       type: [Serveur],
    })
    @Get()
    async findfAll(){
        return this.serveursService.obtenirTous();
    }
    @ApiCreatedResponse({
      type: Serveur
    })
    @Post()
    create(@Body() createServeurDto: CreateServeurDto){
        return this.serveursService.creer(createServeurDto);
    }
    @ApiOkResponse({
      type: Serveur,
    })
    @Patch(':id')
    update(@Param('id') id: number, @Body() updateServeurDto: UpdateServeurDto){
        const serveur = this.serveursService.obtenir(+id);

        if(!serveur) throw new NotFoundException('No such serveur');

        return this.serveursService.modifier(+id, updateServeurDto);
    }
   @ApiOkResponse()
    @Delete(':id')
    remove(@Param('id') id: number){
        const serveur = this.serveursService.obtenir(+id);

        if(!serveur) throw new NotFoundException('No such serveur');

        return this.serveursService.supprimer(+id);
    }
}
