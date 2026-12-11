import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Categorias } from './categorias.entity';

@Injectable()
export class CategoriasService {
  constructor(
    @InjectRepository(Categorias) public repoCategorias: Repository<Categorias>,
  ) {}

  // Crear
  crearService(datos: any) {
    let { nombre, descripcion } = datos;
    let nuevo = this.repoCategorias.save({
      nombre,
      descripcion,
    });
    return nuevo;
  }

  //  Listar todas
  listarService() {
    let respuesta = this.repoCategorias.find();
    return respuesta;
  }

  //Consultar por ID
  buscarPorIdService(id: any) {
    let respuesta = this.repoCategorias.findOneBy({ id });
    return respuesta;
  }

  //Actualizar
  actualizarService(id: any, datos: any) {
    let { nombre, descripcion } = datos;
    let actualizado = this.repoCategorias.update(id, {
      nombre,
      descripcion,
    });
    return {
      mensaje: 'Categoría actualizada correctamente',
      actualizado,
    };
  }

  //Eliminar
 async eliminarService(id: any) {
    let eliminado = await this.repoCategorias.delete(id);
    return {
      mensaje: 'Categoría eliminada correctamente',
      eliminado,
    };
  }

  // metodo extra este nos va a servir para contar cuántas categorías hay registradas usando count()
  contarCategoriasService() {
    let total = this.repoCategorias.count();
    return total;
  }
}