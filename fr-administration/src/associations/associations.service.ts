import {
  forwardRef,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Association } from './associations.entity';
import { Equal, Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { RolesService } from '../roles/roles.service';
import { Role } from '../roles/role.entity';

@Injectable()
export class AssociationsService {
  constructor(
    @Inject(forwardRef(() => RolesService))
    private readonly roleService: RolesService,
    @InjectRepository(Association)
    private repository: Repository<Association>,
  ) {}

  async create(name: string) {
    console.log(name);
    const association = this.repository.create({
      name: name,
    });
    return await this.repository.save(association);
  }

  deleteByID(id: number) {
    return this.repository.delete(id);
  }

  getAll() {
    return this.repository.find();
  }

  async get(id: number) {
    const association = await this.repository.findOne({
      where: { id: Equal(id) },
    });

    if (association === null) {
      throw new NotFoundException();
    }

    return association;
  }

  async getRoles(id: number): Promise<Role[]> {
    return this.roleService.getAll({
      where: { association: this.get(id) },
    });
  }

  async modifyByID(id: number, name?: string) {
    const association = await this.get(id);

    if (association === undefined) {
      throw new NotFoundException();
    }

    association.name = name ? name : association.name;

    return this.repository.save(association);
  }
}
