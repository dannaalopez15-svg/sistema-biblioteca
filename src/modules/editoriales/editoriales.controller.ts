import { Controller, Get, Post, Put, Delete, Body, Param } from '@nestjs/common';
import { EditorialesService } from './editoriales.service';

@Controller('editoriales')
export class EditorialesController {
  constructor(public editorialesService: EditorialesService) {}

  @Post()
  crear(@Body() datos: any) {
    let resultado = this.editorialesService.crearService(datos);
    return resultado;
  }

  @Get()
  listar() {
    let respuesta = this.editorialesService.listarService();
    return respuesta;
  }

  // este es el endpoint extra que nos va aservir para buscar por pais
  @Get('pais/:pais')
  buscarPorPais(@Param('pais') pais: any) {
    let respuesta = this.editorialesService.buscarPorPaisService(pais);
    return respuesta;
  }

  @Get(':id')
  buscarPorId(@Param('id') id: any) {
    let respuesta = this.editorialesService.buscarPorIdService(id);
    return respuesta;
  }

  @Put(':id')
  actualizar(@Param('id') id: any, @Body() datos: any) {
    let re = this.editorialesService.actualizarService(id, datos);
    return re;
  }

  @Delete(':id')
  eliminar(@Param('id') id: any) {
    let resp = this.editorialesService.eliminarService(id);
    return resp;
  }
}