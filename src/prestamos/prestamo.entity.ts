import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Libro } from '../libros/libro.entity';

@Entity('prestamos')
export class Prestamo {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'nombre_usuario', length: 120 })
  nombreUsuario: string;

  @Column({ name: 'fecha_prestamo', type: 'date' })
  fechaPrestamo: string;

  @Column({ name: 'fecha_devolucion', type: 'date', nullable: true })
  fechaDevolucion: string;

  @Column({ length: 30, default: 'PRESTADO' })
  estado: string;

  @Column({ name: 'libro_id', type: 'int' })
  libroId: number;

  @ManyToOne(() => Libro, (libro) => libro.prestamos)
  @JoinColumn({ name: 'libro_id' })
  libro: Libro;
}