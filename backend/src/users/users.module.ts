import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersEntity } from './domain/entities/user.entity';
import { UserController } from './infrastructure/users.controller';
import { UserRepositoryImpl } from './infrastructure/repositories/users.repository.impl';
import { CreateUserUseCase } from './application/use-cases/createUser.usecase';
import { UpdateUserUseCase } from './application/use-cases/updateUser.usecase';
import { DeleteUserUseCase } from './application/use-cases/deleteUser.usecase';
@Module({
  imports: [TypeOrmModule.forFeature([UsersEntity])],
  controllers: [UserController],
  providers: [
    CreateUserUseCase,
    UserRepositoryImpl,
    UpdateUserUseCase,
    DeleteUserUseCase,
  ],
  exports: [UserRepositoryImpl],
})
export class UsersModule {}
