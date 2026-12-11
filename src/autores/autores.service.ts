import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Autor } from './autor.entity';

@Injectable()
export class AutoresService {
  constructor(
    @InjectRepository(Autor)
    public repoAutor: Repository<Autor>,
  ) {}

  async crearService(datos: any) {
    let { nombre } = datos;
    let nuevo = await this.repoAutor.save({ nombre: nombre });
    return {
      mensaje: 'Autor creado correctamente',
      nuevo,
    };
  }

  async listarService() {
    let respuesta = await this.repoAutor.find({
      relations: { libros: true },
    });
    return respuesta;
  }

  async buscarPorIdService(id: any) {
    let autor = await this.repoAutor.findOne({
      where: { id: id },
      relations: { libros: true },
    });
    return autor;
  }

  async actualizarService(id: any, datos: any) {
    let { nombre } = datos;
    let actualizado = await this.repoAutor.update(id, { nombre: nombre });
    return {
      mensaje: 'Autor actualizado correctamente',
      actualizado,
    };
  }

  async eliminarService(id: any) {
    let eliminado = await this.repoAutor.delete(id);
    return {
      mensaje: 'Autor eliminado correctamente',
      eliminado,
    };
  }

  async verificarExistenciaService(id: any) {
    let existe = await this.repoAutor.existsBy({ id: id });
    return {
      id: id,
      existe: existe,
    };
  }
}