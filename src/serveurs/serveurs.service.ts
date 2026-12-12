import {Injectable, NotFoundException} from '@nestjs/common';
import {Serveur} from "./entities/entities.js";
import {CreateServeurDto} from "./dto/create-serveurs.dto.js"
import {UpdateServeurDto} from "./dto/update-serveur.dto.js";

@Injectable()
export class ServeursService {

    async obtenirTous(): Promise<Serveur[]> {
        return await Serveur.find();
    }
    async obtenir(id: number): Promise<Serveur> {
        const serveur = await Serveur.findOneBy({id});

        if (!serveur) {
            throw new NotFoundException(`Serveur ${id} not found`);
        }

        return serveur;
    }

    async creer(createServeurDto: CreateServeurDto): Promise<Serveur> {
        const serveur = Serveur.create();

        serveur.nom = createServeurDto.nom;
        serveur.description = createServeurDto.description;
        serveur.image_url = createServeurDto.image_url ?? null;

        return await serveur.save();
    };


    async modifier(id: number, updateServeurDto: UpdateServeurDto): Promise<Serveur> {
        const serveur = await this.obtenir(id);

        if (!serveur) {
            throw new NotFoundException(`Serveur ${id} not found`);
        }

        serveur.nom = updateServeurDto.nom ?? serveur.nom;
        serveur.description = updateServeurDto.description ?? serveur.description;
        serveur.image_url = updateServeurDto.image_url ?? serveur.image_url;


        return await serveur.save();
    }

    async supprimer(id: number): Promise<void> {
        const serveur = await this.obtenir(id);

        if (!serveur) {
            throw new NotFoundException(`Serveur ${id} not found`);
        }

        await serveur.remove()
    }
}
