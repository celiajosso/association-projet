import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { Association, AssociationInput } from './associations.entity';
import { AssociationsService } from './associations.service';
import { User } from '../users/user.entity';
import { ApiTags } from '@nestjs/swagger';
import { Parameters } from '../parameters';
import { Message } from '../message';

@ApiTags('associations')
@Controller('associations')
export class AssociationsController {
  constructor(private readonly service: AssociationsService) {}

  @Get()
  getAll(): Promise<Association[]> {
    return this.service.getAll();
  }

  @Get(':id')
  getById(@Param() parameter: Parameters): Promise<Association> {
    return this.service.get(parameter.id);
  }

  @Get(':id/members')
  getMembers(@Param() parameter: Parameters): Promise<User[]> {
    return this.service.getMembers(parameter.id);
  }

  @Put(':id')
  putById(
    @Param() parameter: Parameters,
    @Body() input: AssociationInput,
  ): Message {
    this.service.modifyByID(parameter.id, input.idUsers, input.name);
    return new Message("l'association a bien été supprimée");
  }

  @Delete(':id')
  deleteById(@Param() parameter: Parameters): Message {
    this.service.deleteByID(parameter.id);
    return new Message("l'association a bien été supprimée");
  }

  @Post()
  create(@Body() input: AssociationInput): Message {
    this.service.create(input.idUsers, input.name);
    return new Message("l'association a bien été créée");
  }
}
