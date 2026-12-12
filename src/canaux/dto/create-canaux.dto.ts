
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString, MinLength,
    IsInt,
    IsPositive,
    IsBoolean,
} from 'class-validator';
import { i18nValidationMessage } from 'nestjs-i18n';

export class CreateCanauxDto {

    @ApiProperty({
        description: "L'identifiant du serveur",
        example: 1,
    })
    @IsInt()
    @IsPositive()
    serveur_id: number;

    @ApiProperty({
        description: 'Le nom du canal',
        example: 'General',
    })
    @IsString()
    @IsNotEmpty({ message: i18nValidationMessage('validation.NOT_EMPTY') })
    @MinLength(3)
    nom: string;

    @ApiProperty({
        description: 'La description du canal',
        example: 'Discussions generales',
    })
    @IsString()
    @IsNotEmpty({ message: i18nValidationMessage('validation.NOT_EMPTY') })
    description: string;

    @ApiPropertyOptional({
        description: "L'etat du canal",
        example: true,
        default: true,
    })
    @IsOptional()
    @IsBoolean()
    est_actif?: boolean;

    @ApiPropertyOptional({
        description: "L'URL de l'image du canal",
        example: 'https://www.bing.com/images/search?',
        nullable: true,
    })
    @IsOptional()
    @IsString()
    image_url?: string | null;
}
