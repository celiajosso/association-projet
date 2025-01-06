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
import { Association, AssociationInput } from './associations.entity';
import { AssociationsService } from './associations.service';
import { User } from '../users/user.entity';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { Parameters } from '../parameters';
import { AuthGuard } from '@nestjs/passport';
import { Role } from '../roles/role.entity';
import { Minute } from '../minutes/minutes.entity';

@ApiTags('associations')
@Controller('associations')
export class AssociationsController {
  constructor(private readonly service: AssociationsService) {}

  @Get()
  @ApiOperation({ summary: 'Récupérer toutes les associations' })
  @ApiResponse({
    status: 200,
    description: 'Liste de toutes les associations récupérée avec succès.',
    type: [Association],
  })
  getAll(): Promise<Association[]> {
    return this.service.getAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Récupérer une association spécifique par son ID' })
  @ApiResponse({
    status: 200,
    description: 'Association récupérée avec succès.',
    type: Association,
  })
  @ApiResponse({
    status: 404,
    description: 'Association non trouvée.',
  })
  getById(@Param() parameter: Parameters): Promise<Association> {
    return this.service.get(parameter.id);
  }

  @Get(':id/members')
  @ApiOperation({
    summary: 'Récupérer les membres d’une association spécifique',
  })
  @ApiResponse({
    status: 200,
    description: 'Membres de l’association récupérés avec succès.',
    type: [User],
  })
  @ApiResponse({
    status: 404,
    description: 'Association non trouvés.',
  })
  getMembers(@Param() parameter: Parameters): Promise<Role[]> {
    return this.service.getRoles(parameter.id);
  }

  @Get(':id/minutes')
  @ApiOperation({
    summary: 'Récupérer les procès verbaux d’une association spécifique',
  })
  @ApiResponse({
    status: 200,
    description: 'Procès Verbaux de l’association récupérés avec succès.',
    type: [Minute],
  })
  @ApiResponse({
    status: 404,
    description: 'Association non trouvés.',
  })
  getMinutes(@Param() parameter: Parameters): Promise<Minute[]> {
    return this.service.getMinutes(parameter.id);
  }

  @Put(':id')
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Mettre à jour une association par son ID' })
  @ApiResponse({
    status: 200,
    description: 'Association mise à jour avec succès.',
  })
  @ApiResponse({
    status: 404,
    description: 'Association non trouvée.',
  })
  putById(
    @Param() parameter: Parameters,
    @Body() input: AssociationInput,
  ): void {
    this.service.modifyByID(parameter.id, input.name);
  }

  @UseGuards(AuthGuard('jwt'))
  @Delete(':id')
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Supprimer une association par son ID' })
  @ApiResponse({
    status: 200,
    description: 'Association supprimée avec succès.',
  })
  @ApiResponse({
    status: 404,
    description: 'Association non trouvée.',
  })
  deleteById(@Param() parameter: Parameters): void {
    this.service.deleteByID(parameter.id);
  }

  @Post()
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Créer une nouvelle association' })
  @ApiResponse({
    status: 201,
    description: 'Association créée avec succès.',
  })
  @ApiResponse({
    status: 400,
    description: 'Données d’entrée invalides.',
  })
  create(@Body() input: AssociationInput): Promise<Association> {
    return this.service.create(input.name);
  }
}
