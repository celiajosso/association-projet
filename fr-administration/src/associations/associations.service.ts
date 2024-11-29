import {Injectable, NotFoundException} from '@nestjs/common';
import {Association} from './associations.entity';
import {User} from '../users/user.entity';
import {Equal, In, Repository} from 'typeorm';
import {InjectRepository} from '@nestjs/typeorm';
import {UsersService} from '../users/users.service';

@Injectable()
export class AssociationsService {

    constructor(
        private userService: UsersService,
        @InjectRepository(Association)
        private repository: Repository<Association>
    ) {
    }

    async create(idUsers: number[], name: string) {
        const association = this.repository.create({
            users: await this.userService.getAll({where: {id: In(idUsers)}}),
            name: name
        })
        return await this.repository.save(association)
    }

    deleteByID(id: number) {
        return this.repository.delete(id)
    }

    getAll() {
        return this.repository.find();
    }

    async get(id: number) {
        const association = await this.repository.findOne({where: {id: Equal(id)}})

        if (association === null) {
            throw new NotFoundException()
        }

        return association;
    }

    async getMembers(id: number): Promise<User[]> {
        let association = await this.get(id)

        if (association === null) {
            throw new NotFoundException()
        }
        return association.users;
    }

    async modifyByID(id: number, IdUsers?: number[], name?: string) {
        let association = await this.get(id)

        if (association === undefined) {
            throw new NotFoundException()
        }

        association.users = IdUsers ? await this.userService.getAll({where: {id: In(IdUsers)}}) : association.users
        association.name = name ? name : association.name

        return this.repository.save(association);
    }
}
