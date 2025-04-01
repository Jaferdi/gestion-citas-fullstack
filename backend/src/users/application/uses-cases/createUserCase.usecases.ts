import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { CreateUserDto } from 'src/users/domain/dto/createusers';
import { UserRepositoryImpl } from 'src/users/infrastructure/repositories/users.repository.impl';
import { UsersEntity } from 'src/users/domain/entities/user.entity';

@Injectable()
export class CreateUserUseCase {
  constructor(private readonly userRepository: UserRepositoryImpl) {}

  async execute(userDto: CreateUserDto): Promise<string> {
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

    await this.userRepository.createUser(staffWithHashedPassword);

    return 'Staff created successfully';
  }
}
