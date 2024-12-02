import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Role } from './role.entity';
import { Repository } from 'typeorm';
import { UsersService } from '../users/users.service';
import { AssociationsService } from '../associations/associations.service';

@Injectable()
export class RolesService {
  constructor(
    private userService: UsersService,
    private associationService: AssociationsService,
    @InjectRepository(Role)
    private repository: Repository<Role>,
  ) {}

  async create(idAssociation: number, idUser: number, name: string) {
    const role = this.repository.create({
      association: await this.associationService.get(idAssociation),
      user: await this.userService.get(idUser),
      name: name,
    });

    return this.repository.save(role);
  }

  deleteByID(id: number) {
    return this.repository.delete(id);
  }

  async getAll(q: object = {}) {
    const roles = await this.repository.find(q);

    return roles;
  }

  async get(id1: number, id2: number) {
    const user = await this.get(id1, id2);
    return user;
  }

  async modifyByID(
    id: number,
    idUser?: number,
    idAssociation?: number,
    name?: string,
  ) {
    const role = await this.get(id);

    role.user = idUser ? await this.userService.get(idUser) : role.user;
    role.association = idAssociation
      ? await this.associationService.get(idAssociation)
      : role.association;
    role.name = name ? name : role.name;
    return this.repository.save(role);
  }
}
