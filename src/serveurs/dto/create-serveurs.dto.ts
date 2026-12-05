import { ApiProperty } from '@nestjs/swagger';
import {IsNotEmpty, IsOptional, IsString, MinLength} from "class-validator";


export class CreateServeurDto {
  @ApiProperty({
    description: 'Le nom du serveur',
    example: '',
  })
  @IsString()
  @IsNotEmpty()
  @MinLength(3)
    nom: string;

  @ApiProperty({
    description: 'La description du serveur',
    example: '',
  })
  @IsString()
  @IsNotEmpty()
  description: string;

  @ApiProperty({
    description: '',
    example: '',
  })
  @IsString()
  @IsOptional()
    image_url?: string;
}
