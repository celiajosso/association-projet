import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Role } from './role.entity';
import { Repository } from 'typeorm';

@Injectable()
export class RolesService {
  constructor(
    @InjectRepository(Role)
    private repository: Repository<Role>,
  ) {}

  async create(idAssociation: number, idUser: number, name: string) {
    const role = this.repository.create({
      idAssociation: idAssociation,
      idUser: idUser,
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

    role.idUser = idUser ? idUser : role.idUser;
    role.idAssociation = idAssociation ? idAssociation : role.idAssociation;
    role.name = name ? name : role.name;
    return this.repository.save(role);
  }
}
