import {
    Injectable,
    ConflictException,
    BadRequestException
} from '@nestjs/common';

import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

import { Utilisateur } from './entities/utilisateur.entity.js';
import { CreateUtilisateurDto } from './dto/create-utilisateur.dto.js';
import {Role} from "./entities/role.enum.js";

@Injectable()
export class UtilisateursService {

    constructor(private jwtService: JwtService) {}

    async creer(createUtilisateurDto: CreateUtilisateurDto) {

        const pseudo = createUtilisateurDto.pseudo.toLowerCase();

        const existant = await Utilisateur.findOneBy({
            pseudo: pseudo
        });

        if (existant) {
            throw new ConflictException(
                'Ce pseudo est deja utilise'
            );
        }

        if (Buffer.byteLength(createUtilisateurDto.mot_de_passe, 'utf8') > 72) {
            throw new BadRequestException(
                'Mot de passe trop long'
            );
        }

        const utilisateur = Utilisateur.create();

        utilisateur.pseudo = pseudo;

        utilisateur.mot_de_passe = await bcrypt.hash(
            createUtilisateurDto.mot_de_passe,
            10
        );

        utilisateur.role = Role.Utilisateur;

        try {
            await utilisateur.save();
        } catch (error) {
            if ((error as { code?: string }).code === '23505') {
                throw new ConflictException(
                    'Ce pseudo est deja utilise'
                );
            }

            throw error;
        }

        const access_token = this.jwtService.sign({
            sub: utilisateur.id,
            pseudo: utilisateur.pseudo,
            role: utilisateur.role,
        });

        return { access_token };
    }
}
