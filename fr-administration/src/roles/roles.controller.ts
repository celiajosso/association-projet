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
import { Parameters } from '../parameters';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { RolesService } from './roles.service';
import { AuthGuard } from '@nestjs/passport';
import { Parameters2 } from '../parameters';

@ApiTags('rôles')
@Controller('roles')
export class RolesController {
  constructor(private readonly service: RolesService) {}

  @Get()
  @ApiOperation({ summary: 'Récupérer tous les rôles' })
  @ApiResponse({
    status: 200,
    description: 'Liste de tous les rôles récupérée avec succès.',
    type: [Role],
  })
  getAll(): Promise<Role[]> {
    return this.service.getAll();
  }

  @Get(':idUser/:idAsso')
  getById(@Param() parameters: Parameters2): Promise<Role> {
    return this.service.get(parameters.idUser, parameters.idAsso);
  }

  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth('access-token')
  @Put(':idUser/:idAsso')
  putById(@Param() parameters: Parameters2, @Body() input: RoleInput) {
    this.service.modifyByID(parameters.idUser, parameters.idAsso, input.name);
  }

  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth('access-token')
  @Delete(':idUser/:idAsso')
  deleteById(@Param() parameters: Parameters2) {
    this.service.deleteByID(parameters.idUser, parameters.idAsso);
  }

  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth('access-token')
  @Post()
  create(@Body() input: RoleCreate): Promise<Role> {
    return this.service.create(input.idAssociation, input.idUser, input.name);
  }
}
