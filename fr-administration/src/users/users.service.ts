import {Injectable, NotFoundException} from '@nestjs/common';
import {User} from './user.entity';
import {InjectRepository} from '@nestjs/typeorm';
import {Equal, Repository} from 'typeorm';
import * as bcrypt from 'bcrypt';
import {passwordConstants} from 'src/auth/constants';

@Injectable()
export class UsersService {

    constructor(
        @InjectRepository(User)
        private repository: Repository<User>
    ) {
    }

    async create(firstname: string, lastname: string, age: number, password: string) {
        const user = this.repository.create({
            firstname: firstname,
            lastname: lastname,
            age: age,
            password: await bcrypt.hash(password, passwordConstants.secret)
        })

        return this.repository.save(user)
    }

    deleteByID(id: number) {
        return this.repository.delete(id)
    }

    async getAll(q: Object = {}) {

        let users = await this.repository.find(q)

        users.forEach(element => {
            delete element.password
        });

        return users
    }

    async get(id: number) {
        const user = await this.getWithPassord(id)
        delete user.password
        return user;
    }

    async getWithPassord(id: number) {
        const user = await this.repository.findOne({where: {id: Equal(id)}})

        if (user === null) {
            throw new NotFoundException()
        }

        return user;
    }

    async modifyByID(id: number, firstname?: string, lastname?: string, age?: number, password?: string) {
        const user = await this.getWithPassord(id)

        user.firstname = firstname ? firstname : user.firstname
        user.lastname = lastname ? lastname : user.lastname
        user.age = age ? age : user.age
        user.password = password ? await bcrypt.hash(password, passwordConstants.secret) : user.password
        return this.repository.save(user)
            ;
    }

    async getPassword(id: number) {
        const user = await this.getWithPassord(id)

        if (user === null) {
            throw new NotFoundException()
        }

        return user.password;
    }
}
