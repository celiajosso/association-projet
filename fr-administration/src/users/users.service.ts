import { HttpException, HttpStatus, Injectable, NotFoundException } from '@nestjs/common';
import { User } from './user.entity';

let users : User[] = [
    {
        id: 0,
        lastname: 'Doe',
        firstname: 'John',
        age:23
    }
]
let i = users.length

@Injectable()
export class UsersService {

    create(firstname:string,lastname:string,age:number){
        let user = {
            id: i++,
            firstname: firstname,
            lastname: lastname,
            age: age
        }
        users.push(user)
        return user
    }

    deleteByID(id:number){
        let i = users.findIndex((u)=>u.id==id)
        if (i===undefined){
            throw new NotFoundException()
        }
        users.splice(i,1)
    }

    getAll(){
        return users;
    }

    get(id:number){
        let user = users.find((user) => user.id == id)

        if (user===undefined){
            throw new NotFoundException()
        }

        return user;
    }

    modifyByID(id:number,firstname?:string,lastname?:string,age?:number){
        let user = this.get(id)

        if (user===undefined){
            throw new NotFoundException()
        }

        user.firstname = firstname ? firstname : user.firstname
        user.lastname = lastname ? lastname : user.lastname
        user.age = age ? age : user.age

        return user;
    }

}
