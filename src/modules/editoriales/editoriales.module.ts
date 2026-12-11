import { Module } from '@nestjs/common';
import { EditorialesService } from './editoriales.service';
import { EditorialesController } from './editoriales.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Editoriales } from './editoriales.entity';

@Module({
  providers: [EditorialesService],
  controllers: [EditorialesController],
  imports:
    [TypeOrmModule.forFeature([Editoriales])],
})
export class EditorialesModule {}