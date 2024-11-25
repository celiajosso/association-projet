import { Controller,Get, Body, Post, Param, Put, Delete } from '@nestjs/common';
import { User, UserInput } from './user.entity';
import {UsersService} from './users.service'
import { ApiTags } from '@nestjs/swagger';
import { Parameters } from 'src/parameters';

@ApiTags('users')
@Controller('users')
export class UsersController {

    constructor(private readonly service: UsersService) {}

    @Get()
    getAll(): Promise<User[]> {
        return this.service.getAll();
    }

    @Get(':id')
    getById(@Param() parameter : Parameters): Promise<User> {
        return this.service.get(parameter.id)
    }

    @Put(':id')
    putById(@Param() parameter : Parameters, @Body() input : UserInput) {
        this.service.modifyByID(parameter.id,input.firstname,input.lastname, input.age)
    }

    @Delete(':id')
    deleteById(@Param() parameter : Parameters) {
        this.service.deleteByID(parameter.id)
    }

    @Post()
    create(@Body() input: UserInput) {
        this.service.create(input.firstname,input.lastname, input.age)
    }
}
