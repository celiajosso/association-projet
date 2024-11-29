import { Injectable, NotFoundException } from '@nestjs/common';
import { User } from './user.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Equal, Repository } from 'typeorm';

@Injectable()
export class UsersService {

    constructor(
        @InjectRepository(User)
        private repository: Repository<User>
    ){}

    create(firstname:string,lastname:string,age:number){
        const user = this.repository.create({
            firstname: firstname,
            lastname: lastname,
            age: age
        })

        return this.repository.save(user)
    }

    deleteByID(id:number){
        return this.repository.delete(id)
    }

    getAll(q:Object={}){
        return this.repository.find(q);
    }

    async get(id:number){
        const user = await this.repository.findOne({where:{id:Equal(id)}})

        if (user===null){
            throw new NotFoundException()
        }

        return user;
    }

    async modifyByID(id:number,firstname?:string,lastname?:string,age?:number){
        const user = await this.get(id)

        user.firstname = firstname ? firstname : user.firstname
        user.lastname = lastname ? lastname : user.lastname
        user.age = age ? age : user.age

        return this.repository.save(user)
        ;
    }

}
