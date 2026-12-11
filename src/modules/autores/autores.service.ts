import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Autores } from './autores.entity';

@Injectable()
export class AutoresService {
  constructor(
    @InjectRepository(Autores) public repoAutores: Repository<Autores>,
  ) {}

  crearService(datos: any) {
    let { nombres, apellidos, nacionalidad, fecha_nacimiento } = datos;
    let nuevo = this.repoAutores.save({
      nombres,
      apellidos,
      nacionalidad,
      fecha_nacimiento,
    });
    return nuevo;
  }

  listarService() {
    let respuesta = this.repoAutores.find();
    return respuesta;
  }

  buscarPorIdService(id: any) {
    let respuesta = this.repoAutores.findOneBy({ id });
    return respuesta;
  }

  actualizarService(id: any, datos: any) {
    let { nombres, apellidos, nacionalidad, fecha_nacimiento } = datos;
    let actualizado = this.repoAutores.update(id, {
      nombres,
      apellidos,
      nacionalidad,
      fecha_nacimiento,
    });
    return {
      mensaje: 'Autor actualizado correctamente',
      actualizado,
    };
  }

  async eliminarService(id: any) {
    let eliminado = await this.repoAutores.delete(id);
    return {
      mensaje: 'Autor eliminado correctamente',
      eliminado,
    };
  }

  // Verificar si un autor está registrado usando existsBy()
  verificarAutorService(nombres: any, apellidos: any) {
    let existe = this.repoAutores.existsBy({ nombres, apellidos });
    return existe;
  }
}