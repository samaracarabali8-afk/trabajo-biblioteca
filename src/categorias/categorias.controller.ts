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

  @Get(':id')
  buscarPorId(@Param('id') id: any) {
    let respuesta = this.categoriasService.buscarPorIdService(id);
    return respuesta;
  }

  @Put(':id')
  actualizar(@Param('id') id: any, @Body() datos: any) {
    let resultado = this.categoriasService.actualizarService(id, datos);
    return resultado;
  }

  @Delete(':id')
  eliminar(@Param('id') id: any) {
    let respuesta = this.categoriasService.eliminarService(id);
    return respuesta;
  }
}
