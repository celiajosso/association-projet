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
import { ApiResponse, ApiTags } from '@nestjs/swagger';
import { Parameters } from '../parameters';

@ApiTags('associations')
@Controller('associations')
export class AssociationsController {
  constructor(private readonly service: AssociationsService) {}

  @ApiResponse({ type: [Association] })
  @Get()
  getAll(): Promise<Association[]> {
    return this.service.getAll();
  }

  @ApiResponse({ type: [Association] })
  @Get(':id')
  getById(@Param() parameter: Parameters): Promise<Association> {
    return this.service.get(parameter.id);
  }

  @ApiResponse({ type: [Association] })
  @Get(':id/members')
  getMembers(@Param() parameter: Parameters): Promise<User[]> {
    return this.service.getMembers(parameter.id);
  }

  @ApiResponse({ type: [Association] })
  @Put(':id')
  putById(@Param() parameter: Parameters, @Body() input: AssociationInput) {
    this.service.modifyByID(parameter.id, input.idUsers, input.name);
  }

  @ApiResponse({ type: [Association] })
  @Delete(':id')
  deleteById(@Param() parameter: Parameters) {
    this.service.deleteByID(parameter.id);
  }

  @ApiResponse({ type: [Association] })
  @Post()
  create(@Body() input: AssociationInput) {
    this.service.create(input.idUsers, input.name);
  }
}
