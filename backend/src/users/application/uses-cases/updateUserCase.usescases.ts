import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { CreateUserDto } from 'src/users/domain/dto/createusers';
import { UserRepositoryImpl } from 'src/users/infrastructure/repositories/users.repository.impl';
import {
  EntityNotFoundError,
  OptimisticLockVersionMismatchError,
} from 'typeorm';

@Injectable()
export class UpdateUserUseCase {
  constructor(private readonly userRepository: UserRepositoryImpl) {}

  async execute(id: number, user: CreateUserDto): Promise<void> {
    try {
      const userUpdate = await this.userRepository.getUserById(id);

      if (!userUpdate) {
        throw new HttpException(
          `User with id ${id} not found`,
          HttpStatus.NOT_FOUND,
        );
      }
      if (user.password) {
        const hashedPassword = await bcrypt.hash(user.password, 10);
        user.password = hashedPassword;
      }
      await this.userRepository.updateUser(id, user);
    } catch (error) {
      if (error instanceof OptimisticLockVersionMismatchError) {
        throw new HttpException(
          'This record has been modified by another user. Please reload the data and try again.',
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
