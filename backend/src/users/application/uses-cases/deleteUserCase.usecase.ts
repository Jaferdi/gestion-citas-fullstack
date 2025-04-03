import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { UserRepositoryImpl } from 'src/users/infrastructure/repositories/users.repository.impl';

@Injectable()
export class DeleteUserCase {
  constructor(private readonly userRepository: UserRepositoryImpl) {}

  async execute(userId: number): Promise<string> {
    const user = await this.userRepository.getUserById(userId);

    if (!user) {
      throw new HttpException('user not found', HttpStatus.NOT_FOUND);
    }
    
    await this.userRepository.deleteUserById(userId);
    return 'User deleted successfully';
  }
}
