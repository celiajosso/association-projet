import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { Role } from './role.entity';
import { RoleInput } from './role.input';
import { Parameters } from '../parameters';
import { ApiTags } from '@nestjs/swagger';
import { RolesService } from './roles.service';
import { Message } from '../message';

@ApiTags('roles')
@Controller('roles')
export class RolesController {
  constructor(private readonly service: RolesService) {}

  @Get()
  getAll(): Promise<Role[]> {
    return this.service.getAll();
  }

  @Get(':id')
  getById(@Param() parameter: Parameters): Promise<Role> {
    return this.service.get(parameter.id);
  }

  @Put(':id')
  putById(@Param() parameter: Parameters, @Body() input: RoleInput) {
    this.service.modifyByID(
      parameter.id,
      input.idUser,
      input.idAssociation,
      input.name,
    );
    return new Message('le rôle a bien été modifié');
  }

  @Delete(':id')
  deleteById(@Param() parameter: Parameters) {
    this.service.deleteByID(parameter.id);
    return new Message('le rôle a bien été supprimé');
  }

  @Post()
  create(@Body() input: RoleInput) {
    this.service.create(input.idUser, input.idAssociation, input.name);
    return new Message('le rôle a bien été créé');
  }
}
