import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ConflictException,
} from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Libro } from './libro.entity';

@Injectable()
export class LibrosService {
  constructor(
    @InjectRepository(Libro)
    public repoLibro: Repository<Libro>,
  ) {}

  async crearService(datos: any) {
    let {
      titulo,
      isbn,
      anioPublicacion,
      numeroEjemplares,
      autorId,
      editorialId,
      categoriaId,
    } = datos;

    if (
      !titulo ||
      !isbn ||
      !anioPublicacion ||
      !autorId ||
      !editorialId ||
      !categoriaId
    ) {
      throw new BadRequestException(
        'Faltan campos obligatorios para registrar el libro',
      );
    }

    let repetido = await this.repoLibro.existsBy({ isbn: isbn });
    if (repetido) {
      throw new ConflictException('Ya existe un libro registrado con ese ISBN');
    }

    let nuevo = await this.repoLibro.save({
      titulo: titulo,
      isbn: isbn,
      anioPublicacion: anioPublicacion,
      numeroEjemplares: numeroEjemplares ?? 1,
      autorId: autorId,
      editorialId: editorialId,
      categoriaId: categoriaId,
    });

    return {
      mensaje: 'Libro creado correctamente',
      nuevo,
    };
  }

  async listarService() {
    let respuesta = await this.repoLibro.find({
      relations: {
        autor: true,
        editorial: true,
        categoria: true,
      },
    });
    return respuesta;
  }

  async buscarPorIdService(id: any) {
    let libro = await this.repoLibro.findOne({
      where: { id: id },
      relations: {
        autor: true,
        editorial: true,
        categoria: true,
        prestamos: true,
      },
    });
    if (!libro) {
      throw new NotFoundException('Libro no encontrado');
    }
    return libro;
  }

  async actualizarService(id: any, datos: any) {
    await this.buscarPorIdService(id);

    if (!datos || Object.keys(datos).length === 0) {
      throw new BadRequestException(
        'Debes enviar al menos un dato para actualizar',
      );
    }

    let {
      titulo,
      isbn,
      anioPublicacion,
      numeroEjemplares,
      autorId,
      editorialId,
      categoriaId,
    } = datos;

    let actualizado = await this.repoLibro.update(id, {
      titulo: titulo,
      isbn: isbn,
      anioPublicacion: anioPublicacion,
      numeroEjemplares: numeroEjemplares,
      autorId: autorId,
      editorialId: editorialId,
      categoriaId: categoriaId,
    });

    return {
      mensaje: 'Libro actualizado correctamente',
      actualizado,
    };
  }

  async eliminarService(id: any) {
    let libro = await this.buscarPorIdService(id);
    if (libro.prestamos && libro.prestamos.length > 0) {
      throw new ConflictException(
        'No se puede eliminar el libro porque tiene préstamos registrados',
      );
    }

    let eliminado = await this.repoLibro.delete(id);
    return {
      mensaje: 'Libro eliminado correctamente',
      eliminado,
    };
  }

  async buscarPorCategoriaService(categoriaId: any) {
    let libros = await this.repoLibro.findBy({ categoriaId: categoriaId });
    return libros;
  }

  async listarConTotalService() {
    let [libros, total] = await this.repoLibro.findAndCount({
      relations: {
        autor: true,
        editorial: true,
        categoria: true,
      },
    });
    return {
      total: total,
      libros: libros,
    };
  }

  async contarLibrosService() {
    let cantidad = await this.repoLibro.count();
    return {
      totalLibros: cantidad,
    };
  }

  async maximoEjemplaresService() {
    let maximo = await this.repoLibro.maximum('numeroEjemplares');
    return {
      maximoEjemplares: maximo,
    };
  }

  async disminuirEjemplarService(id: any) {
    let libro = await this.buscarPorIdService(id);
    if (libro.numeroEjemplares <= 0) {
      throw new ConflictException('No quedan ejemplares disponibles');
    }

    let resultado = await this.repoLibro.decrement(
      { id: id },
      'numeroEjemplares',
      1,
    );
    return {
      mensaje: 'Ejemplar disminuido correctamente',
      resultado,
    };
  }

  async incrementarEjemplarService(id: any) {
    await this.buscarPorIdService(id);
    let resultado = await this.repoLibro.increment(
      { id: id },
      'numeroEjemplares',
      1,
    );
    return {
      mensaje: 'Ejemplar incrementado correctamente',
      resultado,
    };
  }
}