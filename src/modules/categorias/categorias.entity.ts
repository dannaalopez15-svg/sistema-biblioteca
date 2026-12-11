import { Column, Entity, OneToMany, PrimaryGeneratedColumn, } from "typeorm";
import { Libros } from "../libros/libros.entity";

@Entity('categorias')
export class Categorias{
    @PrimaryGeneratedColumn()
    id: number

    @Column()
    nombre: string
    
    @Column()
    descripcion: string
    
    @OneToMany(() => Libros, libros => libros.categorias)
    libros:Libros[]
}