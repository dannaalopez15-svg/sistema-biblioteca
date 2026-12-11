import { Module } from '@nestjs/common';
import { CategoriasService } from './categorias.service';
import { CategoriasController } from './categorias.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Categorias } from './categorias.entity';

@Module({
  providers: [CategoriasService],
  controllers: [CategoriasController],
  imports:
    [TypeOrmModule.forFeature([Categorias])],
})
export class CategoriasModule {} 