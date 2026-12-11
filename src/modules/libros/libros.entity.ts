import { Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Autores } from "../autores/autores.entity";
import { Categorias } from "../categorias/categorias.entity";
import { Editoriales } from '../editoriales/editoriales.entity';
import { Prestamos } from '../prestamos/prestamos.entity';

@Entity('libros')
export class Libros{
    @PrimaryGeneratedColumn()
 
  id: number;

  @Column()
  titulo: string;

  @Column({ unique: true })
  isbn: string;

  @Column()
  anio_publicacion: number;

  @Column()
  numero_ejemplares: number;
    

    @ManyToOne(() => Autores, (autores) => autores.libros)
  @JoinColumn({ name: 'autor_id' })
  autores: Autores;

  @ManyToOne(() => Editoriales, (editoriales) => editoriales.libros)
  @JoinColumn({ name: 'editorial_id' })
  editoriales: Editoriales;

  @ManyToOne(() => Categorias, (categorias) => categorias.libros)
  @JoinColumn({ name: 'categoria_id' })
  categorias: Categorias;

    
  @OneToMany(() => Prestamos, (prestamos) => prestamos.libros)
  prestamos: Prestamos[];
}