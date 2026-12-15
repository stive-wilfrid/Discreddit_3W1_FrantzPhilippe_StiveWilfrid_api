import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

import {
    IsNotEmpty,
    IsOptional,
    IsString,
    IsInt,
    IsPositive
} from 'class-validator';

import { i18nValidationMessage } from 'nestjs-i18n';

export class CreateMessageDto {

    @ApiProperty({
        description: "L'identifiant du canal",
        example: 1
    })
    @IsInt()
    @IsPositive()
    canal_id: number;

    @ApiProperty({
        description: "L'auteur du message",
        example: 'Frantz'
    })
    @IsString()
    @IsNotEmpty({
        message: i18nValidationMessage('validation.NOT_EMPTY')
    })
    auteur: string;

    @ApiProperty({
        description: 'Le contenu du message',
        example: 'Bonjour tout le monde !'
    })
    @IsString()
    @IsNotEmpty({
        message: i18nValidationMessage('validation.NOT_EMPTY')
    })
    contenu: string;

    @ApiPropertyOptional({
        description: "L'URL de l'image du message",
        nullable: true
    })
    @IsOptional()
    @IsString()
    image_url?: string | null;
}
