import { PartialType } from '@nestjs/mapped-types';
import { CreateCanauxDto } from './create-canaux.dto.js';
import {OmitType} from "@nestjs/swagger";

export class UpdateCanauxDto extends PartialType(
    OmitType(CreateCanauxDto, ['serveur_id'] as const)
){}