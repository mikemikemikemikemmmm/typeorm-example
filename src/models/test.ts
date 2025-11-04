import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne } from "typeorm"

@Entity()
export class Test {
    @PrimaryGeneratedColumn()
    id!: number

    @Column("varchar")
    name!: string

    @CreateDateColumn()
    createdAt!: Date

}