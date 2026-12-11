import { Entity,  Column, OneToMany } from 'typeorm';
import { PrimaryGeneratedColumn } from 'typeorm/browser';
import { Libro } from '../libros/libro.entity';

@Entity('autores')
export class Autor {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 120 })
  nombre: string;

  @OneToMany(() => Libro, (libro) => libro.autor)
  libros: Libro[];
}