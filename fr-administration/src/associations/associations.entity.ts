import { ApiProperty } from "@nestjs/swagger"
import { User } from "src/users/user.entity"
import { Column, Entity, JoinTable, ManyToMany, PrimaryGeneratedColumn } from "typeorm"

export class AssociationInput {
    @ApiProperty({
        description:"Liste des id des membres",
        example:"1,2",
        type:[Number]
    })
    idUsers: number[]

    @ApiProperty({
        description:"nom de l'association",
        example:"SPA",
        type:String
    })
    public name: string
}

@Entity()
export class Association {
    @PrimaryGeneratedColumn()
    public id: number

    @Column()
    public name: string

    @ManyToMany(() => User, {eager:true})
    @JoinTable()
    users: User[]
}