import { ApiProperty } from '@nestjs/swagger';
import {
    BaseEntity,
    Entity,
    PrimaryGeneratedColumn,
    Column
} from 'typeorm';
import {Role} from "./role.enum.js";

@Entity({ name: 'utilisateurs' })
export class Utilisateur extends BaseEntity {

    @ApiProperty()
    @PrimaryGeneratedColumn()
    id: number;

    @ApiProperty()
    @Column({ type: 'text', unique: true })
    pseudo: string;

    @Column({ type: 'text', select: false })
    mot_de_passe: string;

    @ApiProperty({ enum: Role })
    @Column({
        type: 'enum',
        enum: Role,
        default: Role.Utilisateur,
    })
    role: Role;
}