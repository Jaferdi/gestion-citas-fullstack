import { Injectable } from '@nestjs/common';
import { UserRepository } from 'src/users/domain/interfaces/users.repository';
import { UsersEntity } from 'src/users/domain/entities/user.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateUserDto } from 'src/users/domain/dto/createusers';
import { UpdateUserDto } from 'src/users/domain/dto/updateusers';

@Injectable()
export class UserRepositoryImpl implements UserRepository {
  constructor(
    @InjectRepository(UsersEntity)
    private readonly usersRepository: Repository<UsersEntity>,
  ) {}

  //Create users
  createUser(createClienteDto: CreateUserDto): Promise<UsersEntity> {
    this.usersRepository.create(createClienteDto);
    return this.usersRepository.save(createClienteDto);
  }

  getAllUsers(): Promise<UsersEntity[]> {
    return this.usersRepository.find();
  }

  async getUserById(id: number): Promise<UsersEntity | null> {
    return this.usersRepository
      .createQueryBuilder('users')
      .where('users.id = :id', { id })
      .getOne();
  }

  async updateUser(
    id: number,
    userUpdateDto: UpdateUserDto,
  ): Promise<UsersEntity | null> {
    await this.usersRepository.update(id, userUpdateDto);
    return this.getUserById(id);
  }
  async deleteUserById(id: number): Promise<void> {
    await this.usersRepository.delete(id);
  }

  getUserByEmail(email: string): Promise<UsersEntity | null> {
    return this.usersRepository.findOne({ where: { email } });
  }

  getUserByDni(dni: string): Promise<UsersEntity | null> {
    return this.usersRepository.findOne({ where: { dni } });
  }
  getAllUsersByRole(
    role: 'ciudadano' | 'administrador',
  ): Promise<UsersEntity[] | null> {
    return this.usersRepository.find({ where: { role } });
  }
}
