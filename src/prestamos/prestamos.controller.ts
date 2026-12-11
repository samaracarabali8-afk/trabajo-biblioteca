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

  @Get('total')
  contarPrestamos() {
    let respuesta = this.prestamosService.contarPrestamosService();
    return respuesta;
  }

  @Get(':id')
  buscarPorId(@Param('id') id: any) {
    let respuesta = this.prestamosService.buscarPorIdService(id);
    return respuesta;
  }

  @Put(':id/devolver')
  devolverLibro(@Param('id') id: any, @Body() datos: any) {
    let resultado = this.prestamosService.devolverLibroService(id, datos);
    return resultado;
  }

  @Put(':id')
  actualizar(@Param('id') id: any, @Body() datos: any) {
    let resultado = this.prestamosService.actualizarService(id, datos);
    return resultado;
  }

  @Delete(':id')
  eliminar(@Param('id') id: any) {
    let respuesta = this.prestamosService.eliminarService(id);
    return respuesta;
  }
}