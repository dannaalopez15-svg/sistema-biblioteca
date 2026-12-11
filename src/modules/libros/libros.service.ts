import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Libros } from './libros.entity';

@Injectable()
export class LibrosService {
  constructor(
    @InjectRepository(Libros) public repoLibros: Repository<Libros>,
  ) {}

  // Crear
  crearService(datos: any) {
    let {
      titulo,
      isbn,
      anio_publicacion,
      numero_ejemplares,
      autor_id,
      editorial_id,
      categoria_id,
    } = datos;

    let nuevo = this.repoLibros.save({
      titulo,
      isbn,
      anio_publicacion,
      numero_ejemplares,
      autores: { id: autor_id },
      editoriales: { id: editorial_id },
      categorias: { id: categoria_id },
    });
    return nuevo;
  }

  // Listar todos
  listarService() {
    let respuesta = this.repoLibros.find();
    return respuesta;
  }

  // Consultar por el id
  buscarPorIdService(id: any) {
    let respuesta = this.repoLibros.findOneBy({ id });
    return respuesta;
  }

  // Actualizar
  actualizarService(id: any, datos: any) {
    let {
      titulo,
      isbn,
      anio_publicacion,
      numero_ejemplares,
      autor_id,
      editorial_id,
      categoria_id,
    } = datos;

    let actualizado = this.repoLibros.update(id, {
      titulo,
      isbn,
      anio_publicacion,
      numero_ejemplares,
      autores: { id: autor_id },
      editoriales: { id: editorial_id },
      categorias: { id: categoria_id },
    });
    return {
      mensaje: 'Libro actualizado correctamente',
      actualizado,
    };
  }

  // Eliminar
  async eliminarService(id: any) {
    let eliminado = await this.repoLibros.delete(id);
    return {
      mensaje: 'Libro eliminado correctamente',
      eliminado,
    };
  }

  // metodo extra este nos va a servir para listar libros y obtener el total simultáneamente
  listarYContarService() {
    let respuesta = this.repoLibros.findAndCount();
    return respuesta;
  }

  // metodo extra este nos va a servir para obtener el mayor número de ejemplares de un libro
  maximoEjemplaresService() {
    let maximo = this.repoLibros.maximum('numero_ejemplares');
    return maximo;
  }

  // metodo extra para buscar libros por categoría
  buscarPorCategoriaService(categoria_id: any) {
    let respuesta = this.repoLibros.findBy({
      categorias: { id: categoria_id },
    });
    return respuesta;
  }

  // metodo extra para contar cuántos libros hay registrados
  contarLibrosService() {
    let total = this.repoLibros.count();
    return total;
  }
}