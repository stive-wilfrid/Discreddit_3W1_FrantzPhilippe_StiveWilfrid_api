import { ApiProperty } from '@nestjs/swagger';
import {
    IsString,
    IsNotEmpty,
    MinLength,
    MaxLength
} from 'class-validator';

export class CreateUtilisateurDto {

    @ApiProperty({ example: 'Frantz' })
    @IsString()
    @IsNotEmpty()
    @MinLength(3)
    @MaxLength(30)
    pseudo: string;

    @ApiProperty({ example: 'Exemple123!' })
    @IsString()
    @MinLength(8)
    @MaxLength(20)
    mot_de_passe: string;
}
