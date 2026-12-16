import { Injectable } from '@nestjs/common';
import {Serveur} from "./entities/entities.js";
import {CreateServeurDto} from "./dto/create-serveurs.dto.js"
import {UpdateServeurDto} from "./dto/update-serveur.dto.js";

@Injectable()
export class ServeursService {
    async obtenirTous(){
        return Serveur.find()
    }
    obtenir(id: number) {
        return `Cette action retourne un serveur avec id #${id}`;
    }
    async creer(createServeurDto: CreateServeurDto) {
        const serveur = Serveur.create({
            nom: createServeurDTO.nom,
            description: createServeurDto.description,
            image_url: createServeurDto.image_url,
        })
       return serveur.save();
    }
    modifier(id: number, updateServeurDto: UpdateServeurDto) {
        return `Cette action modifie le serveur avec id #${id}`;
    }
    supprimer(id: number) {
      return `Cette action supprime le projet avec id #${id}`;

    }
}
