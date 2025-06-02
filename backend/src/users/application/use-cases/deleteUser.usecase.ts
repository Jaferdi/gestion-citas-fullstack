import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { UserRepositoryImpl } from 'src/users/infrastructure/repositories/users.repository.impl';
import {
  EntityNotFoundError,
  OptimisticLockVersionMismatchError,
} from 'typeorm';

@Injectable()
export class DeleteUserUseCase {
  constructor(private readonly userRepository: UserRepositoryImpl) {}

  async execute(userId: number): Promise<string> {
    try {
      const user = await this.userRepository.getUserById(userId);

      if (!user) {
        throw new HttpException('user not found', HttpStatus.NOT_FOUND);
      }

      await this.userRepository.deleteUserById(userId);
      return 'User deleted successfully';
    } catch (error) {
      if (error instanceof OptimisticLockVersionMismatchError) {
        throw new HttpException(
          'This record has been deleted by another user. Please reload the data and try again.',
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
