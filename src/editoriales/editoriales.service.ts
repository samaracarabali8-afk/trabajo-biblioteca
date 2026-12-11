import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Editorial } from './editorial.entity';

@Injectable()
export class EditorialesService {
  constructor(
    @InjectRepository(Editorial)
    public repoEditorial: Repository<Editorial>,
  ) {}

  async crearService(datos: any) {
    let { nombre } = datos;
    let nuevo = await this.repoEditorial.save({ nombre: nombre });
    return {
      mensaje: 'Editorial creada correctamente',
      nuevo,
    };
  }

  async listarService() {
    let respuesta = await this.repoEditorial.find({
      relations: { libros: true },
    });
    return respuesta;
  }

  async buscarPorIdService(id: any) {
    let editorial = await this.repoEditorial.findOne({
      where: { id: id },
      relations: { libros: true },
    });
    return editorial;
  }

  async actualizarService(id: any, datos: any) {
    let { nombre } = datos;
    let actualizado = await this.repoEditorial.update(id, { nombre: nombre });
    return {
      mensaje: 'Editorial actualizada correctamente',
      actualizado,
    };
  }

  async eliminarService(id: any) {
    let eliminado = await this.repoEditorial.delete(id);
    return {
      mensaje: 'Editorial eliminada correctamente',
      eliminado,
    };
  }
}
