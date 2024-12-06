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
import { ApiTags } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';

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

  @UseGuards(AuthGuard('jwt'))
  @Put(':id')
  putById(@Param() parameter: Parameters, @Body() input: MinutePutInput) {
    this.service.modifyByID(
      parameter.id,
      input.content,
      input.date,
      input.idAssociation,
      input.idVoters,
    );
  }

  @UseGuards(AuthGuard('jwt'))
  @Delete(':id')
  deleteById(@Param() parameter: Parameters) {
    this.service.deleteByID(parameter.id);
  }

  @UseGuards(AuthGuard('jwt'))
  @Post()
  create(@Body() input: MinuteInput) {
    return this.service.create(
      input.content,
      input.date,
      input.idAssociation,
      input.idVoters,
    );
  }
}
