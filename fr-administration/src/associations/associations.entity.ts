import { User } from "src/users/user.entity"
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm"

@Entity()
export class Association {
    @PrimaryGeneratedColumn()
    public id: number
    @ManyToOne((_type) => User)
    public idUsers: User[]
    @Column()
    public name: string
}