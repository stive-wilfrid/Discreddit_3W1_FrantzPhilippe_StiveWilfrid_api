import {Body, Controller, Delete, Get, NotFoundException, Param, Patch, Post} from '@nestjs/common';
import {ServeursService} from "./serveurs.service.js";
import {CreateServeurDto} from "./dto/create-serveurs.dto.js";
import {UpdateServeurDto} from "./dto/update-serveur.dto.js";
import {
    ApiCreatedResponse,
    ApiNotFoundResponse,
    ApiOkResponse, ApiTags,
} from '@nestjs/swagger';
import { Serveur } from './entities/entities.js';
import { UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ApiBearerAuth } from '@nestjs/swagger';
import { RoleGuard } from '../auth/guards/role.guard.js';
import { Role } from '../utilisateurs/entities/role.enum.js';

@ApiTags('serveurs')
@ApiBearerAuth()
@Controller('serveurs')
@UseGuards(AuthGuard('jwt'))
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
    findOne(@Param('id') id: string) {
      const serveur= this.serveursService.obtenir(+id);

      if(!serveur) throw new NotFoundException();

      return serveur;
    }

   @ApiOkResponse({
       type: [Serveur],
    })
    @Get()
    finfAll(){
        return this.serveursService.obtenirTous();
    }

    @ApiCreatedResponse({
      type: Serveur
    })
    @Post()
    @UseGuards(RoleGuard(Role.Admin))
    creat(@Body() createServeurDto: CreateServeurDto){
        return this.serveursService.creer(createServeurDto);
    }

    @ApiOkResponse({
      type: Serveur,
    })
    @Patch(':id')
    @UseGuards(RoleGuard(Role.Admin))
    update(@Param('id') id: number, @Body() updateServeurDto: UpdateServeurDto){
        const serveur = this.serveursService.obtenir(+id);

        if(!serveur) throw new NotFoundException('No such serveur');

        return this.serveursService.modifier(+id, updateServeurDto);
    }

   @ApiOkResponse()
   @Delete(':id')
   @UseGuards(RoleGuard(Role.Admin))
    remove(@Param('id') id: number){
        const serveur = this.serveursService.obtenir(+id);

        if(!serveur) throw new NotFoundException('No such serveur');

        return this.serveursService.supprimer(+id);

    }
}
