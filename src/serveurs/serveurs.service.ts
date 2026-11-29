import { Injectable } from '@nestjs/common';
import {Serveur} from "./entities/entities.js";
import {CreateServeurDto} from "./dto/create-serveurs.dto.js"
import {UpdateServeurDto} from "./dto/update-serveur.dto.js";

@Injectable()
export class ServeursService {
    private timestamp = new Date().toJSON();
    private serveurs: Serveur[] = [
        {
            id: 1,
            nom: 'LAN Party (NestJS API)',
            description: 'Organiser le LAN Party',
            image_url: 'https://i.imgur.com/Y5nZ4Qe.jpg',
            date_creation: this.timestamp,
            date_modification: this.timestamp,
        },
        {
            id: 2,
            nom: 'Discreddit (NestJS API)',
            description: 'Projet de session',
            image_url: 'https://i.imgur.com/Y5nZ4Qe.jpg',
            date_creation: this.timestamp,
            date_modification: this.timestamp,
        },
    ];

    obtenirTous() : Serveur[]{
        return this.serveurs
    }
    obtenir(id: number) {
        const serveur = this.serveurs.find((serveur: Serveur) => {
           return serveur.id === id
        });

        return serveur;
    }
    creer(createServeurDto: CreateServeurDto) {
        const maxId = this.serveurs.reduce((max, serveur) => {
            return Math.max(max, serveur.id);
        }, 0);

        const serveur: Serveur = {
            id: maxId + 1,
            nom: createServeurDto.nom,
            description: createServeurDto.description,
            image_url: createServeurDto.image_url,
            date_creation: new Date().toJSON(),
            date_modification: new Date().toJSON(),
        };

        this.serveurs.push(serveur);
        return serveur;
    }
    modifier(id: number, updateServeurDto: UpdateServeurDto) {
        const serveurIndex = this.serveurs.findIndex((serveur: Serveur) => {
            return serveur.id === id;
        });

        const serveur: Serveur = this.serveurs[serveurIndex];
        if (serveur) {
            serveur.nom = updateServeurDto.nom || serveur.nom;
            serveur.description = updateServeurDto.description || serveur.description;
            serveur.image_url = updateServeurDto.image_url || serveur.image_url;
            serveur.date_modification = new Date().toJSON();
            this.serveurs.splice(serveurIndex, 1, serveur);
        }

        return serveur;
    }
    supprimer(id: number) {
        const serveurIndex = this.serveurs.findIndex((serveur: Serveur) => {
            return serveur.id === id;
        });
        if (serveurIndex !== -1) {
            this.serveurs.splice(serveurIndex, 1);
        }
    }
}
