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
import { User, UserInput } from './user.entity';
import { UsersService } from './users.service';
import { ApiTags } from '@nestjs/swagger';
import { Parameters } from '../parameters';
import { AuthGuard } from '@nestjs/passport';
import { Message } from 'src/message';

@ApiTags('users')
@Controller('users')
export class UsersController {
  constructor(private readonly service: UsersService) {}

  @Get()
  getAll(): Promise<User[]> {
    return this.service.getAll();
  }

  @Get(':id')
  getById(@Param() parameter: Parameters): Promise<User> {
    return this.service.get(parameter.id);
  }

  @UseGuards(AuthGuard('jwt'))
  @Put(':id')
  putById(@Param() parameter: Parameters, @Body() input: UserInput) {
    this.service.modifyByID(
      parameter.id,
      input.firstname,
      input.lastname,
      input.age,
      input.password,
    );
    return new Message('l utilisateur a bien été modifié');
  }

  @UseGuards(AuthGuard('jwt'))
  @Delete(':id')
  deleteById(@Param() parameter: Parameters) {
    this.service.deleteByID(parameter.id);
    return new Message('l utilisateur a bien été supprimé');
  }

  @Post()
  create(@Body() input: UserInput) {
    this.service.create(
      input.firstname,
      input.lastname,
      input.age,
      input.password,
    );
    return new Message('l utilisateur a bien été créé');
  }
}
