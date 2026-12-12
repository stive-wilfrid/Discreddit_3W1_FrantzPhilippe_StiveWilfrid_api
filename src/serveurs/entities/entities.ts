import {ApiProperty} from '@nestjs/swagger';
import {
    BaseEntity,
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    UpdateDateColumn,
} from 'typeorm'

@Entity()
export class Serveur extends BaseEntity {
    @ApiProperty({
        description: "L'identifiant d'un serveur",
        example: 1,
    })
    @PrimaryGeneratedColumn()
    id: number;

    @ApiProperty({
        description: 'Le nom du serveur',
        example: 320,
    })
    @Column({type: 'varchar', length: 255})
    nom: string;

    @ApiProperty({
        description: 'la description du serveur',
        example: 2,
    })
    @Column({type: 'text'})
    description: string;

    @ApiProperty({
        description: "L'URL de l'image du serveur",
        example: 'http:',
    })
    @Column({nullable: true})
    image_url?: string;

    @ApiProperty()
    @CreateDateColumn()
    date_creation: string;

    @ApiProperty()
    @UpdateDateColumn()
    date_modification: string;
}