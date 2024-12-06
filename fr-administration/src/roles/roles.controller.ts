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
import { RoleCreate, RoleInput } from './role.input';
import { ApiTags } from '@nestjs/swagger';
import { RolesService } from './roles.service';
import { AuthGuard } from '@nestjs/passport';
import { Parameters2 } from '../parameters';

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
    return this.service.get(parameters.idUser, parameters.idAsso);
  }

  @UseGuards(AuthGuard('jwt'))
  @Put(':idUser/:idAsso')
  putById(@Param() parameters: Parameters2, @Body() input: RoleInput) {
    this.service.modifyByID(parameters.idUser, parameters.idAsso, input.name);
  }

  @UseGuards(AuthGuard('jwt'))
  @Delete(':idUser/:idAsso')
  deleteById(@Param() parameters: Parameters2) {
    this.service.deleteByID(parameters.idUser, parameters.idAsso);
  }

  @UseGuards(AuthGuard('jwt'))
  @Post()
  create(@Body() input: RoleCreate): Promise<Role> {
    return this.service.create(input.idUser, input.idAssociation, input.name);
  }
}
