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

  @Get(':id')
  buscarPorId(@Param('id') id: any) {
    let respuesta = this.editorialesService.buscarPorIdService(id);
    return respuesta;
  }

  @Put(':id')
  actualizar(@Param('id') id: any, @Body() datos: any) {
    let resultado = this.editorialesService.actualizarService(id, datos);
    return resultado;
  }

  @Delete(':id')
  eliminar(@Param('id') id: any) {
    let respuesta = this.editorialesService.eliminarService(id);
    return respuesta;
  }
}