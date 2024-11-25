import { Association } from "src/associations/associations.entity"
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm"

@Entity()
export class User {
    @PrimaryGeneratedColumn()
    public id: number
    @Column()
    public lastname: string
    @Column()
    public firstname: string
    @Column({nullable:true})
    public age?: number

    @ManyToOne(() => Association, association => association.users)
    public association : Association;
}