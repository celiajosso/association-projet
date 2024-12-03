import { 
    Body, 
    Controller, 
    Delete, 
    Get, 
    Param, 
    Post, 
    Put, 
    UseGuards 
  } from '@nestjs/common';
  import { User, UserInput } from './user.entity';
  import { UsersService } from './users.service';
  import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
  import { Parameters } from '../parameters';
  import { AuthGuard } from '@nestjs/passport';
  
  @ApiTags('utilisateurs')
  @Controller('users')
  export class UsersController {
    constructor(private readonly service: UsersService) {}
  
    @Get()
    @ApiOperation({ summary: 'Récupérer tous les utilisateurs' })
    @ApiResponse({
      status: 200,
      description: 'Liste de tous les utilisateurs récupérée avec succès.',
      type: [User],
    })
    getAll(): Promise<User[]> {
      return this.service.getAll();
    }
  
    @Get(':id')
    @ApiOperation({ summary: 'Récupérer un utilisateur spécifique par son ID' })
    @ApiResponse({
      status: 200,
      description: 'Utilisateur récupéré avec succès.',
      type: User,
    })
    @ApiResponse({
      status: 404,
      description: 'Utilisateur non trouvé.',
    })
    getById(@Param() parameter: Parameters): Promise<User> {
      return this.service.get(parameter.id);
    }
  
    @UseGuards(AuthGuard('jwt'))
    @Put(':id')
    @ApiBearerAuth('access-token')
    @ApiOperation({ summary: 'Mettre à jour un utilisateur par son ID (requiert une authentification)' })
    @ApiResponse({
      status: 200,
      description: 'Utilisateur mis à jour avec succès.',
    })
    @ApiResponse({
      status: 401,
      description: 'Non autorisé. JWT requis.',
    })
    @ApiResponse({
      status: 404,
      description: 'Utilisateur non trouvé.',
    })
    putById(@Param() parameter: Parameters, @Body() input: UserInput): void {
      this.service.modifyByID(
        parameter.id,
        input.firstname,
        input.lastname,
        input.age,
        input.password,
      );
    }
  
    @UseGuards(AuthGuard('jwt'))
    @Delete(':id')
    @ApiBearerAuth('access-token')
    @ApiOperation({ summary: 'Supprimer un utilisateur par son ID (requiert une authentification)' })
    @ApiResponse({
      status: 200,
      description: 'Utilisateur supprimé avec succès.',
    })
    @ApiResponse({
      status: 401,
      description: 'Non autorisé. JWT requis.',
    })
    @ApiResponse({
      status: 404,
      description: 'Utilisateur non trouvé.',
    })
    deleteById(@Param() parameter: Parameters): void {
      this.service.deleteByID(parameter.id);
    }
  
    @Post()
    @ApiOperation({ summary: 'Créer un nouvel utilisateur' })
    @ApiResponse({
      status: 201,
      description: 'Utilisateur créé avec succès.',
    })
    @ApiResponse({
      status: 400,
      description: 'Données d’entrée invalides.',
    })
    create(@Body() input: UserInput): void {
      this.service.create(
        input.firstname,
        input.lastname,
        input.age,
        input.password,
      );
    }
  }
  