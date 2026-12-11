import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Libros } from '../libros/libros.entity';

@Entity('prestamos')
export class Prestamos{
    @PrimaryGeneratedColumn()
    id:number

    @Column()
    nombre_usuario: string;

    @Column({type:'date'})
    fecha_prestamo: string;

    @Column({type:'date'})
    fecha_devolucion: string;

    @Column()
    estado: string;

     @ManyToOne(() => Libros, (libros) => libros.prestamos)
  @JoinColumn({ name: 'libro_id' })
  libros: Libros;

}