import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Query,
  UseGuards,
} from '@nestjs/common';
import { CreateUserUseCase } from '../application/uses-cases/createUserCase.usecases';
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { CreateUserDto } from '../domain/dto/createusers';
import { UserRepositoryImpl } from './repositories/users.repository.impl';
import { UpdateUserUseCase } from '../application/uses-cases/updateUserCase.usescases';
import { DeleteUserCase } from '../application/uses-cases/deleteUserCase.usecase';
import { Roles } from 'src/auth/application/roles.decorator';
import { JwtAuthGuard } from 'src/auth/application/guards/jwt-auth.guard';
import { RolesGuard } from 'src/auth/application/guards/roles.guard';

@Controller('users')
export class UserController {
  constructor(
    private readonly createUserCase: CreateUserUseCase,
    private readonly updateUserCase: UpdateUserUseCase,
    private readonly deleteUserCase: DeleteUserCase,
    private readonly userRepository: UserRepositoryImpl,
  ) {}
  //Get all users
  @Get()
  @Roles('admin','staff')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard,RolesGuard) 
  @ApiResponse({ status: 200, description: 'Users found' })
  @ApiResponse({ status: 404, description: 'Users not found' })
  @ApiOperation({ summary: 'Get all users' })
    getAllUsers(
      @Query('page') page: number = 1,
      @Query('limit') limit: number = 10
    ) {
      return this.userRepository.getAllUsers(page, limit);
    }
  //Get User by Id
  @Get('/:id')
  @Roles('admin','staff')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard,RolesGuard) 
  @ApiResponse({ status: 200, description: 'User found' })
  @ApiResponse({ status: 404, description: 'User not found' })
  @ApiOperation({ summary: 'Get user by ID' })
  async getUserById(@Param('id') id: number) {
    return this.userRepository.getUserById(id);
  }
  //Create User
  @Post('/create')
  @Roles('admin','staff')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard,RolesGuard) 
  @ApiResponse({ status: 200, description: 'User created' })
  @ApiResponse({ status: 400, description: 'Invalid input' })
  @ApiResponse({ status: 500, description: 'Email exists' })
  @ApiOperation({ summary: 'Create a new user' })
  async createUser(@Body() user: CreateUserDto) {
    return this.createUserCase.execute(user);
  }
  //Update User
  @Put('/update/:id')
  @Roles('admin','staff')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard,RolesGuard) 
  @ApiResponse({ status: 200, description: 'User updated' })
  @ApiResponse({ status: 404, description: 'User not found' })
  @ApiResponse({ status: 400, description: 'Invalid input' })
  @ApiOperation({ summary: 'Update user by ID' })
  async updateUser(@Param('id') id: number, @Body() user: CreateUserDto) {
    return this.updateUserCase.execute(id, user);
  }
  //Delete User
  @Delete('/delete/:id')
  @Roles('admin','staff')
  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard,RolesGuard) 
  @ApiResponse({ status: 200, description: 'User deleted' })
  @ApiResponse({ status: 404, description: 'User not found' })
  @ApiOperation({ summary: 'Delete user by ID' })
  async deleteUser(@Param('id') id: number) {
    return this.deleteUserCase.execute(id);
  }
}
