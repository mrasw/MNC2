import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn } from "typeorm";

@Entity('books')
export class Book {
    @PrimaryGeneratedColumn()
    id: number

    @Column()
    title: string

    @Column()
    author: string

    @Column({
        nullable: true,
        default: null,
    })
    price: number

    @Column({default: true})
    isAvailable: boolean

    @CreateDateColumn()
    createdAt: Date

    @Column({nullable: true})
    publishedYear?: number
    
}
