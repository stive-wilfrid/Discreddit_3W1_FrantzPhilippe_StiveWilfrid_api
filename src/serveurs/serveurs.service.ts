import { Injectable } from '@nestjs/common';
import {Serveur} from "./entities/entities.js";
import {CreateServeurDto} from "./dto/create-serveurs.dto.js"
import {UpdateServeurDto} from "./dto/update-serveur.dto.js";

@Injectable()
export class ServeursService {

    obtenirTous(){
        return 'Cette action retourne tous les serveurs '
    }
    obtenir(id: number) {
        return `Cette action retourne un serveur avec id #${id}`;
    }
    creer(createServeurDto: CreateServeurDto) {
       return 'Cette action crée un nouveau serveur';
    }
    modifier(id: number, updateServeurDto: UpdateServeurDto) {
        return `Cette action modifie le serveur avec id #${id}`;
    }
    supprimer(id: number) {
      return `Cette action supprime le projet avec id #${id}`;

    }
}
