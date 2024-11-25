import { User } from "src/users/user.entity"
import { Column, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm"

@Entity()
export class Association {
    @PrimaryGeneratedColumn()
    public id: number
    @OneToMany(() => User, user => user.association)
    public users: User[]
    @Column()
    public name: string
}