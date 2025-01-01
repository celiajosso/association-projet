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
import { MinutesService } from './minutes.service';
import { Minute, MinuteInput, MinutePutInput } from './minutes.entity';
import { Parameters } from '../parameters';
import { User } from '../users/user.entity';
import { AuthGuard } from '@nestjs/passport';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { AuthUser } from 'src/users/user.decorator';

@ApiTags('procès-verbaux')
@Controller('minutes')
export class MinutesController {
  constructor(private readonly service: MinutesService) {}

  @Get()
  @ApiOperation({ summary: 'Récupérer tous les procès-verbaux' })
  @ApiResponse({
    status: 200,
    description: 'Liste de tous les procès-verbaux récupérée avec succès.',
    type: [Minute],
  })
  getAll(): Promise<Minute[]> {
    return this.service.getAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Récupérer un procès-verbal spécifique par son ID' })
  @ApiResponse({
    status: 200,
    description: 'Procès-verbal récupéré avec succès.',
    type: Minute,
  })
  @ApiResponse({
    status: 404,
    description: 'Procès-verbal non trouvé.',
  })
  getById(@Param() parameter: Parameters): Promise<Minute> {
    return this.service.get(parameter.id);
  }

  @Get(':id/voters')
  @ApiOperation({ summary: 'Récupérer les votants d’un procès-verbal spécifique' })
  @ApiResponse({
    status: 200,
    description: 'Liste des votants récupérée avec succès.',
    type: [User],
  })
  @ApiResponse({
    status: 404,
    description: 'Procès-verbal ou votants non trouvés.',
  })
  getMembers(@Param() parameter: Parameters): Promise<User[]> {
    return this.service.getVoters(parameter.id);
  }

  @UseGuards(AuthGuard('jwt'))
  @Put(':id')
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Mettre à jour un procès-verbal par son ID' })
  @ApiResponse({
    status: 200,
    description: 'Procès-verbal mis à jour avec succès.',
  })
  @ApiResponse({
    status: 404,
    description: 'Procès-verbal non trouvé.',
  })
  putById(@Param() parameter: Parameters, @Body() input: MinutePutInput): void {
    this.service.modifyByID(
      parameter.id,
      input.content,
      input.idVoters
    );
  }

  @UseGuards(AuthGuard('jwt'))
  @Delete(':id')
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Supprimer un procès-verbal par son ID' })
  @ApiResponse({
    status: 200,
    description: 'Procès-verbal supprimé avec succès.',
  })
  @ApiResponse({
    status: 404,
    description: 'Procès-verbal non trouvé.',
  })
  deleteById(@Param() parameter: Parameters): void {
    this.service.deleteByID(parameter.id);
  }

  @UseGuards(AuthGuard('jwt'))
  @Post(':id/vote')
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Voter à un procès-verbal' })
  @ApiResponse({
    status: 200,
    description: 'Procès-verbal voté.',
  })
  @ApiResponse({
    status: 404,
    description: 'Procès-verbal non voté.',
  })
  vote(@AuthUser() user, @Param() parameter: Parameters): void {
    console.log(user,parameter.id)

    this.service.vote(user.id,parameter.id);
  }

  @UseGuards(AuthGuard('jwt'))
  @Post(':id/unvote')
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Dé-voter à un procès-verbal' })
  @ApiResponse({
    status: 200,
    description: 'Procès-verbal dé-voté.',
  })
  @ApiResponse({
    status: 404,
    description: 'Procès-verbal non dé-voté.',
  })
  unvote(@AuthUser() user, @Param() parameter: Parameters): void {
    console.log(user.id,parameter.id)
    this.service.unvote(user.id,parameter.id);
  }

  @UseGuards(AuthGuard('jwt'))
  @Post()
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Créer un nouveau procès-verbal' })
  @ApiResponse({
    status: 201,
    description: 'Procès-verbal créé avec succès.',
  })
  @ApiResponse({
    status: 400,
    description: 'Données d’entrée invalides.',
  })
  create(@Body() input: MinuteInput) {
    return this.service.create(
      input.content,
      input.idAssociation,
    );
  }
}
