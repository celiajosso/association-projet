import { Controller, Post, Request, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { AuthService } from './auth.service';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';

@ApiTags('authentification')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @UseGuards(AuthGuard('local'))
  @Post('login')
  @ApiOperation({ summary: 'Connexion d’un utilisateur' })
  @ApiResponse({
    status: 200,
    description: 'Connexion réussie. Retourne un token JWT.',
  })
  @ApiResponse({
    status: 401,
    description: 'Échec de l’authentification. Identifiants invalides.',
  })
  async login(@Request() request) {
    return this.authService.login(request.user);
  }
}
