import { User } from "src/users/user.entity"
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm"

@Entity()
export class Association {
    @PrimaryGeneratedColumn()
    public id: number
    @ManyToOne(type => User)
    public users: User[]
    @Column()
    public name: string
}