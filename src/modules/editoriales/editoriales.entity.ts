import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Libros } from "../libros/libros.entity";

@Entity('editoriales')
export class Editoriales{
    @PrimaryGeneratedColumn()
    id: number
    
    @Column()
    nombre: string
    
    @Column()
    pais: string
    
    @Column()
    telefono: string
    
    @Column()
    correo: string
    
    @OneToMany(()=> Libros,libros=>libros.editoriales)
    libros:Libros[]
}