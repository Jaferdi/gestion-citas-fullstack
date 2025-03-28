import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { CreateuserCase } from '../application/uses-cases/createUserCase.usecases';
import { ApiResponse, ApiTags } from '@nestjs/swagger';
import { CreateUserDto } from '../domain/dto/createusers';
import { UserRepositoryImpl } from './repositories/users.repository.impl';

@Controller('users')
export class UserController {
    constructor(private readonly createUserCase : CreateuserCase, private readonly userRepository:UserRepositoryImpl) {}
@ApiTags('Users')
@Get()
async getAllUsers() {
    return this.userRepository.getAllUsers();
}

@Get("/:id")
async getUserById(@Param ("id") id: number) {
    return this.userRepository.getUserById(id);
}

@Post("/create")
@ApiResponse({ status: 200, description: 'User created' })
@ApiResponse({ status: 400, description: 'Invalid input' })
@ApiResponse({ status: 500, description: 'Email exists' })
async createUser(@Body() user: CreateUserDto) {
    return this.createUserCase.execute(user);
}

@Put("/update/:id")
@ApiResponse({ status: 200, description: 'User updated' })
@ApiResponse({ status: 404, description: 'User not found' })
async updateUser(@Param("id") id: number, @Body() user: CreateUserDto) {
    return this.userRepository.updateUser(id, user);
}

@Delete("/delete/:id")
@ApiResponse({ status: 200, description: 'User deleted' })
@ApiResponse({ status: 404, description: 'User not found' })
async deleteUser(@Param("id") id: number) {
    return this.userRepository.deleteUser(id);
}




}
