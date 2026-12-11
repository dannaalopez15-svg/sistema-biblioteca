import { Module } from '@nestjs/common';
import { PrestamosService } from './prestamos.service';
import { PrestamosController } from './prestamos.controller';
import { Prestamos } from './prestamos.entity';
import { Libros } from '../libros/libros.entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  providers: [PrestamosService],
  controllers: [PrestamosController],
  imports:
    [TypeOrmModule.forFeature([Prestamos, Libros])],
})
export class PrestamosModule {}