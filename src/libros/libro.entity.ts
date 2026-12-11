import { Entity, Column, ManyToOne, OneToMany,JoinColumn,} from 'typeorm';
import { PrimaryGeneratedColumn } from 'typeorm/browser';
import { Autor } from '../autores/autor.entity';
import { Editorial } from '../editoriales/editorial.entity';
import { Categoria } from '../categorias/categoria.entity';
import { Prestamo } from '../prestamos/prestamo.entity';
@Entity('libros')
export class Libro {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 180 })
  titulo: string;

  @Column({ length: 30, unique: true })
  isbn: string;

  @Column({ name: 'anio_publicacion', type: 'int' })
  anioPublicacion: number;

  @Column({ name: 'numero_ejemplares', type: 'int', default: 1 })
  numeroEjemplares: number;

  @Column({ name: 'autor_id', type: 'int' })
  autorId: number;

  @Column({ name: 'editorial_id', type: 'int' })
  editorialId: number;

  @Column({ name: 'categoria_id', type: 'int' })
  categoriaId: number;

  @ManyToOne(() => Autor, (autor) => autor.libros)
  @JoinColumn({ name: 'autor_id' })
  autor: Autor;

  @ManyToOne(() => Editorial, (editorial) => editorial.libros)
  @JoinColumn({ name: 'editorial_id' })
  editorial: Editorial;

  @ManyToOne(() => Categoria, (categoria) => categoria.libros)
  @JoinColumn({ name: 'categoria_id' })
  categoria: Categoria;

  @OneToMany(() => Prestamo, (prestamo) => prestamo.libro)
  prestamos: Prestamo[];
}