import { Injectable, NotFoundException } from '@nestjs/common';
import { Canal } from './entities/canaux.entity.js';
import { Serveur } from '../serveurs/entities/entities.js';
import { CreateCanauxDto } from './dto/create-canaux.dto.js';
import { UpdateCanauxDto } from './dto/update-canaux.dto.js';

@Injectable()
export class CanauxService {

  async obtenirTous(): Promise<Canal[]> {
    return await Canal.find();
  }

  async obtenir(id: number): Promise<Canal> {
    const canal = await Canal.findOneBy({ id });

    if (!canal) {
      throw new NotFoundException(`Canal ${id} not found`);
    }

    return canal;
  }

  async obtenirParServeur(serveurId: number): Promise<Canal[]> {
    return await Canal.findBy({
      serveur_id: serveurId
    });
  }

  async creer(createCanauxDto: CreateCanauxDto): Promise<Canal> {

    const serveur = await Serveur.findOneBy({
      id: createCanauxDto.serveur_id
    });

    if (!serveur) {
      throw new NotFoundException(
          `Serveur ${createCanauxDto.serveur_id} not found`
      );
    }

    const canal = Canal.create();

    canal.serveur_id = createCanauxDto.serveur_id;
    canal.nom = createCanauxDto.nom;
    canal.description = createCanauxDto.description;
    canal.est_actif = createCanauxDto.est_actif ?? true;
    canal.image_url = createCanauxDto.image_url ?? null;

    return await canal.save();
  }

  async modifier(
      id: number,
      updateCanauxDto: UpdateCanauxDto
  ): Promise<Canal> {

    const canal = await this.obtenir(id);

    canal.nom = updateCanauxDto.nom ?? canal.nom;
    canal.description =
        updateCanauxDto.description ?? canal.description;
    canal.est_actif =
        updateCanauxDto.est_actif ?? canal.est_actif;

    if (updateCanauxDto.image_url !== undefined) {
      canal.image_url = updateCanauxDto.image_url;
    }

    return await canal.save();
  }

  async supprimer(id: number): Promise<void> {
    const canal = await this.obtenir(id);

    await canal.remove();
  }
}
