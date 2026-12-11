import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AutoresModule } from './modules/autores/autores.module';
import { EditorialesModule } from './modules/editoriales/editoriales.module';
import { CategoriasModule } from './modules/categorias/categorias.module';
import { LibrosModule } from './modules/libros/libros.module';
import { PrestamosModule } from './modules/prestamos/prestamos.module';

//conexion .env
import { ConfigModule, ConfigService } from '@nestjs/config';
//conexion bd
import { TypeOrmModule } from '@nestjs/typeorm';
import { config } from 'process';


@Module({
  imports: [
    //env
    ConfigModule.forRoot({
      isGlobal:true
    }),

    //conexion
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'mysql',
        host: config.get('DB_HOST'),
        port: config.get('DB_PORT'),
        username: config.get('DB_USER'),
        password: config.get('DB_PASSWORD'),
        database: config.get('DB_DATABASE'),
        autoLoadEntities:true,
        synchronize:true
      })
        
    }),
    AutoresModule,
    EditorialesModule,
    CategoriasModule,
    LibrosModule,
    PrestamosModule
  ],

  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}