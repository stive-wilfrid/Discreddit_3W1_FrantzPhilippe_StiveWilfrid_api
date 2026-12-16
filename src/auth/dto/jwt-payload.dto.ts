import { Role } from '../../utilisateurs/entities/role.enum.js';

export class JwtPayloadDto {
    sub: number;
    pseudo: string;
    role: Role;
}