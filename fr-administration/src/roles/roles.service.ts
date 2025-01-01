import { forwardRef, Inject, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Role } from './role.entity';
import { Repository } from 'typeorm';
import { UsersService } from '../users/users.service';
import { AssociationsService } from '../associations/associations.service';

@Injectable()
export class RolesService {
  constructor(
    @Inject(forwardRef(() => UsersService))
    private userService: UsersService,
    @Inject(forwardRef(() => AssociationsService))
    private associationService: AssociationsService,
    @InjectRepository(Role)
    private repository: Repository<Role>,
  ) {}

  async create(idAssociation: number, idUser: number, name: string) {
    console.log(idAssociation, idUser, name);
    const role = this.repository.create({
      association: await this.associationService.get(idAssociation),
      user: await this.userService.get(idUser),
      name: name,
    });

    return this.repository.save(role);
  }

  async deleteByID(idUser: number, idAsso: number) {
    const role = await this.get(idUser, idAsso);

    return this.repository.delete(role.id);
  }

  async getAll(q: object = {}) {
    const roles = await this.repository.find(q);
    return roles;
  }

  async get(idUser: number, idAsso: number) {
    const role = await this.repository.findOne({
      where: {
        association: await this.associationService.get(idAsso),
        user: await this.userService.get(idUser),
      },
    });
    return role;
  }

  async modifyByID(idUser?: number, idAssociation?: number, name?: string) {
    const role = await this.get(idUser, idAssociation);

    role.name = name ? name : role.name;
    return this.repository.save(role);
  }
}
