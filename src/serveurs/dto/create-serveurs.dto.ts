import { ApiProperty } from '@nestjs/swagger';
import {IsNotEmpty, IsOptional, IsString, MinLength} from "class-validator";
import {i18nValidationMessage} from "nestjs-i18n";


export class CreateServeurDto {
  @ApiProperty({
    description: 'Le nom du serveur',
    example: '',
  })
  @IsString()
  @IsNotEmpty({ message: i18nValidationMessage('validation.NOT_EMPTY') })
  @MinLength(3)
    nom: string;

  @ApiProperty({
    description: 'La description du serveur',
    example: '',
  })
  @IsString()
  @IsNotEmpty({ message: i18nValidationMessage('validation.NOT_EMPTY') })
  description: string;

  @ApiProperty({
    description: '',
    example: '',
  })
  @IsString()
  @IsOptional()
    image_url?: string;
}
