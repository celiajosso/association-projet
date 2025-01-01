import { forwardRef, Inject, Injectable, NotFoundException } from '@nestjs/common';
import { AssociationsService } from '../associations/associations.service';
import { Minute } from './minutes.entity';
import { Equal, In, Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { UsersService } from '../users/users.service';
import { User } from '../users/user.entity';

@Injectable()
export class MinutesService {
  constructor(
    @Inject(forwardRef(() => UsersService))
    private userService: UsersService,
    @Inject(forwardRef(() => AssociationsService))
    private associationService: AssociationsService,
    @InjectRepository(Minute)
    private repository: Repository<Minute>,
  ) {}

  async create(
    content: string,
    idAssociation: number,
  ) {

    const minute = this.repository.create({
      content: content,
      association: await this.associationService.get(idAssociation),
      date: this.createDate(),
      voters: []
    });
    return await this.repository.save(minute);
  }

  deleteByID(id: number) {
    return this.repository.delete(id);
  }

  async getAll(q: object = {}) {
    return await this.repository.find(q);
  }

  async get(id: number) {
    const minute = await this.repository.findOne({ where: { id: Equal(id) } });

    if (minute === null) {
      throw new NotFoundException();
    }

    return minute;
  }

  async getVoters(id: number): Promise<User[]> {
    const minute = await this.get(id);

    if (minute === null) {
      throw new NotFoundException();
    }
    return minute.voters;
  }

  async vote(idU: number, idV : number): Promise<void> {
    const minute = await this.get(idV)
    const user = await this.userService.get(idU)
    minute.voters.push(user)
    this.repository.save(minute);
  }

  async unvote(idU: number, idV : number): Promise<void> {
    const minute = await this.get(idV)
    const i = minute.voters.findIndex((u)=>(u.id==idU))
    minute.voters.splice(i,1)
    this.repository.save(minute);
  }

  async modifyByID(
    id: number,
    content?: string,
    idVoters?: number[],
  ) {
    const minute = await this.get(id);

    if (minute === undefined) {
      throw new NotFoundException();
    }

    minute.voters = idVoters ? await this.userService.getAll({ where: { id: In(idVoters) } }) : minute.voters;
    minute.content = content ? content : minute.content;

    return this.repository.save(minute);
  }

  private parseDate(date: string): Date {
    const regex = RegExp('[0-9]{4}-[0-9]{2}-[0-9]{2}', 'g');

    if (!regex.test(date)) {
      throw new Error('Wrong Date Format');
    }

    const parsed = Date.parse(date);

    if (isNaN(parsed)) {
      throw new Error('Not a valid date');
    }

    return new Date(parsed);
  }

  private createDate(){
    const date = new Date();
    const formattedDate = `${date.getDate()}-${date.getMonth() + 1}-${date.getFullYear()}`;
    return formattedDate
  }
}
