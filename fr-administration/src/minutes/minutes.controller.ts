import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { MinutesService } from './minutes.service';
import { Minute, MinuteInput, MinutePutInput } from './minutes.entity';
import { Parameters } from '../parameters';
import { User } from '../users/user.entity';
import { ApiTags } from '@nestjs/swagger';
import { Message } from '../message';

@ApiTags('minutes')
@Controller('minutes')
export class MinutesController {
  constructor(private readonly service: MinutesService) {}

  @Get()
  getAll(): Promise<Minute[]> {
    return this.service.getAll();
  }

  @Get(':id')
  getById(@Param() parameter: Parameters): Promise<Minute> {
    return this.service.get(parameter.id);
  }

  @Get(':id/voters')
  getMembers(@Param() parameter: Parameters): Promise<User[]> {
    return this.service.getVoters(parameter.id);
  }

  @Put(':id')
  putById(
    @Param() parameter: Parameters,
    @Body() input: MinutePutInput,
  ): Message {
    this.service.modifyByID(
      parameter.id,
      input.content,
      input.date,
      input.idAssociation,
      input.idVoters,
    );
    return new Message('Le procès verbal a bien été modifié');
  }

  @Delete(':id')
  deleteById(@Param() parameter: Parameters) {
    this.service.deleteByID(parameter.id);
    return new Message('Le procès verbal a bien été supprimé');
  }

  @Post()
  create(@Body() input: MinuteInput) {
    this.service.create(
      input.content,
      input.date,
      input.idAssociation,
      input.idVoters,
    );
    return new Message('Le procès verbal a bien été créé');
  }
}
