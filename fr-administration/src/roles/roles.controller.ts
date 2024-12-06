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

  @Get(':id')
  @ApiOperation({ summary: 'Récupérer un rôle spécifique par son ID' })
  @ApiResponse({
    status: 200,
    description: 'Rôle récupéré avec succès.',
    type: Role,
  })
  @ApiResponse({
    status: 404,
    description: 'Rôle non trouvé.',
  })
  getById(@Param() parameter: Parameters): Promise<Role> {
    return this.service.get(parameter.id);
  }

  @Put(':id')
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Mettre à jour un rôle par son ID' })
  @ApiResponse({
    status: 200,
    description: 'Rôle mis à jour avec succès.',
  })
  @ApiResponse({
    status: 404,
    description: 'Rôle non trouvé.',
  })
  putById(@Param() parameter: Parameters, @Body() input: RoleInput): void {
    this.service.modifyByID(
      parameter.id,
      input.idUser,
      input.idAssociation,
      input.name,
    );
  }

  @Delete(':id')
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Supprimer un rôle par son ID' })
  @ApiResponse({
    status: 200,
    description: 'Rôle supprimé avec succès.',
  })
  @ApiResponse({
    status: 404,
    description: 'Rôle non trouvé.',
  })
  deleteById(@Param() parameter: Parameters): void {
    this.service.deleteByID(parameter.id);
  }

  @UseGuards(AuthGuard('jwt'))
  @Post()
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Créer un nouveau rôle' })
  @ApiResponse({
    status: 201,
    description: 'Rôle créé avec succès.',
  })
  @ApiResponse({
    status: 400,
    description: 'Données d’entrée invalides.',
  })
  create(@Body() input: RoleInput): void {
    this.service.create(input.idUser, input.idAssociation, input.name);
  }
}
