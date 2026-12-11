import { Controller, Get, Post, Put, Delete, Body, Param } from '@nestjs/common';
import { PrestamosService } from './prestamos.service';

@Controller('prestamos')
export class PrestamosController {
  constructor(public prestamosService: PrestamosService) {}

  @Post()
  crear(@Body() datos: any) {
    let resultado = this.prestamosService.crearService(datos);
    return resultado;
  }

  @Get()
  listar() {
    let respuesta = this.prestamosService.listarService();
    return respuesta;
  }

  // ENDPOINT EXTRA: GET http://localhost:3000/prestamos/contar
  @Get('contar')
  contar() {
    let total = this.prestamosService.contarPrestamosService();
    return total;
  }

  // ENDPOINT EXTRA: GET http://localhost:3000/prestamos/estado/Prestado
  @Get('estado/:estado')
  buscarPorEstado(@Param('estado') estado: any) {
    let respuesta = this.prestamosService.buscarPorEstadoService(estado);
    return respuesta;
  }

  @Get(':id')
  buscarPorId(@Param('id') id: any) {
    let respuesta = this.prestamosService.buscarPorIdService(id);
    return respuesta;
  }

  //endpoint extra ese se prueba con : PUT http://localhost:3000/prestamos/bajar-ejemplares/6
  @Put('bajar-ejemplares/:libro_id')
  bajarEjemplares(@Param('libro_id') libro_id: any) {
    let respuesta = this.prestamosService.bajarEjemplaresService(libro_id);
    return respuesta;
  }

  // endpoint extra ese se prueba con: PUT http://localhost:3000/prestamos/subir-ejemplares/6
  @Put('subir-ejemplares/:libro_id')
  subirEjemplares(@Param('libro_id') libro_id: any) {
    let respuesta = this.prestamosService.subirEjemplaresService(libro_id);
    return respuesta;
  }

  @Put(':id')
  actualizar(@Param('id') id: any, @Body() datos: any) {
    let re = this.prestamosService.actualizarService(id, datos);
    return re;
  }

  @Delete(':id')
  eliminar(@Param('id') id: any) {
    let resp = this.prestamosService.eliminarService(id);
    return resp;
  }
}