import { PartialType } from '@nestjs/mapped-types';
import { CreateCanauxDto } from './create-canaux.dto.js';

export class UpdateCanauxDto extends PartialType(CreateCanauxDto) {}
