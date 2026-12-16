import {ForbiddenException, Injectable, NotFoundException} from '@nestjs/common';
import { Message } from './entities/message.entity.js';
import { Canal } from '../canaux/entities/canaux.entity.js';
import { CreateMessageDto } from './dto/create-message.dto.js';
import { UpdateMessageDto } from './dto/update-message.dto.js';
import {Utilisateur} from "../utilisateurs/entities/utilisateur.entity.js";

@Injectable()
export class MessagesService {

  async obtenirTous(): Promise<Message[]> {
    return await Message.find({
      order: {
        created_at: 'DESC'
      }
    });
  }

  async obtenir(id: number): Promise<Message> {
    const message = await Message.findOneBy({ id });

    if (!message) {
      throw new NotFoundException(`Message ${id} not found`);
    }

    return message;
  }

  async obtenirParCanal(canalId: number): Promise<Message[]> {
    return await Message.find({
      where: {
        canal_id: canalId
      },
      order: {
        created_at: 'ASC'
      }
    });
  }


  async creer(
      createMessageDto: CreateMessageDto,
      user: Utilisateur
  ): Promise<Message> {

    const canal = await Canal.findOneBy({
      id: createMessageDto.canal_id
    });

    if (!canal) {
      throw new NotFoundException(
          `Canal ${createMessageDto.canal_id} not found`
      );
    }

    const message = Message.create();

    message.canal_id = createMessageDto.canal_id;
    message.auteur = user.pseudo;
    message.auteur_id = user.id;
    message.contenu = createMessageDto.contenu;
    message.image_url = createMessageDto.image_url ?? null;

    return await message.save();
  }


  async modifier(
      id: number,
      updateMessageDto: UpdateMessageDto,
      user: Utilisateur
  ): Promise<Message> {

    const message = await this.obtenir(id);

    if (message.auteur_id !== user.id) {
      throw new ForbiddenException(
          'Vous ne pouvez modifier que vos propres messages'
      );
    }

    message.contenu = updateMessageDto.contenu ?? message.contenu;

    if (updateMessageDto.image_url !== undefined) {
      message.image_url = updateMessageDto.image_url;
    }

    return await message.save();
  }

  async supprimer(id: number, user:Utilisateur): Promise<void> {
    const message = await this.obtenir(id);

    if (message.auteur_id !== user.id) {
      throw new ForbiddenException(
          'Vous ne pouvez supprimer que vos propres messages'
      );
    }

    await message.remove();
  }
}
