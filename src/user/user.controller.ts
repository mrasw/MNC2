import { Controller, Get, Post, Param, Patch, Delete, Query } from '@nestjs/common';
import { get } from 'http';

@Controller('api/users')
export class UserController {

    @Get()
    findAll(){
        return 'get'
    }

    @Post()
    create(){
        return 'post'
    }

    @Get('/hello')
    hello(@Query('name') name){
        return `Hello ${name}`
    }

    @Get(':id')
    findOne(@Param() param){
        return `requested data is id: ${param.id}`
    }

    @Patch(':id')
    update(@Param('id') id: string){
        return `updated data is id: ${id}`
    }

    @Delete(':id')
    delete(@Param('id') id: string){
        return `deleted data is id: ${id}`
    }

}
