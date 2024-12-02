import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  UseGuards,
} from '@nestjs/common';
import { Role } from './role.entity';
import { RoleInput } from './role.input';
import { Parameters } from '../parameters';
import { ApiTags } from '@nestjs/swagger';
import { RolesService } from './roles.service';
import { AuthGuard } from '@nestjs/passport';
import { Parameters2 } from '../parameters2';

@ApiTags('roles')
@Controller('roles')
export class RolesController {
  constructor(private readonly service: RolesService) {}

  @Get()
  getAll(): Promise<Role[]> {
    return this.service.getAll();
  }

  @Get(':id1/:id2')
  getById(@Param() parameters: Parameters2): Promise<Role> {
    return this.service.get(parameters.id1, parameters.id2);
  }

  @UseGuards(AuthGuard('jwt'))
  @Put(':id')
  putById(@Param() parameter: Parameters, @Body() input: RoleInput) {
    this.service.modifyByID(
      parameter.id,
      input.idUser,
      input.idAssociation,
      input.name,
    );
  }

  @UseGuards(AuthGuard('jwt'))
  @Delete(':id')
  deleteById(@Param() parameter: Parameters) {
    this.service.deleteByID(parameter.id);
  }

  @UseGuards(AuthGuard('jwt'))
  @Post()
  create(@Body() input: RoleInput) {
    return this.service.create(input.idUser, input.idAssociation, input.name);
  }
}
