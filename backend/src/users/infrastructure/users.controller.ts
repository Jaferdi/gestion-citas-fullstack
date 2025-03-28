import { Body, Controller, Get, Post } from '@nestjs/common';
import { CreateuserCase } from '../application/uses-cases/createUserCase.usecases';
import { ApiTags } from '@nestjs/swagger';
import { CreateUserDto } from '../domain/dto/createusers';

@Controller('users')
export class UserController {
    constructor(private readonly createUserCase : CreateuserCase) {}
@ApiTags('Users')
@Post("/create")
async createUser(@Body() user: CreateUserDto) {
    return this.createUserCase.execute(user);
}
}
