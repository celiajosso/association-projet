import { HttpException, HttpStatus, Injectable, NotFoundException } from '@nestjs/common';
import { Association } from './associations.entity';
import { UsersService } from 'src/users/users.service';
import { User } from 'src/users/user.entity';

const associations: Association[] = [
    {
        id: 0,
        idUsers: [0],
        name: "première asso"
    }
]

let i = associations.length

@Injectable()
export class AssociationsService {

    constructor(
        private service: UsersService
    ) {}

    create(idUsers:number[],name:string){
        let association = {
            id: i++,
            idUsers: idUsers,
            name: name
        }
        associations.push(association)
        return association
    }

    deleteByID(id:number){
        let i = associations.findIndex((u)=>u.id==id)
        if (i===undefined){
            throw new NotFoundException()
        }
        associations.splice(i,1)
    }

    getAll(){
        return associations;
    }

    get(id:number){
        let association = associations.find((association) => association.id == id)

        if (association===undefined){
            throw new NotFoundException()
        }

        return association;
    }

    getMembers(id: number) : User[] {
        let association = this.get(id);
        let members = this.service.getAll()

        if (members===undefined){
            throw new NotFoundException()
        }

        return members.filter((member) => association.idUsers.includes(member.id));        
    }

    modifyByID(id:number,idUsers?:number[],name?:string){
        let association = this.get(id)

        if (association===undefined){
            throw new NotFoundException()
        }

        association.idUsers = idUsers ? idUsers : association.idUsers
        association.name = name ? name : association.name

        return association;
    }
}
