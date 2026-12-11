import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Editoriales } from './editoriales.entity';

@Injectable()
export class EditorialesService {
  constructor(
    @InjectRepository(Editoriales) public repoEditoriales: Repository<Editoriales>,
  ) {}

  // Crear
  crearService(datos: any) {
    let { nombre, pais, telefono, correo } = datos;
    let nuevo = this.repoEditoriales.save({
      nombre,
      pais,
      telefono,
      correo,
    });
    return nuevo;
  }

  // Listar todas
  listarService() {
    let respuesta = this.repoEditoriales.find();
    return respuesta;
  }

  // Consultar por ID
  buscarPorIdService(id: any) {
    let respuesta = this.repoEditoriales.findOneBy({ id });
    return respuesta;
  }

  // Actualizar
  actualizarService(id: any, datos: any) {
    let { nombre, pais, telefono, correo } = datos;
    let actualizado = this.repoEditoriales.update(id, {
      nombre,
      pais,
      telefono,
      correo,
    });
    return {
      mensaje: 'Editorial actualizada correctamente',
      actualizado,
    };
  }

  // Eliminar
  async eliminarService(id: any) {
    let eliminado = await this.repoEditoriales.delete(id);
    return {
      mensaje: 'Editorial eliminada correctamente',
      eliminado,
    };
  }

  // metodo extra este nos va a servir para buscar editoriales por país usando findBy()
  buscarPorPaisService(pais: any) {
    let respuesta = this.repoEditoriales.findBy({ pais });
    return respuesta;
  }
}