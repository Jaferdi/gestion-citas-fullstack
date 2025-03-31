import { Injectable } from '@nestjs/common';
import { CreateUserDto } from 'src/users/domain/dto/createusers';
import { UsersEntity } from 'src/users/domain/entities/user.entity';
import { UserRepositoryImpl } from 'src/users/infrastructure/repositories/users.repository.impl';

@Injectable()
export class CreateuserCase {
  constructor(private readonly userRepository: UserRepositoryImpl) {}

  async execute(userDto: CreateUserDto): Promise<UsersEntity> {
    const userEmailExist = await this.userRepository.getUserByEmail(userDto.email);
    const userDniExist = userDto.dni ? await this.userRepository.getUserByDni(userDto.dni) : null;
    if (userEmailExist || userDniExist) {
      throw new Error('User email or Dni exists');
    }else{
      return await this.userRepository.createUser(userDto);
    }
   
  }
}
