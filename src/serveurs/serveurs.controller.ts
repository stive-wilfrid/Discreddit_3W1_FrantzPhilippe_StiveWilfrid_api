import {Body, Controller, Delete, Get, NotFoundException, Param, Patch, Post} from '@nestjs/common';
import {ServeursService} from "./serveurs.service.js";
import {CreateServeurDto} from "./dto/create-serveurs.dto.js";
import {UpdateServeurDto} from "./dto/update-serveur.dto.js";

@Controller('serveurs')
export class ServeursController {

    constructor(private serveursService: ServeursService) {

    }

    @Get()
    finfAll(){
        return this.serveursService.obtenirTous();
    }

    @Get(':id')
    findOne(@Param('id') id: number){
       const serveur = this.serveursService.obtenir(+id);

       if(!serveur) throw new NotFoundException('No such serveur');

       return serveur;
    }

    @Post()
    creat(@Body() createServeurDto: CreateServeurDto){
        return this.serveursService.creer(createServeurDto);
    }

    @Patch(':id')
    update(@Param('id') id: number, @Body() updateServeurDto: UpdateServeurDto){
        const serveur = this.serveursService.obtenir(+id);

        if(!serveur) throw new NotFoundException('No such serveur');

        return this.serveursService.modifier(+id, updateServeurDto);
    }

    @Delete(':id')
    remove(@Param('id') id: number){
        const serveur = this.serveursService.obtenir(+id);

        if(!serveur) throw new NotFoundException('No such serveur');

        return this.serveursService.supprimer(+id);
    }
}
