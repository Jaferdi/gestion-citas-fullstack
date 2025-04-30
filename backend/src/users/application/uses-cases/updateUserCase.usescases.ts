import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { CreateUserDto } from 'src/users/domain/dto/createusers';
import { UserRepositoryImpl } from 'src/users/infrastructure/repositories/users.repository.impl';

@Injectable()
export class UpdateUserUseCase {
  constructor(private readonly userRepository: UserRepositoryImpl) {}

  async execute(id: number, user: CreateUserDto): Promise<void> {
    const userUpdate = await this.userRepository.getUserById(id);

    if (!userUpdate) {
      throw new HttpException(
        `User with id ${id} not found`,
        HttpStatus.NOT_FOUND,
      );
    }

    // Si la contraseña es parte del DTO, hashearla antes de guardar
    if (user.password) {
      const hashedPassword = await bcrypt.hash(user.password, 10);
      user.password = hashedPassword;
    }
    await this.userRepository.updateUser(id, user);
  }
}
