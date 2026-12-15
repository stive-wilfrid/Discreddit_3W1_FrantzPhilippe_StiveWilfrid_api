import { PartialType, OmitType } from '@nestjs/swagger';
import { CreateMessageDto } from './create-message.dto.js';

export class UpdateMessageDto extends PartialType(
    OmitType(CreateMessageDto, ['canal_id', 'auteur'] as const)
) {}
