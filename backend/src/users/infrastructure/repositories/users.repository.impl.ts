import { Injectable } from '@nestjs/common';
import { UserRepository } from 'src/users/domain/interfaces/users.repository';
import { UsersEntity } from 'src/users/domain/entities/user.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateUserDto } from 'src/users/domain/dto/createusers';
import { UpdateUserDto } from 'src/users/domain/dto/updateusers';

@Injectable()
export class UserRepositoryImpl implements UserRepository {

  @InjectRepository(UsersEntity)
  private usersRepository: Repository<UsersEntity>;
  //Create users
  async createUser(createClienteDto: CreateUserDto): Promise<UsersEntity> {
    const users = this.usersRepository.create(createClienteDto);
    return this.usersRepository.save(users);
  }

  getAllUsers(): Promise<UsersEntity[]> {
    return this.usersRepository.find();
  }
  async getUserById(id: number): Promise<UsersEntity | null> {
    return this.usersRepository
    .createQueryBuilder('users')
    .where('users.id = :id', { id })
    .getOne()
  }

 async updateUser(id: number, userUpdateDto: UpdateUserDto): Promise<UsersEntity> {
    await this.usersRepository.update(id, userUpdateDto);
    return this.usersRepository.save(userUpdateDto);
  }
 async deleteUser(id: number): Promise<void> {
   this.usersRepository.delete(id)
  }
}
