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

import { MessagesService } from './messages.service.js';
import { CreateMessageDto } from './dto/create-message.dto.js';
import { UpdateMessageDto } from './dto/update-message.dto.js';
import { Message } from './entities/message.entity.js';
import { UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ApiBearerAuth } from '@nestjs/swagger';
import { Req } from '@nestjs/common';
import type { Request } from 'express';

import { Utilisateur } from '../utilisateurs/entities/utilisateur.entity.js';

@ApiTags('messages')
@ApiBearerAuth()
@Controller('messages')
@UseGuards(AuthGuard('jwt'))
export class MessagesController {

  constructor(private messagesService: MessagesService) {}

  @ApiOkResponse({
    type: [Message]
  })
  @Get()
  findAll() {
    return this.messagesService.obtenirTous();
  }

  @ApiOkResponse({
    type: [Message]
  })
  @Get('canal/:canalId')
  findByCanal(
      @Param('canalId', ParseIntPipe) canalId: number
  ) {
    return this.messagesService.obtenirParCanal(canalId);
  }

  @ApiOkResponse({
    type: Message
  })
  @ApiNotFoundResponse({
    description: "Le message demandé n'existe pas"
  })
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.messagesService.obtenir(id);
  }

  @ApiCreatedResponse({
    type: Message
  })
  @ApiNotFoundResponse({
    description: "Le canal demandé n'existe pas"
  })
  @Post()
  create(
      @Body() createMessageDto: CreateMessageDto,
      @Req() request: Request
  ) {
    const user = request.user as Utilisateur;

    return this.messagesService.creer(
        createMessageDto,
        user
    );
  }

  @ApiOkResponse({
    type: Message
  })
  @ApiNotFoundResponse({
    description: "Le message demander n'existe pas"
  })
  @Patch(':id')
  update(
      @Param('id', ParseIntPipe) id: number,
      @Body() updateMessageDto: UpdateMessageDto,
      @Req() request: Request
  ) {
    const user = request.user as Utilisateur;

    return this.messagesService.modifier(
        id,
        updateMessageDto,
        user
    );
  }

  @ApiOkResponse()
  @ApiNotFoundResponse({
    description: "Le message demandé n'existe pas"
  })
  @Delete(':id')
  remove(
      @Param('id', ParseIntPipe) id: number,
      @Req() request: Request
  ) {
    const user = request.user as Utilisateur;

    return this.messagesService.supprimer(id, user);
  }
}
