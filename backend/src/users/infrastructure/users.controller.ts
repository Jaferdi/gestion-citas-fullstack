import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { CreateuserCase } from '../application/uses-cases/createUserCase.usecases';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { CreateUserDto } from '../domain/dto/createusers';
import { UserRepositoryImpl } from './repositories/users.repository.impl';
import { UpdateUserUseCase } from '../application/uses-cases/updateUserCase.usescases';

@Controller('users')
export class UserController {
  constructor(
    private readonly createUserCase: CreateuserCase,
    private readonly updateUserCase: UpdateUserUseCase,
    private readonly userRepository: UserRepositoryImpl,
  ) {}

  @ApiTags('Users')
  @Get()
  @ApiResponse({ status: 200, description: 'Users found' })
  @ApiResponse({ status: 404, description: 'Users not found' })
  @ApiOperation({ summary: 'Get all users' })
  async getAllUsers() {
    return this.userRepository.getAllUsers();
  }

  @Get('/:id')
  @ApiResponse({ status: 200, description: 'User found' })
  @ApiResponse({ status: 404, description: 'User not found' })
  @ApiOperation({ summary: 'Get user by ID' })
  async getUserById(@Param('id') id: number) {
    return this.userRepository.getUserById(id);
  }

  @Post('/create')
  @ApiResponse({ status: 200, description: 'User created' })
  @ApiResponse({ status: 400, description: 'Invalid input' })
  @ApiResponse({ status: 500, description: 'Email exists' })
  @ApiOperation({ summary: 'Create a new user' })
  async createUser(@Body() user: CreateUserDto) {
    return this.createUserCase.execute(user);
  }

  @Put('/update/:id')
  @ApiResponse({ status: 200, description: 'User updated' })
  @ApiResponse({ status: 404, description: 'User not found' })
  @ApiResponse({ status: 400, description: 'Invalid input' })
  @ApiOperation({ summary: 'Update user by ID' })
  async updateUser(@Param('id') id: number, @Body() user: CreateUserDto) {
    return this.updateUserCase.execute(id, user);
  }

  @Delete('/delete/:id')
  @ApiResponse({ status: 200, description: 'User deleted' })
  @ApiResponse({ status: 404, description: 'User not found' })
  @ApiOperation({ summary: 'Delete user by ID' })
  async deleteUser(@Param('id') id: number) {
    return this.userRepository.deleteUserById(id);
  }

  @Get('/role/:role')
  @ApiResponse({ status: 200, description: 'Users found by role' })
  @ApiResponse({ status: 404, description: 'Users not found' })
  @ApiOperation({ summary: 'Get all users by role' })
  @ApiResponse({ status: 400, description: 'Invalid role' })
  async getAllUsersByRole(@Param('role') role: 'ciudadano' | 'administrador') {
    return this.userRepository.getAllUsersByRole(role);
  }
}
