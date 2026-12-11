import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Prestamos } from './prestamos.entity';
import { Libros } from '../libros/libros.entity';

@Injectable()
export class PrestamosService {
  constructor(
    @InjectRepository(Prestamos) public repoPrestamos: Repository<Prestamos>,
    @InjectRepository(Libros) public repoLibros: Repository<Libros>,
  ) {}

  // Crear
  crearService(datos: any) {
    let { nombre_usuario, fecha_prestamo, fecha_devolucion, estado, libro_id } = datos;
    let nuevo = this.repoPrestamos.save({
      nombre_usuario,
      fecha_prestamo,
      fecha_devolucion,
      estado,
      libros: { id: libro_id },
    });
    return nuevo;
  }

  // Listar todos
  listarService() {
    let respuesta = this.repoPrestamos.find();
    return respuesta;
  }

  // Consultar por el ID
  buscarPorIdService(id: any) {
    let respuesta = this.repoPrestamos.findOneBy({ id });
    return respuesta;
  }

  // Actualizar
  actualizarService(id: any, datos: any) {
    let { nombre_usuario, fecha_prestamo, fecha_devolucion, estado, libro_id } = datos;
    let actualizado = this.repoPrestamos.update(id, {
      nombre_usuario,
      fecha_prestamo,
      fecha_devolucion,
      estado,
      libros: { id: libro_id },
    });
    return {
      mensaje: 'Préstamo actualizado correctamente',
      actualizado,
    };
  }

  // Eliminar
  async eliminarService(id: any) {
    let eliminado = await this.repoPrestamos.delete(id);
    return {
      mensaje: 'Préstamo eliminado correctamente',
      eliminado,
    };
  }

  // metodo extra para buscar préstamos por estado usando findBy()
  async buscarPorEstadoService(estado: any) {
    let respuesta = await this.repoPrestamos.findBy({ estado });
    return respuesta;
  }

  // metodo extra para contar cuántos préstamos existen usando count()
  contarPrestamosService() {
    let total = this.repoPrestamos.count();
    return total;
  }

  // metodo extra para disminuir ejemplares al prestar usando decrement()
  async bajarEjemplaresService(libro_id: any) {
    let actualizado = await this.repoLibros.decrement(
      { id: libro_id },
      'numero_ejemplares',
      1,
    );
    return {
      mensaje: 'Se restó 1 ejemplar',
      actualizado,
    };
  }

  // metodo extra para incrementar ejemplares al devolver usando increment()
  async subirEjemplaresService(libro_id: any) {
    let actualizado = await this.repoLibros.increment(
      { id: libro_id },
      'numero_ejemplares',
      1,
    );
    return {
      mensaje: 'Se sumó 1 ejemplar',
      actualizado,
    };
  }
}