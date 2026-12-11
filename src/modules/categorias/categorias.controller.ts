import { Controller, Get, Post, Put, Delete, Body, Param } from '@nestjs/common';
import { CategoriasService } from './categorias.service';

@Controller('categorias')
export class CategoriasController {
  constructor(public categoriasService: CategoriasService) {}

  @Post()
  crear(@Body() datos: any) {
    let resultado = this.categoriasService.crearService(datos);
    return resultado;
  }

  @Get()
  listar() {
    let respuesta = this.categoriasService.listarService();
    return respuesta;
  }

  // ENDPOINT EXTRA: GET http://localhost:3000/categorias/contar
  @Get('contar')
  contar() {
    let total = this.categoriasService.contarCategoriasService();
    return total;
  }

  @Get(':id')
  buscarPorId(@Param('id') id: any) {
    let respuesta = this.categoriasService.buscarPorIdService(id);
    return respuesta;
  }

  @Put(':id')
  actualizar(@Param('id') id: any, @Body() datos: any) {
    let re = this.categoriasService.actualizarService(id, datos);
    return re;
  }

  @Delete(':id')
  eliminar(@Param('id') id: any) {
    let resp = this.categoriasService.eliminarService(id);
    return resp;
  }
}