import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { CanauxService } from './canaux.service.js';
import { CreateCanauxDto } from './dto/create-canaux.dto.js';
import { UpdateCanauxDto } from './dto/update-canaux.dto.js';

@Controller('canaux')
export class CanauxController {
  constructor(private readonly canauxService: CanauxService) {}

  @Post()
  create(@Body() createCanauxDto: CreateCanauxDto) {
    return this.canauxService.create(createCanauxDto);
  }

  @Get()
  findAll() {
    return this.canauxService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.canauxService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateCanauxDto: UpdateCanauxDto) {
    return this.canauxService.update(+id, updateCanauxDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.canauxService.remove(+id);
  }
}
