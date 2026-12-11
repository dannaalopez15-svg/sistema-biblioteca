import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import{Libros} from "../libros/libros.entity"

@Entity('autores')
export class Autores{
    @PrimaryGeneratedColumn()
    id: number

    @Column()
    nombres: string
    
    @Column()
    apellidos: string

    @Column()
    nacionalidad: string

    @Column()
    fecha_nacimiento: Date

    @OneToMany(() => Libros, libros => libros.autores)
    libros:Libros[]
}