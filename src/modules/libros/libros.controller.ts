import { Controller, Get, Post, Put, Delete, Body, Param } from '@nestjs/common';
import { LibrosService } from './libros.service';

@Controller('libros')
export class LibrosController {
  constructor(public librosService: LibrosService) {}

  @Post()
  crear(@Body() datos: any) {
    let resultado = this.librosService.crearService(datos);
    return resultado;
  }

  @Get()
  listar() {
    let respuesta = this.librosService.listarService();
    return respuesta;
  }

  // endpoint extra este nos va a servir para que aparezca la lsta de libros y contar los libros
  @Get('listar-contar')
  listarYContar() {
    let respuesta = this.librosService.listarYContarService();
    return respuesta;
  }

  // endpont extra este nos sirve para obtener el mayor número de ejemplares registrados entre todos los libros.
  @Get('maximo-ejemplares')
  maximoEjemplares() {
    let maximo = this.librosService.maximoEjemplaresService();
    return maximo;
  }

  @Get('categoria/:categoria_id')
  buscarPorCategoria(@Param('categoria_id') categoria_id: any) {
    let respuesta = this.librosService.buscarPorCategoriaService(categoria_id);
    return respuesta;
  }

  @Get('contar')
  contar() {
    let total = this.librosService.contarLibrosService();
    return total;
  }

  @Get(':id')
  buscarPorId(@Param('id') id: any) {
    let respuesta = this.librosService.buscarPorIdService(id);
    return respuesta;
  }

  @Put(':id')
  actualizar(@Param('id') id: any, @Body() datos: any) {
    let re = this.librosService.actualizarService(id, datos);
    return re;
  }

  @Delete(':id')
  eliminar(@Param('id') id: any) {
    let resp = this.librosService.eliminarService(id);
    return resp;
  }
}