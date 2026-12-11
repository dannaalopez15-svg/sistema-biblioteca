import { Controller, Get, Post, Put, Delete, Body, Param } from '@nestjs/common';
import { AutoresService } from './autores.service';

@Controller('autores')
export class AutoresController {
  constructor(public autoresService: AutoresService) {}

  @Post()
  crear(@Body() datos: any) {
    let resultado = this.autoresService.crearService(datos);
    return resultado;
  }

  @Get()
  listar() {
    let respuesta = this.autoresService.listarService();
    return respuesta;
  }

  // endpoint extra
  @Get('verificar/:nombres/:apellidos')
  verificar(@Param('nombres') nombres: any, @Param('apellidos') apellidos: any) {
    let existe = this.autoresService.verificarAutorService(nombres, apellidos);
    return existe;
  }

  @Get(':id')
  buscarPorId(@Param('id') id: any) {
    let respuesta = this.autoresService.buscarPorIdService(id);
    return respuesta;
  }

  @Put(':id')
  actualizar(@Param('id') id: any, @Body() datos: any) {
    let re = this.autoresService.actualizarService(id, datos);
    return re;
  }

  @Delete(':id')
  eliminar(@Param('id') id: any) {
    let resp = this.autoresService.eliminarService(id);
    return resp;
  }
}