import { Controller } from '@nestjs/common';
import { UtilisateursService } from './utilisateurs.service.js';

@Controller('utilisateurs')
export class UtilisateursController {
  constructor(private readonly utilisateursService: UtilisateursService) {}
}
