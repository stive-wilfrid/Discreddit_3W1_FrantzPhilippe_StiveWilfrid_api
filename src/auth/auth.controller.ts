import {
    Body,
    Controller,
    Post,
    HttpCode
} from '@nestjs/common';

import {
    ApiTags,
    ApiOkResponse,
    ApiUnauthorizedResponse
} from '@nestjs/swagger';

import { AuthService } from './auth.service.js';
import { RequeteConnexionDto } from './dto/requete-connexion.dto.js';

@ApiTags('auth')
@Controller('auth')
export class AuthController {

    constructor(private authService: AuthService) {}

    @ApiOkResponse({
        description: 'Connexion reussie'
    })
    @ApiUnauthorizedResponse({
        description: 'Identifiants incorrects'
    })
    @HttpCode(200)
    @Post()
    async connexion(@Body() requeteConnexionDto: RequeteConnexionDto) {
        return this.authService.connexion(requeteConnexionDto);
    }
}
