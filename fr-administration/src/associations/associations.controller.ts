import {Body, Controller, Delete, Get, Param, Post, Put} from '@nestjs/common';
import {Association, AssociationInput} from './associations.entity';
import {AssociationsService} from './associations.service';
import {User} from '../users/user.entity';
import {ApiTags} from '@nestjs/swagger';
import {Parameters} from '../parameters';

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

    @Put(':id')
    putById(@Param() parameter: Parameters, @Body() input: AssociationInput) {
        this.service.modifyByID(parameter.id, input.idUsers, input.name)
    }

    @Delete(':id')
    deleteById(@Param() parameter: Parameters) {
        this.service.deleteByID(parameter.id)
    }

    @Post()
    create(@Body() input: AssociationInput) {
        this.service.create(input.idUsers, input.name)
    }
}