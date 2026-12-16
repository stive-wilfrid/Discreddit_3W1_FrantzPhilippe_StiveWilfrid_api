
import { ApiProperty } from '@nestjs/swagger';
import {
    IsString,
    IsNotEmpty,
    MinLength,
    MaxLength
} from 'class-validator';

export class RequeteConnexionDto {

    @ApiProperty({ example: 'Frantz' })
    @IsString()
    @IsNotEmpty()
    pseudo: string;

    @ApiProperty({ example: 'Exemple123!' })
    @IsString()
    @MinLength(8)
    @MaxLength(20)
    mot_de_passe: string;
}
