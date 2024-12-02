import { Body, Controller, Delete, Get, Param, Post, Put, UseGuards } from '@nestjs/common';
import { Role } from './role.entity';
import { RoleInput } from './role.input';
import {Parameters} from '../parameters';
import {ApiTags} from '@nestjs/swagger';
import {RolesService} from './roles.service'
import { AuthGuard } from '@nestjs/passport';

@ApiTags('roles')
@Controller('roles')
export class RolesController {

    constructor(private readonly service: RolesService) {
    }

    @Get()
    getAll(): Promise<Role[]> {
        return this.service.getAll();
    }

    @Get(':id')
    getById(@Param() parameter: Parameters): Promise<Role> {
        return this.service.get(parameter.id)
    }

    @UseGuards(AuthGuard('jwt'))
    @Put(':id')
    putById(@Param() parameter: Parameters, @Body() input: RoleInput) {
        this.service.modifyByID(parameter.id, input.idUser, input.idAssociation, input.name)
    }

    @UseGuards(AuthGuard('jwt'))
    @Delete(':id')
    deleteById(@Param() parameter: Parameters) {
        this.service.deleteByID(parameter.id)
    }

    @UseGuards(AuthGuard('jwt'))
    @Post()
    create(@Body() input: RoleInput) {
        this.service.create(input.idUser, input.idAssociation, input.name)
    }
}
