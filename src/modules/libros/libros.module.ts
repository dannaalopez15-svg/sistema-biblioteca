import { Module } from '@nestjs/common';
import { LibrosService } from './libros.service';
import { LibrosController } from './libros.controller';
import { Libros } from './libros.entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  providers: [LibrosService],
  controllers: [LibrosController],
  imports:
    [TypeOrmModule.forFeature([Libros])],
})
export class LibrosModule {}
