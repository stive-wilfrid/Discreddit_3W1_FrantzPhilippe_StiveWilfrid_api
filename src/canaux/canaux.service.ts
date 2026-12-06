import { Injectable } from '@nestjs/common';
import { CreateCanauxDto } from './dto/create-canaux.dto.js';
import { UpdateCanauxDto } from './dto/update-canaux.dto.js';

@Injectable()
export class CanauxService {
  create(createCanauxDto: CreateCanauxDto) {
    return 'This action adds a new canaux';
  }

  findAll() {
    return `This action returns all canaux`;
  }

  findOne(id: number) {
    return `This action returns a #${id} canaux`;
  }

  update(id: number, updateCanauxDto: UpdateCanauxDto) {
    return `This action updates a #${id} canaux`;
  }

  remove(id: number) {
    return `This action removes a #${id} canaux`;
  }
}
