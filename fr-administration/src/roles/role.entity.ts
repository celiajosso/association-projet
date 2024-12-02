import { Association } from "src/associations/associations.entity";
import { User } from "src/users/user.entity"
import {Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn} from "typeorm"

@Entity()
export class Role { 
    @ManyToOne(type => User, {eager: true})
    @JoinColumn()
    public idUser: number;
    
    @ManyToOne(type => Association, {eager: true})
    @JoinColumn()
    public idAssociation: number;
    
    @PrimaryGeneratedColumn()
    public idRole: number    

    @Column()
    public name: string
}