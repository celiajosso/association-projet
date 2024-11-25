import { Controller,Get, Body, Post, Param, Put, Delete } from '@nestjs/common';
import { Association } from './associations.entity';
import {AssociationsService} from './associations.service';
import { User } from 'src/users/user.entity';

@Controller('associations')
export class AssociationsController {

    constructor(private readonly service: AssociationsService) {}

    @Get()
    getAll(): Promise<Association[]> {
        return this.service.getAll();
    }

    @Get(':id')
    getById(@Param() parameter : any): Promise<Association> {
        return this.service.get(parameter.id)
    }

    @Get(':id/members')
    getMembers(@Param() parameter) : Promise<User[]> {
        return this.service.getMembers(parameter.id);
    }

    @Put(':id')
    putById(@Param() parameter : any, @Body() input : any) {
        this.service.modifyByID(parameter.id,input.idUsers,input.name)
    }

    @Delete(':id')
    deleteById(@Param() parameter) {
        this.service.deleteByID(parameter.id)
    }

    @Post()
    create(@Body() input: any) {
        this.service.create(input.idUsers,input.name)
    }
}