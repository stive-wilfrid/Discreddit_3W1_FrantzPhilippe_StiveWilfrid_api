import { ApiProperty } from '@nestjs/swagger';
import {
    BaseEntity,
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    UpdateDateColumn,
    ManyToOne,
    JoinColumn,
} from 'typeorm';

import { Canal } from '../../canaux/entities/canaux.entity.js';
import {Utilisateur} from "../../utilisateurs/entities/utilisateur.entity.js";

@Entity({ name: 'messages' })
export class Message extends BaseEntity {

    @ApiProperty({ example: 1 })
    @PrimaryGeneratedColumn()
    id: number;

    @ApiProperty({ example: 1 })
    @Column({ type: 'integer' })
    canal_id: number;

    @ApiProperty({ example: 'Frantz' })
    @Column({ type: 'text' })
    auteur: string;

    @ApiProperty({ example: 'Bonjour tout le monde !' })
    @Column({ type: 'text' })
    contenu: string;

    @ApiProperty({ nullable: true })
    @Column({ type: 'text' , nullable :true })
    image_url: string | null;

    @ApiProperty()
    @CreateDateColumn({ type: 'timestamptz' })
    created_at: Date;

    @ApiProperty()
    @UpdateDateColumn({ type: 'timestamptz' })
    updated_at: Date;

    @ManyToOne(() => Canal, {nullable:false})
    @JoinColumn({ name: 'canal_id' })
    canal: Canal;

    @ApiProperty({ example: 1, nullable: true })
    @Column({ type: 'integer', nullable: true })
    auteur_id: number | null;

    @ManyToOne(() => Utilisateur, { nullable: true })
    @JoinColumn({ name: 'auteur_id' })
    utilisateur: Utilisateur | null;
}