import { Injectable, NotFoundException } from '@nestjs/common';
import { Message } from './entities/message.entity.js';
import { Canal } from '../canaux/entities/canaux.entity.js';
import { CreateMessageDto } from './dto/create-message.dto.js';
import { UpdateMessageDto } from './dto/update-message.dto.js';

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

  async creer(createMessageDto: CreateMessageDto): Promise<Message> {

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
    message.auteur = createMessageDto.auteur;
    message.contenu = createMessageDto.contenu;
    message.image_url = createMessageDto.image_url ?? null;

    return await message.save();
  }

  async modifier(
      id: number,
      updateMessageDto: UpdateMessageDto
  ): Promise<Message> {

    const message = await this.obtenir(id);

    message.contenu =
        updateMessageDto.contenu ?? message.contenu;

    if (updateMessageDto.image_url !== undefined) {
      message.image_url = updateMessageDto.image_url;
    }

    return await message.save();
  }

  async supprimer(id: number): Promise<void> {
    const message = await this.obtenir(id);

    await message.remove();
  }
}
