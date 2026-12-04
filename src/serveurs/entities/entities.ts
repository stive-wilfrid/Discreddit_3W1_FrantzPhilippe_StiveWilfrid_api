import { ApiProperty } from '@nestjs/swagger';

export class Serveur {
  @ApiProperty({
    description: "L'identifiant d'un serveur",
    example: 2,
  })
    id: number;

  @ApiProperty({
    description: 'Le nom du serveur',
    example: 320,
  })
    nom: string;

  @ApiProperty({
    description: 'la description du serveur',
    example: 2,
  })
    description: string;

  @ApiProperty({
    description: "L'URL de l'image du serveur",
    example:'http:',
  })
    image_url?: string;

  @ApiProperty()
    date_creation: string;

  @ApiProperty()
    date_modification: string;
}