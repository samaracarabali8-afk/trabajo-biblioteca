import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Prestamo } from './prestamo.entity';
import { LibrosService } from '../libros/libros.service';

@Injectable()
export class PrestamosService {
  constructor(
    @InjectRepository(Prestamo)
    public repoPrestamo: Repository<Prestamo>,
    public librosService: LibrosService,
  ) {}

  async crearService(datos: any) {
    let { nombreUsuario, fechaPrestamo, fechaDevolucion, estado, libroId } =
      datos;

    await this.librosService.disminuirEjemplarService(libroId);

    let nuevo = await this.repoPrestamo.save({
      nombreUsuario: nombreUsuario,
      fechaPrestamo: fechaPrestamo,
      fechaDevolucion: fechaDevolucion,
      estado: estado || 'PRESTADO',
      libroId: libroId,
    });

    return {
      mensaje: 'Préstamo registrado correctamente',
      nuevo,
    };
  }

  async listarService() {
    let respuesta = await this.repoPrestamo.find({
      relations: { libro: true },
    });
    return respuesta;
  }

  async buscarPorIdService(id: any) {
    let prestamo = await this.repoPrestamo.findOne({
      where: { id: id },
      relations: { libro: true },
    });
    return prestamo;
  }

  async actualizarService(id: any, datos: any) {
    let { nombreUsuario, fechaPrestamo, fechaDevolucion, estado, libroId } =
      datos;

    let actualizado = await this.repoPrestamo.update(id, {
      nombreUsuario: nombreUsuario,
      fechaPrestamo: fechaPrestamo,
      fechaDevolucion: fechaDevolucion,
      estado: estado,
      libroId: libroId,
    });

    return {
      mensaje: 'Préstamo actualizado correctamente',
      actualizado,
    };
  }

  async devolverLibroService(id: any, datos: any) {
    let prestamo = await this.buscarPorIdService(id);
    if (!prestamo) {
      return {
        mensaje: 'Préstamo no encontrado',
      };
    }

    let fechaDevolucion =
      datos?.fechaDevolucion || new Date().toISOString().slice(0, 10);

    await this.librosService.incrementarEjemplarService(prestamo.libroId);

    let actualizado = await this.repoPrestamo.update(id, {
      estado: 'DEVUELTO',
      fechaDevolucion: fechaDevolucion,
    });

    return {
      mensaje: 'Libro devuelto correctamente',
      actualizado,
    };
  }

  async eliminarService(id: any) {
    let eliminado = await this.repoPrestamo.delete(id);
    return {
      mensaje: 'Préstamo eliminado correctamente',
      eliminado,
    };
  }

  async contarPrestamosService() {
    let total = await this.repoPrestamo.count();
    return {
      totalPrestamos: total,
    };
  }
}