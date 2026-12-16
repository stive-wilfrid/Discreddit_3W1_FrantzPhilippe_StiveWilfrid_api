import { ApiProperty } from '@nestjs/swagger';
import {
    BaseEntity,
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    UpdateDateColumn,
    OneToMany,
} from 'typeorm';


@Entity({ name: 'serveurs' })
export class Serveur extends BaseEntity {

    @ApiProperty({
        description: "L'identifiant d'un serveur",
        example: 1,
    })
    @PrimaryGeneratedColumn()
    id: number;

    @ApiProperty({
        description: 'Le nom du serveur',
        example: '420 Informatique',
    })
    @Column({ type: 'text' })
    nom: string;

    @ApiProperty({
        description: 'La description du serveur'
    })
    @Column({ type: 'text' })
    description: string ;

    @ApiProperty({
        description: "L'URL de l'image du serveur",
    })
    @Column({ type: 'text', nullable: true })
    image_url: string | null;

    @ApiProperty()
    @CreateDateColumn({ type: 'timestamptz' })
    created_at: Date;

    @ApiProperty()
    @UpdateDateColumn({ type: 'timestamptz' })
    updated_at: Date;

}