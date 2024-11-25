import { Injectable, NotFoundException } from '@nestjs/common';
import { Association } from './associations.entity';
import { User } from 'src/users/user.entity';
import { Equal, Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class AssociationsService {

    constructor(
        @InjectRepository(Association)
        private repository: Repository<Association>
    ){}

    create(idUsers:User[],name:string){
        const association = this.repository.create({
            idUsers: idUsers,
            name: name
        })
        return this.repository.save(association)
    }

    deleteByID(id:number){
        return this.repository.delete(id)
    }

    getAll(){
        return this.repository.find();
    }

    get(id:number){
        return this.repository.findOne({where:{id:Equal(id)}});
    }

    async getMembers(id: number) : Promise<User[]> {
        let association = await this.get(id);

        if (association===undefined){
            throw new NotFoundException()
        }

        return association.idUsers;        
    }

    async modifyByID(id:number,idUsers?:User[],name?:string){
        let association = await this.get(id)

        if (association===undefined){
            throw new NotFoundException()
        }

        association.idUsers = idUsers ? idUsers : association.idUsers
        association.name = name ? name : association.name

        return this.repository.save(association);
    }
}
