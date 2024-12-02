import {Body, Controller, Delete, Get, Param, Post, Put, UseGuards} from '@nestjs/common';
import {Association, AssociationInput} from './associations.entity';
import {AssociationsService} from './associations.service';
import {User} from '../users/user.entity';
import {ApiTags} from '@nestjs/swagger';
import {Parameters} from '../parameters';
import { AuthGuard } from '@nestjs/passport';

@ApiTags('associations')
@Controller('associations')
export class AssociationsController {

    constructor(private readonly service: AssociationsService) {
    }

    @Get()
    getAll(): Promise<Association[]> {
        return this.service.getAll();
    }

    @Get(':id')
    getById(@Param() parameter: Parameters): Promise<Association> {
        return this.service.get(parameter.id)
    }

    @Get(':id/members')
    getMembers(@Param() parameter: Parameters): Promise<User[]> {
        return this.service.getMembers(parameter.id);
    }

    @UseGuards(AuthGuard('jwt'))
    @Put(':id')
    putById(@Param() parameter: Parameters, @Body() input: AssociationInput) {
        this.service.modifyByID(parameter.id, input.idUsers, input.name)
    }

    @UseGuards(AuthGuard('jwt'))
    @Delete(':id')
    deleteById(@Param() parameter: Parameters) {
        this.service.deleteByID(parameter.id)
    }

    @UseGuards(AuthGuard('jwt'))
    @Post()
    create(@Body() input: AssociationInput) {
        this.service.create(input.idUsers, input.name)
    }
}