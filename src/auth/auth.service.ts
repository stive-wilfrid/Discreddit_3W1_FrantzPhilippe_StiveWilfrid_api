import {
    Injectable,
    UnauthorizedException
} from '@nestjs/common';

import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

import { Utilisateur } from '../utilisateurs/entities/utilisateur.entity.js';
import { RequeteConnexionDto } from './dto/requete-connexion.dto.js';

@Injectable()
export class AuthService {

    constructor(private jwtService: JwtService) {}

    async connexion(requeteConnexionDto: RequeteConnexionDto) {

        const utilisateur = await Utilisateur
            .createQueryBuilder('utilisateur')
            .addSelect('utilisateur.mot_de_passe')
            .where('utilisateur.pseudo = :pseudo', {
                pseudo: requeteConnexionDto.pseudo.toLowerCase()
            })
            .getOne();

        if (!utilisateur) {
            throw new UnauthorizedException();
        }

        if (Buffer.byteLength(requeteConnexionDto.mot_de_passe, 'utf8') > 72) {
            throw new UnauthorizedException();
        }

        const passwordMatch = await bcrypt.compare(
            requeteConnexionDto.mot_de_passe,
            utilisateur.mot_de_passe
        );

        if (!passwordMatch) {
            throw new UnauthorizedException();
        }

        const access_token = this.jwtService.sign({
            sub: utilisateur.id,
            pseudo: utilisateur.pseudo,
            est_admin: utilisateur.est_admin
        });

        return { access_token };
    }
}
