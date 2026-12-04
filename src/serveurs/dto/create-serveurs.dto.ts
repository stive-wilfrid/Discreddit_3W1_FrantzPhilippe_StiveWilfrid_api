import { ApiProperty } from '@nestjs/swagger';

export class CreateServeurDto {
  @ApiProperty({
    description: 'Le nom du serveur',
    example: '',
  })
    nom: string;

  @ApiProperty({
    description: 'La description du serveur',
    example: '',
  })
  description: string;

  @ApiProperty({
    description: '',
    example: '',
  })
    image_url?: string;
}
