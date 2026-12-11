import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Libro } from '../libros/libro.entity';

@Entity('editoriales')
export class Editorial {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 120 })
  nombre: string;

  @OneToMany(() => Libro, (libro) => libro.editorial)
  libros: Libro[];
}