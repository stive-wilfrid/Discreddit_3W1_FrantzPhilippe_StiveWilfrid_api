import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  ParseIntPipe
} from '@nestjs/common';

import {
  ApiCreatedResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiTags
} from '@nestjs/swagger';

import { CanauxService } from './canaux.service.js';
import { CreateCanauxDto } from './dto/create-canaux.dto.js';
import { UpdateCanauxDto } from './dto/update-canaux.dto.js';
import { Canal } from './entities/canaux.entity.js';
import { UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ApiBearerAuth } from '@nestjs/swagger';

@ApiTags('canaux')
@ApiBearerAuth()
@Controller('canaux')
@UseGuards(AuthGuard('jwt'))
export class CanauxController {

  constructor(private canauxService: CanauxService) {}

  @ApiOkResponse({
    type: [Canal]
  })
  @Get()
  findAll() {
    return this.canauxService.obtenirTous();
  }

  @ApiOkResponse({
    type: [Canal]
  })
  @Get('serveur/:serveurId')
  findByServeur(
      @Param('serveurId', ParseIntPipe) serveurId: number
  ) {
    return this.canauxService.obtenirParServeur(serveurId);
  }

  @ApiOkResponse({
    type: Canal
  })
  @ApiNotFoundResponse({
    description: "Le canal demandé n'existe pas"
  })
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.canauxService.obtenir(id);
  }

  @ApiCreatedResponse({
    type: Canal
  })
  @ApiNotFoundResponse({
    description: "Le serveur demandé n'existe pas"
  })
  @Post()
  create(@Body() createCanauxDto: CreateCanauxDto) {
    return this.canauxService.creer(createCanauxDto);
  }

  @ApiOkResponse({
    type: Canal
  })
  @ApiNotFoundResponse({
    description: "Le canal demandé n'existe pas"
  })
  @Patch(':id')
  update(
      @Param('id', ParseIntPipe) id: number,
      @Body() updateCanauxDto: UpdateCanauxDto
  ) {
    return this.canauxService.modifier(id, updateCanauxDto);
  }

  @ApiOkResponse()
  @ApiNotFoundResponse({
    description: "Le canal demandé n'existe pas"
  })
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.canauxService.supprimer(id);
  }
}
