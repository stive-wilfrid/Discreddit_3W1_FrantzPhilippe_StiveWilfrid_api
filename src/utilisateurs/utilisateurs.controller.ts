import {
  Body,
  Controller,
  Post
} from '@nestjs/common';

import {
  ApiTags,
  ApiCreatedResponse,
  ApiConflictResponse
} from '@nestjs/swagger';

import { UtilisateursService } from './utilisateurs.service.js';
import { CreateUtilisateurDto } from './dto/create-utilisateur.dto.js';

@ApiTags('utilisateurs')
@Controller('utilisateurs')
export class UtilisateursController {

  constructor(
      private utilisateursService: UtilisateursService
  ) {}

  @ApiCreatedResponse({
    description: 'Utilisateur cree avec succes'
  })
  @ApiConflictResponse({
    description: 'Pseudo deja utilise'
  })
  @Post()
  creer(@Body() createUtilisateurDto: CreateUtilisateurDto) {
    return this.utilisateursService.creer(createUtilisateurDto);
  }
}
