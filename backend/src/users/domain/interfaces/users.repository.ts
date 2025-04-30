import { CreateUserDto } from '../dto/createusers';
import { UpdateUserDto } from '../dto/updateusers';
import { UsersEntity } from '../entities/user.entity';

export interface UserRepository {
  createUser(user: CreateUserDto): Promise<UsersEntity>;
  getAllUsers(
    page: number,
    limit: number
  ): Promise<{ data: UsersEntity[]; total: number; page: number; lastPage: number }>;
  getUserById(id: number): Promise<UsersEntity | null>;
  updateUser(id: number, user: UpdateUserDto): Promise<UsersEntity | null>;
  deleteUserById(id: number): Promise<void>;
  getUserByEmail(email: string): Promise<UsersEntity | null>;
  getUserByDni(dni: string): Promise<UsersEntity | null>;
  getAllUsersByRole(
    role: 'ciudadano' | 'administrador',
  ): Promise<UsersEntity[] | null>;
}
