import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersEntity } from './domain/entities/user.entity';
import { UserController } from './infrastructure/users.controller';
import { UserRepositoryImpl } from './infrastructure/repositories/users.repository.impl';
import { CreateuserCase } from './application/uses-cases/createUserCase.usecases';
import { UpdateUserUseCase } from './application/uses-cases/updateUserCase.usescases';
@Module({
  imports: [TypeOrmModule.forFeature([UsersEntity])],
  controllers: [UserController],
  providers: [CreateuserCase, UserRepositoryImpl,UpdateUserUseCase], 
  exports: [UserRepositoryImpl]
})
export class UsersModule {
  
}
