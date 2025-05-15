import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { CreateUserDto } from 'src/users/domain/dto/createusers';
import { UserRepositoryImpl } from 'src/users/infrastructure/repositories/users.repository.impl';
import { UsersEntity } from 'src/users/domain/entities/user.entity';
import {
  EntityNotFoundError,
  OptimisticLockVersionMismatchError,
} from 'typeorm';

@Injectable()
export class CreateUserUseCase {
  constructor(private readonly userRepository: UserRepositoryImpl) {}

  async execute(userDto: CreateUserDto): Promise<UsersEntity> {
    try {
      const staffEmailExist = await this.userRepository.getUserByEmail(
        userDto.email,
      );

      if (staffEmailExist) {
        throw new HttpException('Email already exists', HttpStatus.BAD_REQUEST);
      }

      const hashedPassword = await bcrypt.hash(userDto.password, 10);

      const staffWithHashedPassword = {
        ...userDto,
        password: hashedPassword,
      };

      return await this.userRepository.createUser(staffWithHashedPassword);
    } catch (error) {
      if (error instanceof OptimisticLockVersionMismatchError) {
        throw new HttpException(
          'This record has been created by another user. Please reload the data and try again.',
          HttpStatus.CONFLICT,
        );
      }
      if (error instanceof EntityNotFoundError) {
        throw new HttpException('User not found', HttpStatus.NOT_FOUND);
      }
      throw error;
    }
  }
}
