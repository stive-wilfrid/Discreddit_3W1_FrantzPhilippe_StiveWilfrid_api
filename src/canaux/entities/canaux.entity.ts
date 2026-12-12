import { ApiProperty } from '@nestjs/swagger';
import {
    BaseEntity,
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    UpdateDateColumn,
    ManyToOne,
    OneToMany,
    JoinColumn,
} from 'typeorm';

import { Serveur } from '../../serveurs/entities/entities.js';

@Entity({ name: 'canaux' })
export class Canal extends BaseEntity {

    @ApiProperty({ example: 1 })
    @PrimaryGeneratedColumn()
    id: number;

    @ApiProperty({ example: 1 })
    @Column({ type: 'integer' })
    serveur_id: number;

    @ApiProperty({ example: 'Général' })
    @Column({ type: 'text' })
    nom: string;

    @ApiProperty({ nullable: true })
    @Column({ type: 'text'})
    description: string ;

    @ApiProperty({ example: true })
    @Column({ type: 'boolean', default: true })
    est_actif: boolean;

    @ApiProperty({ nullable: true })
    @Column({ type: 'text', nullable: true })
    image_url: string | null;

    @ApiProperty()
    @CreateDateColumn({ type: 'timestamptz' })
    created_at: Date;

    @ApiProperty()
    @UpdateDateColumn({ type: 'timestamptz' })
    updated_at: Date;

    @ManyToOne(() => Serveur,{nullable:false})
    @JoinColumn({ name: 'serveur_id' })
    serveur: Serveur;

}