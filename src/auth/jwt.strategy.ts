import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';

import { Utilisateur } from '../utilisateurs/entities/utilisateur.entity.js';
import { JwtPayloadDto } from './dto/jwt-payload.dto.js';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {

    constructor() {
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            ignoreExpiration: false,
            secretOrKey: process.env.JWT_SECRET!,
        });
    }

    async validate(payload: JwtPayloadDto): Promise<Utilisateur> {

        const utilisateur = await Utilisateur.findOne({
            where: {
                id: payload.sub
            }
        });

        if (!utilisateur) {
            throw new UnauthorizedException();
        }

        return utilisateur;
    }
}
