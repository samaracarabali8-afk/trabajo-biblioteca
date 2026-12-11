import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Categoria } from './categoria.entity';

@Injectable()
export class CategoriasService {
  constructor(
    @InjectRepository(Categoria)
    public repoCategoria: Repository<Categoria>,
  ) {}

  async crearService(datos: any) {
    let { nombre } = datos;
    let nueva = await this.repoCategoria.save({ nombre: nombre });
    return {
      mensaje: 'Categoría creada correctamente',
      nueva,
    };
  }

  async listarService() {
    let respuesta = await this.repoCategoria.find({
      relations: { libros: true },
    });
    return respuesta;
  }

  async buscarPorIdService(id: any) {
    let categoria = await this.repoCategoria.findOne({
      where: { id: id },
      relations: { libros: true },
    });
    return categoria;
  }

  async actualizarService(id: any, datos: any) {
    let { nombre } = datos;
    let actualizado = await this.repoCategoria.update(id, { nombre: nombre });
    return {
      mensaje: 'Categoría actualizada correctamente',
      actualizado,
    };
  }

  async eliminarService(id: any) {
    let eliminado = await this.repoCategoria.delete(id);
    return {
      mensaje: 'Categoría eliminada correctamente',
      eliminado,
    };
  }
}