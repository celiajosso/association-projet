import { Injectable, NotFoundException } from '@nestjs/common';
import { AssociationsService } from '../associations/associations.service';
import { Minute } from './minutes.entity';
import { Equal, In, Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { UsersService } from '../users/users.service';
import { User } from '../users/user.entity';

@Injectable()
export class MinutesService {
    
    constructor(
        private userService: UsersService,
        private associationService: AssociationsService,
        @InjectRepository(Minute)
        private repository: Repository<Minute>
    ) {
    }

    private parseDate(date:string) : Date{
        var regex = RegExp('[0-9]{4}-[0-9]{2}-[0-9]{2}','g');
        
        if (!regex.test(date) ){
            throw new Error("Wrong Date Format")
        }

        let parsed = Date.parse(date)

        if (isNaN(parsed)){
            throw new Error("Not a valid date")
        }

        return new Date(parsed)
    }

    async create(content: string, date: string,  idAssociation: number, idVoters: number[]) {

        const minute = this.repository.create({
            voters: await this.userService.getAll({where: {id: In(idVoters)}}),
            content: content,
            association: await this.associationService.get(idAssociation),
            date:this.parseDate(date)
        })
        return await this.repository.save(minute)
    }

    deleteByID(id: number) {
        return this.repository.delete(id)
    }

    getAll() {
        return this.repository.find();
    }

    async get(id: number) {
        const minute = await this.repository.findOne({where: {id: Equal(id)}})

        if (minute === null) {
            throw new NotFoundException()
        }

        return minute;
    }

    async getVoters(id: number): Promise<User[]> {
        let minute = await this.get(id)

        if (minute === null) {
            throw new NotFoundException()
        }
        return minute.voters;
    }

    async modifyByID(id: number, content?: string, date?: string, idAssociation?: number, idVoters?: number[]) {
        let minute = await this.get(id)

        if (minute === undefined) {
            throw new NotFoundException()
        }

        minute.voters = idVoters ? await this.userService.getAll({where: {id: In(idVoters)}}) : minute.voters
        minute.content = content ? content : minute.content
        minute.association = content ? await this.associationService.get(idAssociation) : minute.association
        minute.date = date ? this.parseDate(date) : minute.date

        return this.repository.save(minute);
    }
}