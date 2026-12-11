import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Patch,
  Param,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { LibrosService } from './libros.service';

@Controller('libros')
export class LibrosController {
  constructor(public librosService: LibrosService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  crear(@Body() datos: any) {
    let resultado = this.librosService.crearService(datos);
    return resultado;
  }

  @Get()
  @HttpCode(HttpStatus.OK)
  listar() {
    let respuesta = this.librosService.listarService();
    return respuesta;
  }

  @Get('total')
  @HttpCode(HttpStatus.OK)
  contarLibros() {
    let respuesta = this.librosService.contarLibrosService();
    return respuesta;
  }

  @Get('con-total')
  @HttpCode(HttpStatus.OK)
  listarConTotal() {
    let respuesta = this.librosService.listarConTotalService();
    return respuesta;
  }

  @Get('max-ejemplares')
  @HttpCode(HttpStatus.OK)
  maximoEjemplares() {
    let respuesta = this.librosService.maximoEjemplaresService();
    return respuesta;
  }

  @Get('categoria/:categoriaId')
  @HttpCode(HttpStatus.OK)
  buscarPorCategoria(@Param('categoriaId') categoriaId: any) {
    let respuesta = this.librosService.buscarPorCategoriaService(categoriaId);
    return respuesta;
  }

  @Get(':id')
  @HttpCode(HttpStatus.OK)
  buscarPorId(@Param('id') id: any) {
    let respuesta = this.librosService.buscarPorIdService(id);
    return respuesta;
  }

  @Put(':id')
  @HttpCode(HttpStatus.OK)
  actualizar(@Param('id') id: any, @Body() datos: any) {
    let resultado = this.librosService.actualizarService(id, datos);
    return resultado;
  }

  @Put(':id/disminuir')
  @HttpCode(HttpStatus.OK)
  disminuirEjemplar(@Param('id') id: any) {
    let resultado = this.librosService.disminuirEjemplarService(id);
    return resultado;
  }

  @Put(':id/incrementar')
  @HttpCode(HttpStatus.OK)
  incrementarEjemplar(@Param('id') id: any) {
    let resultado = this.librosService.incrementarEjemplarService(id);
    return resultado;
  }

  @Patch(':id')
  @HttpCode(HttpStatus.OK)
  actualizarParcial(@Param('id') id: any, @Body() datos: any) {
    let resultado = this.librosService.actualizarService(id, datos);
    return resultado;
  }

  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  eliminar(@Param('id') id: any) {
    let respuesta = this.librosService.eliminarService(id);
    return respuesta;
  }
}