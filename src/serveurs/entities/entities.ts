import { ApiProperty } from '@nestjs/swagger';
import {
  BaseEntity,
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity({ name: 'serveurs'})
export class Serveur extends BaseEntity{
  @ApiProperty({
    description: "L'identifiant d'un serveur",
    example: 2,
  })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({
    description: 'Le nom du serveur',
    example: 320,
  })
  @Column()
  nom: string;

  @ApiProperty({
    description: 'la description du serveur',
    example: 2,
  })
  @Column({type: 'varchar', length: 255})
  description: string;

  @ApiProperty({
    description: "L'URL de l'image du serveur",
    example:'http:',
  })
  @Column({nullable: true})
  image_url?: string;

  @ApiProperty()
  @CreateDateColumn()
  ate_creation: string;

  @ApiProperty()
  @UpdateDateColumn()
  date_modification: string;
}