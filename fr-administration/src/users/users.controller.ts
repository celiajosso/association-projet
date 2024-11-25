import { Controller,Get, Body, Post, Param, Put, Delete } from '@nestjs/common';
import { User } from './user.entity';
import {UsersService} from './users.service'

@Controller('users')
export class UsersController {

    constructor(private readonly service: UsersService) {}

    @Get()
    getAll(): Promise<User[]> {
        return this.service.getAll();
    }

    @Get(':id')
    getById(@Param() parameter : any): Promise<User> {
        return this.service.get(parameter.id)
    }

    @Put(':id')
    putById(@Param() parameter : any, @Body() input : any) {
        this.service.modifyByID(parameter.id,input.firstname,input.lastname, input.age)
    }

    @Delete(':id')
    deleteById(@Param() parameter) {
        this.service.deleteByID(parameter.id)
    }

    @Post()
    create(@Body() input: any) {
        this.service.create(input.firstname,input.lastname, input.age)
    }
}
